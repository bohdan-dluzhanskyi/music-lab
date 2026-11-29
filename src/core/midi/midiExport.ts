import type { Composition } from '@/core/types/composition.types';
import { MIDI_DEFAULT_PPQ } from '@/core/types/midi.types';
import { validateProjectComposition } from '@/core/project/projectValidation';
import { beatsToMidiTicks, frequencyToMidiPitch, normalizedToMidiVelocity } from './midiConversion';

export interface MidiExportNoteReport {
  noteId: string;
  trackId: string;
  channel: number | null;
  pitch: ReturnType<typeof frequencyToMidiPitch>;
  onsetErrorBeats: number | null;
  durationErrorBeats: number | null;
  velocityError: number;
  omitted: boolean;
}

export interface MidiExportResult {
  bytes: Uint8Array;
  report: {
    ppq: number;
    tempoErrorBpm: number;
    notes: MidiExportNoteReport[];
    warnings: string[];
  };
}

type Event = { tick: number; order: number; data: number[] };
const MAX_VLQ = 0x0fffffff;

function vlq(value: number): number[] {
  if (!Number.isInteger(value) || value < 0 || value > MAX_VLQ) {
    throw new RangeError('MIDI delta or length exceeds VLQ range');
  }
  const bytes = [value & 127];
  while ((value = Math.floor(value / 128)) > 0) bytes.unshift((value & 127) | 128);
  return bytes;
}

function meta(type: number, data: number[]): number[] {
  return [255, type, ...vlq(data.length)].concat(data);
}

function nameEvent(name: string): number[] {
  return meta(3, Array.from(new TextEncoder().encode(name)));
}

function chunk(tag: string, data: number[]): number[] {
  if (data.length > 0xffffffff) throw new RangeError('MIDI chunk too large');
  const n = data.length;
  return Array.from(tag, c => c.charCodeAt(0)).concat([n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255], data);
}

function encodeTrack(events: Event[], end: number): number[] {
  events.sort((a, b) => a.tick - b.tick || a.order - b.order);
  const data: number[] = [];
  let previous = 0;
  for (const event of events) {
    for (const byte of vlq(event.tick - previous)) data.push(byte);
    for (const byte of event.data) data.push(byte);
    previous = event.tick;
  }
  data.push(...vlq(Math.max(end, previous) - previous), 255, 47, 0);
  return chunk('MTrk', data);
}

interface Channel {
  number: number;
  bend: number;
  active: { note: number; end: number }[];
}

/** Exports score data, not the rendered audio mix. Channels are exclusive to source tracks. */
export function exportMidi(composition: Composition): MidiExportResult {
  const validation = validateProjectComposition(composition);
  if (!validation.valid) throw new RangeError(validation.issues.map(i => `${i.path}: ${i.message}`).join('\n'));
  const ppq = MIDI_DEFAULT_PPQ;
  const [numerator, denominator] = composition.timeSignature;
  if (numerator > 255) throw new RangeError('MIDI meter numerator exceeds 255');
  if (composition.tracks.length >= 65535) throw new RangeError('Too many MIDI tracks');
  const tempo = Math.round(60_000_000 / composition.bpm);
  const report: MidiExportResult['report'] = {
    ppq, tempoErrorBpm: 60_000_000 / tempo - composition.bpm, notes: [],
    warnings: ['Exports all score tracks; mute, solo, volume, synth, instrument, colors and source IDs are not encoded. Playback timbre and pitch bend support depend on the receiver. Track names use UTF-8.'],
  };
  const available = Array.from({ length: 16 }, (_, i) => i).filter(i => i !== 9);
  const chunks: number[][] = [];
  let extent = beatsToMidiTicks(composition.lengthBeats, ppq).ticks;
  for (const track of composition.tracks) {
    const events: Event[] = [{ tick: 0, order: -3, data: nameEvent(track.name) }];
    const channels: Channel[] = [];
    const notes = track.notes.map(note => ({ note, start: beatsToMidiTicks(note.startBeat, ppq).ticks }))
      .sort((a, b) => a.start - b.start);
    for (const { note, start } of notes) {
      const pitch = frequencyToMidiPitch(note.pitch.frequency);
      const end = Math.max(start + 1, beatsToMidiTicks(note.startBeat + note.durationBeats, ppq).ticks);
      if (!Number.isSafeInteger(end)) throw new RangeError('Unsafe MIDI end tick');
      extent = Math.max(extent, end);
      if (note.velocity === 0) {
        report.notes.push({ noteId: note.id, trackId: track.id, channel: null, pitch, onsetErrorBeats: null, durationErrorBeats: null, velocityError: 0, omitted: true });
        continue;
      }
      const velocity = Math.max(1, normalizedToMidiVelocity(note.velocity).velocity);
      for (const c of channels) c.active = c.active.filter(n => n.end > start);
      let channel = channels.find(c => c.bend === pitch.pitchBend && !c.active.some(n => n.note === pitch.note));
      channel ??= channels.find(c => c.active.length === 0);
      if (!channel) {
        const number = available.shift();
        if (number === undefined) throw new RangeError(`MIDI channel capacity exceeded at note ${note.id}`);
        channel = { number, bend: 8192, active: [] };
        channels.push(channel);
        // RPN 0: pitch bend sensitivity, two semitones and zero cents; deselect RPN.
        for (const [cc, value] of [[101, 0], [100, 0], [6, 2], [38, 0], [101, 127], [100, 127]] as const) {
          events.push({ tick: 0, order: -2, data: [0xb0 | number, cc, value] });
        }
      }
      const c = channel.number;
      if (channel.bend !== pitch.pitchBend || channel.active.length === 0) {
        events.push({ tick: start, order: 1, data: [0xe0 | c, pitch.pitchBend & 127, pitch.pitchBend >> 7] });
        channel.bend = pitch.pitchBend;
      }
      channel.active.push({ note: pitch.note, end });
      events.push({ tick: start, order: 2, data: [0x90 | c, pitch.note, velocity] });
      events.push({ tick: end, order: 0, data: [0x80 | c, pitch.note, 0] });
      report.notes.push({ noteId: note.id, trackId: track.id, channel: c, pitch, onsetErrorBeats: start / ppq - note.startBeat, durationErrorBeats: (end - start) / ppq - note.durationBeats, velocityError: velocity / 127 - note.velocity, omitted: false });
    }
    chunks.push(encodeTrack(events, 0));
  }
  const conductor = encodeTrack([
    { tick: 0, order: 0, data: nameEvent(composition.name) },
    { tick: 0, order: 1, data: meta(81, [tempo >> 16, (tempo >> 8) & 255, tempo & 255]) },
    { tick: 0, order: 2, data: meta(88, [numerator, Math.log2(denominator), 24, 8]) },
  ], extent);
  const count = chunks.length + 1;
  const header = chunk('MThd', [0, 1, count >> 8, count & 255, ppq >> 8, ppq & 255]);
  const parts = [header, conductor, ...chunks];
  const bytes = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;
  for (const part of parts) { bytes.set(part, offset); offset += part.length; }
  return { bytes, report };
}
