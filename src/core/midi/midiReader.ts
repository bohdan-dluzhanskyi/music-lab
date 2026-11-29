export interface MidiRawEvent {
  tick: number;
  status: number;
  metaType?: number;
  data: Uint8Array;
}

export interface MidiRawTrack {
  events: MidiRawEvent[];
  endTick: number;
}

export interface MidiRawFile {
  format: 0 | 1;
  ppq: number;
  tracks: MidiRawTrack[];
}

class ByteReader {
  private position = 0;

  private readonly bytes: Uint8Array;

  constructor(bytes: Uint8Array) {
    this.bytes = bytes;
  }

  get remaining(): number {
    return this.bytes.length - this.position;
  }

  readByte(): number {
    if (this.remaining < 1) {
      throw new RangeError('Unexpected end of MIDI data');
    }

    return this.bytes[this.position++]!;
  }

  readBytes(length: number): Uint8Array {
    if (
      !Number.isSafeInteger(length) ||
      length < 0 ||
      length > this.remaining
    ) {
      throw new RangeError('Invalid MIDI data length');
    }

    const start = this.position;

    this.position += length;

    return this.bytes.slice(start, this.position);
  }

  readUint16(): number {
    return this.readByte() * 256 + this.readByte();
  }

  readUint32(): number {
    return (
      this.readByte() * 16777216 +
      this.readByte() * 65536 +
      this.readByte() * 256 +
      this.readByte()
    );
  }

  readTag(): string {
    return String.fromCharCode(...this.readBytes(4));
  }

  readVLQ(): number {
    let value = 0;

    for (let index = 0; index < 4; index++) {
      const byte = this.readByte();

      value = value * 128 + (byte & 127);

      if ((byte & 128) === 0) {
        return value;
      }
    }

    throw new RangeError('Invalid MIDI variable-length quantity');
  }
}

function readDataByte(reader: ByteReader): number {
  const value = reader.readByte();

  if (value > 127) {
    throw new RangeError('Invalid MIDI channel data byte');
  }

  return value;
}

function readTrack(bytes: Uint8Array): MidiRawTrack {
  const reader = new ByteReader(bytes);

  const events: MidiRawEvent[] = [];

  let tick = 0;
  let runningStatus: number | null = null;

  while (reader.remaining > 0) {
    tick += reader.readVLQ();

    if (!Number.isSafeInteger(tick)) {
      throw new RangeError('Unsafe MIDI tick position');
    }

    const first = reader.readByte();

    let status = first;
    let firstData: number | undefined;

    if (first < 128) {
      if (runningStatus === null) {
        throw new RangeError('Missing MIDI running status');
      }

      status = runningStatus;
      firstData = first;
    }

    if (status === 0xff) {
      runningStatus = null;

      const metaType = reader.readByte();
      const length = reader.readVLQ();
      const data = reader.readBytes(length);

      if (metaType === 0x2f) {
        if (length !== 0) {
          throw new RangeError('Invalid End of Track event');
        }

        if (reader.remaining !== 0) {
          throw new RangeError('Unexpected data after End of Track');
        }

        return {
          events,
          endTick: tick,
        };
      }

      events.push({
        tick,
        status,
        metaType,
        data,
      });

      continue;
    }

    if (status === 0xf0 || status === 0xf7) {
      runningStatus = null;

      const length = reader.readVLQ();

      events.push({
        tick,
        status,
        data: reader.readBytes(length),
      });

      continue;
    }

    if (status < 0x80 || status > 0xef) {
      throw new RangeError('Unsupported MIDI event status');
    }

    runningStatus = status;

    const command = status & 0xf0;

    const dataLength =
      command === 0xc0 || command === 0xd0 ? 1 : 2;

    const data = new Uint8Array(dataLength);

    data[0] = firstData ?? readDataByte(reader);

    if (dataLength === 2) {
      data[1] = readDataByte(reader);
    }

    events.push({
      tick,
      status,
      data,
    });
  }

  throw new RangeError('Missing MIDI End of Track event');
}

export function readMidiFile(bytes: Uint8Array): MidiRawFile {
  const reader = new ByteReader(bytes);

  if (reader.readTag() !== 'MThd') {
    throw new RangeError('Missing MIDI header');
  }

  const headerLength = reader.readUint32();

  if (headerLength < 6) {
    throw new RangeError('Invalid MIDI header length');
  }

  const header = new ByteReader(
    reader.readBytes(headerLength),
  );

  const format = header.readUint16();
  const trackCount = header.readUint16();
  const division = header.readUint16();

  if (format !== 0 && format !== 1) {
    throw new RangeError('Unsupported MIDI file format');
  }

  if (
    trackCount === 0 ||
    (format === 0 && trackCount !== 1)
  ) {
    throw new RangeError('Invalid MIDI track count');
  }

  if ((division & 0x8000) !== 0) {
    throw new RangeError('SMPTE time division is not supported');
  }

  if (division === 0) {
    throw new RangeError('Invalid MIDI PPQ');
  }

  const tracks: MidiRawTrack[] = [];

  while (reader.remaining > 0) {
    const tag = reader.readTag();
    const length = reader.readUint32();
    const data = reader.readBytes(length);

    if (tag !== 'MTrk') {
      continue;
    }

    if (tracks.length >= trackCount) {
      throw new RangeError('Unexpected additional MIDI track');
    }

    tracks.push(readTrack(data));
  }

  if (tracks.length !== trackCount) {
    throw new RangeError('MIDI track count mismatch');
  }

  return {
    format,
    ppq: division,
    tracks,
  };
}
