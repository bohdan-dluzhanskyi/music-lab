import { describe, expect, it } from 'vitest';

import { readMidiFile } from '@/core/midi/midiReader';

import { exportMidi } from '@/core/midi/midiExport';

import {
  createComposition,
  createCompositionNote,
} from '@/core/composition/composition';

const END = [0, 0xff, 0x2f, 0];

function chunk(tag: string, data: number[]): number[] {
  const length = data.length;

  return [
    ...Array.from(tag, (character) =>
      character.charCodeAt(0),
    ),
    (length >>> 24) & 255,
    (length >>> 16) & 255,
    (length >>> 8) & 255,
    length & 255,
    ...data,
  ];
}

function fixture(
  tracks: number[][],
  format = 0,
  division = 480,
): Uint8Array {
  return new Uint8Array([
    ...chunk('MThd', [
      (format >> 8) & 255,
      format & 255,
      (tracks.length >> 8) & 255,
      tracks.length & 255,
      (division >> 8) & 255,
      division & 255,
    ]),
    ...tracks.flatMap((track) =>
      chunk('MTrk', track),
    ),
  ]);
}

describe('MIDI reader', () => {
  it('reads an empty format 0 file', () => {
    const result = readMidiFile(fixture([END]));

    expect(result.format).toBe(0);
    expect(result.ppq).toBe(480);
    expect(result.tracks).toHaveLength(1);
    expect(result.tracks[0]!.events).toEqual([]);
  });

  it('reads format 1 with multiple tracks', () => {
    const result = readMidiFile(
      fixture([END, END], 1, 960),
    );

    expect(result.format).toBe(1);
    expect(result.ppq).toBe(960);
    expect(result.tracks).toHaveLength(2);
  });

  it('reads note on and note off events', () => {
    const result = readMidiFile(
      fixture([[
        0, 0x90, 69, 100,
        0x83, 0x60, 0x80, 69, 0,
        ...END,
      ]]),
    );

    const events = result.tracks[0]!.events;

    expect(events).toHaveLength(2);
    expect(events[0]!.tick).toBe(0);
    expect(events[0]!.status).toBe(0x90);
    expect(Array.from(events[0]!.data)).toEqual([69, 100]);

    expect(events[1]!.tick).toBe(480);
    expect(events[1]!.status).toBe(0x80);
  });

  it('accumulates delta times', () => {
    const result = readMidiFile(
      fixture([[
        10, 0x90, 60, 100,
        20, 0x80, 60, 0,
        ...END,
      ]]),
    );

    expect(
      result.tracks[0]!.events.map((event) => event.tick),
    ).toEqual([10, 30]);
  });

  it('reads running status', () => {
    const result = readMidiFile(
      fixture([[
        0, 0x90, 60, 100,
        0, 64, 90,
        10, 60, 0,
        0, 64, 0,
        ...END,
      ]]),
    );

    const events = result.tracks[0]!.events;

    expect(events).toHaveLength(4);

    expect(events.map((event) => event.status))
      .toEqual([0x90, 0x90, 0x90, 0x90]);

    expect(Array.from(events[1]!.data))
      .toEqual([64, 90]);
  });

  it('reads one-byte channel messages', () => {
    const result = readMidiFile(
      fixture([[
        0, 0xc0, 10,
        0, 0xd0, 40,
        ...END,
      ]]),
    );

    expect(
      result.tracks[0]!.events.map((event) =>
        Array.from(event.data),
      ),
    ).toEqual([[10], [40]]);
  });

  it('reads tempo metadata', () => {
    const result = readMidiFile(
      fixture([[
        0, 0xff, 0x51, 3, 7, 161, 32,
        ...END,
      ]]),
    );

    const event = result.tracks[0]!.events[0]!;

    expect(event.metaType).toBe(0x51);
    expect(Array.from(event.data)).toEqual([7, 161, 32]);
  });

  it('reads pitch bend events', () => {
    const result = readMidiFile(
      fixture([[
        0, 0xe0, 0, 64,
        ...END,
      ]]),
    );

    const event = result.tracks[0]!.events[0]!;

    expect(event.status).toBe(0xe0);
    expect(Array.from(event.data)).toEqual([0, 64]);
  });

  it('reads system exclusive events', () => {
    const result = readMidiFile(
      fixture([[
        0, 0xf0, 3, 1, 2, 0xf7,
        ...END,
      ]]),
    );

    const event = result.tracks[0]!.events[0]!;

    expect(event.status).toBe(0xf0);
    expect(Array.from(event.data)).toEqual([1, 2, 0xf7]);
  });

  it('preserves the final track tick', () => {
    const result = readMidiFile(
      fixture([[100, 0xff, 0x2f, 0]]),
    );

    expect(result.tracks[0]!.endTick).toBe(100);
  });

  it('rejects an empty file', () => {
    expect(() =>
      readMidiFile(new Uint8Array()),
    ).toThrow(RangeError);
  });

  it('rejects an invalid header tag', () => {
    const bytes = fixture([END]);

    bytes[0] = 0;

    expect(() => readMidiFile(bytes)).toThrow(RangeError);
  });

  it('rejects format 2', () => {
    expect(() =>
      readMidiFile(fixture([END], 2)),
    ).toThrow(RangeError);
  });

  it('rejects SMPTE division', () => {
    expect(() =>
      readMidiFile(fixture([END], 0, 0xe728)),
    ).toThrow(RangeError);
  });

  it('rejects zero PPQ', () => {
    expect(() =>
      readMidiFile(fixture([END], 0, 0)),
    ).toThrow(RangeError);
  });

  it('rejects multiple tracks in format 0', () => {
    expect(() =>
      readMidiFile(fixture([END, END], 0)),
    ).toThrow(RangeError);
  });

  it('rejects missing running status', () => {
    expect(() =>
      readMidiFile(fixture([[
        0, 60, 100,
        ...END,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects running status after a meta event', () => {
    expect(() =>
      readMidiFile(fixture([[
        0, 0x90, 60, 100,
        0, 0xff, 1, 0,
        0, 60, 0,
        ...END,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects invalid channel data bytes', () => {
    expect(() =>
      readMidiFile(fixture([[
        0, 0x90, 128, 100,
        ...END,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects oversized VLQ values', () => {
    expect(() =>
      readMidiFile(fixture([[
        0x81, 0x80, 0x80, 0x80, 0,
        ...END,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects truncated files', () => {
    const bytes = fixture([END]);

    expect(() =>
      readMidiFile(bytes.slice(0, -1)),
    ).toThrow(RangeError);
  });

  it('rejects truncated metadata', () => {
    expect(() =>
      readMidiFile(fixture([[
        0, 0xff, 1, 100, 65,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects missing End of Track', () => {
    expect(() =>
      readMidiFile(fixture([[
        0, 0x90, 69, 100,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects invalid End of Track length', () => {
    expect(() =>
      readMidiFile(fixture([[
        0, 0xff, 0x2f, 1, 0,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects data after End of Track', () => {
    expect(() =>
      readMidiFile(fixture([[
        ...END, 0,
      ]])),
    ).toThrow(RangeError);
  });

  it('rejects a mismatched track count', () => {
    const bytes = fixture([END], 1);

    bytes[11] = 2;

    expect(() =>
      readMidiFile(bytes),
    ).toThrow(RangeError);
  });

  it('reads a file produced by Music Lab', () => {
    const composition = createComposition();
    const track = composition.tracks[0]!;

    track.notes.push(
      createCompositionNote(
        track.id,
        447.000001,
        0.1375,
        1 / 3,
        0.63,
      ),
    );

    const exported = exportMidi(composition);

    const result = readMidiFile(exported.bytes);

    expect(result.format).toBe(1);
    expect(result.ppq).toBe(960);
    expect(result.tracks).toHaveLength(2);

    const events = result.tracks[1]!.events;

    const noteOn = events.find(
      (event) => (event.status & 0xf0) === 0x90,
    );

    const noteOff = events.find(
      (event) => (event.status & 0xf0) === 0x80,
    );

    expect(noteOn?.tick).toBe(132);
    expect(noteOff?.tick).toBe(452);
    expect(noteOn?.data[0]).toBe(69);
    expect(noteOn?.data[1]).toBe(80);
  });
});
