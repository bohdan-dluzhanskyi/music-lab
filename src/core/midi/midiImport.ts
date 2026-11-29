import { createComposition, createCompositionNote, createTrack } from '@/core/composition/composition';
import { validateProjectComposition } from '@/core/project/projectValidation';
import type { Composition } from '@/core/types/composition.types';
import { midiPitchToFrequency, midiVelocityToNormalized, ticksToBeats } from './midiConversion';
import { readMidiFile } from './midiReader';

export interface MidiImportResult {
  composition: Composition;
  report: { format: 0 | 1; ppq: number; noteCount: number; warnings: string[] };
}

interface ActiveNote { tick: number; frequency: number; velocity: number }
interface ChannelState {
  bend: number;
  semitones: number;
  cents: number;
  rpnMsb: number;
  rpnLsb: number;
  active: Map<number, ActiveNote>;
}

const MAX_BYTES = 8 * 1024 * 1024;
const MAX_EVENTS = 200_000;
const MAX_NOTES = 50_000;

/** Strict constant-tempo, constant-pitch subset of SMF 0/1. No store mutations. */
export function importMidi(bytes: Uint8Array, fallbackName = 'Imported MIDI'): MidiImportResult {
  if (bytes.length > MAX_BYTES) throw new RangeError('MIDI file exceeds 8 MiB');
  const raw = readMidiFile(bytes);
  if (raw.tracks.reduce((sum, track) => sum + track.events.length, 0) > MAX_EVENTS) {
    throw new RangeError('MIDI event limit exceeded');
  }
  const composition = createComposition();
  composition.name = fallbackName;
  composition.tracks = [];
  composition.lengthBeats = 0;
  const warnings = new Set<string>(['MIDI import creates new IDs and uses default synth and mixer settings. Text is decoded as UTF-8.']);
  const decoder = new TextDecoder();
  const owners = new Map<number, number>();
  let tempo = 500000;
  let meter: [number, number] = [4, 4];
  let initialTempo: number | undefined;
  let initialMeter: string | undefined;
  let noteCount = 0;
  const metadata = raw.tracks.flatMap(track => track.events.filter(e => e.status === 255 && (e.metaType === 81 || e.metaType === 88))).sort((a,b) => a.tick-b.tick);
  for (const event of metadata) {
    const d = event.data;
    if (event.metaType === 81) {
      if (d.length !== 3) throw new RangeError('Invalid MIDI tempo');
      const value = d[0]! * 65536 + d[1]! * 256 + d[2]!;
      if (!value) throw new RangeError('Invalid MIDI tempo');
      if (event.tick === 0) {
        if (initialTempo !== undefined && initialTempo !== value) throw new RangeError('Conflicting MIDI tempos');
        initialTempo = value;
        tempo = value;
      } else if (value !== tempo) throw new RangeError('Tempo changes are not supported');
    } else {
      if (d.length !== 4 || !d[0] || d[1]! > 6) throw new RangeError('Unsupported MIDI time signature');
      const next: [number, number] = [d[0]!, 2 ** d[1]!];
      const key = next.join('/');
      if (event.tick === 0) {
        if (initialMeter !== undefined && initialMeter !== key) throw new RangeError('Conflicting MIDI meters');
        initialMeter = key;
        meter = next;
      } else if (key !== meter.join('/')) throw new RangeError('Meter changes are not supported');
    }
  }
  composition.bpm = 60_000_000 / tempo;
  composition.timeSignature = meter;
  for (const [index, source] of raw.tracks.entries()) {
    composition.lengthBeats = Math.max(composition.lengthBeats, ticksToBeats(source.endTick, raw.ppq));
    const name = source.events.find(e => e.status === 255 && e.metaType === 3);
    const label = name ? decoder.decode(name.data) : '';
    const hasChannel = source.events.some(e => e.status >= 128 && e.status <= 239);
    const conductor = raw.format === 1 && index === 0 && !hasChannel;
    if (conductor || raw.format === 0) composition.name = label || fallbackName;
    const track = createTrack(composition.tracks.length);
    if (label) track.name = label;
    const channels = new Map<number, ChannelState>();
    for (const event of source.events) {
      if (event.status === 255) {
        if (![3, 81, 88].includes(event.metaType ?? -1)) warnings.add('Other MIDI metadata is not preserved.');
        continue;
      }
      if (event.status >= 240) throw new RangeError('SysEx is not supported (may change tuning or playback state)');
      const channel = event.status & 15;
      const command = event.status & 240;
      const owner = owners.get(channel);
      if (owner !== undefined && owner !== index) throw new RangeError('Shared MIDI channels across tracks are not supported');
      owners.set(channel, index);
      let state = channels.get(channel);
      if (!state) {
        state = { bend: 8192, semitones: 2, cents: 0, rpnMsb: 127, rpnLsb: 127, active: new Map() };
        channels.set(channel, state);
      }
      const a = event.data[0]!;
      const b = event.data[1]!;
      if (command === 144 && b > 0) {
        if (channel === 9) throw new RangeError('MIDI percussion is not supported');
        if (state.active.has(a)) throw new RangeError('Overlapping identical MIDI notes on one channel');
        const range = state.semitones + state.cents / 100;
        const frequency = midiPitchToFrequency(a, range === 0 ? 8192 : state.bend, range === 0 ? 2 : range);
        state.active.set(a, { tick: event.tick, frequency, velocity: midiVelocityToNormalized(b) });
      } else if (command === 128 || command === 144) {
        const note = state.active.get(a);
        if (!note || event.tick <= note.tick) throw new RangeError('Unmatched or zero-duration MIDI note');
        if (++noteCount > MAX_NOTES) throw new RangeError('MIDI note limit exceeded');
        track.notes.push(createCompositionNote(track.id, note.frequency, ticksToBeats(note.tick, raw.ppq), ticksToBeats(event.tick - note.tick, raw.ppq), note.velocity));
        state.active.delete(a);
      } else if (command === 224) {
        const bend = a + b * 128;
        if (state.active.size && bend !== state.bend && (state.semitones || state.cents)) throw new RangeError('Pitch bend during a sounding note is not supported');
        state.bend = bend;
      } else if (command === 176) {
        if (a === 101) state.rpnMsb = b;
        else if (a === 100) state.rpnLsb = b;
        else if (a === 99 || a === 98) { state.rpnMsb = 127; state.rpnLsb = 127; warnings.add('NRPN is not preserved.'); }
        else if ((a === 6 || a === 38) && state.rpnMsb === 0 && state.rpnLsb === 0) {
          const semitones = a === 6 ? b : state.semitones;
          const cents = a === 38 ? b : state.cents;
          if (cents > 99 || semitones + cents / 100 > 127) throw new RangeError('Unsupported pitch bend sensitivity');
          if (state.active.size && state.bend !== 8192 && (semitones !== state.semitones || cents !== state.cents)) throw new RangeError('Pitch bend sensitivity changes during a sounding note');
          state.semitones = semitones;
          state.cents = cents;
        } else if ([6, 38, 96, 97, 120, 121, 123, 124, 125, 126, 127].includes(a) || ([64, 66, 69].includes(a) && b >= 64)) {
          throw new RangeError(`Unsupported MIDI controller ${a}`);
        } else warnings.add('MIDI controllers other than pitch bend sensitivity are not preserved.');
      } else warnings.add('Program changes and pressure messages are not preserved.');
    }
    for (const state of channels.values()) if (state.active.size) throw new RangeError('Unterminated MIDI note');
    if (!conductor) {
      track.notes.sort((a,b) => a.startBeat - b.startBeat);
      composition.tracks.push(track);
    }
  }
  const validation = validateProjectComposition(composition);
  if (!validation.valid) throw new RangeError(validation.issues.map(issue => `${issue.path}: ${issue.message}`).join('\n'));
  return { composition, report: { format: raw.format, ppq: raw.ppq, noteCount, warnings: [...warnings] } };
}
