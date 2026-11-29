import { createComposition, createTrack, createCompositionNote } from '@/core/composition/composition';
import { validateProjectComposition } from '@/core/project/projectValidation';
import type { Composition } from '@/core/types/composition.types';
import type { NoteEvent } from '@/core/types/music.types';
import type { MusicXmlStep } from '@/core/types/musicXml.types';
import { musicXmlPitchToFrequency, musicXmlDurationToBeats } from './musicXmlConversion';
import { readMusicXml, musicXmlChild as child, musicXmlChildren as children } from './musicXmlReader';

export interface MusicXmlImportResult {
  composition: Composition;
  report: { version: string; noteCount: number; warnings: string[] };
}

function value(element: Element, name: string): string {
  const result = child(element, name)?.textContent?.trim();
  if (!result) throw new RangeError(`Missing MusicXML ${name}`);
  return result;
}

function decimal(text: string): number {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) throw new RangeError('Invalid MusicXML number');
  const result = Number(text);
  if (!Number.isFinite(result)) throw new RangeError('Invalid MusicXML number');
  return result;
}

const EPS = 1e-9;

export function importMusicXml(text: string): MusicXmlImportResult {
  const raw = readMusicXml(text);
  const composition = createComposition();
  composition.name = raw.title;
  composition.tracks = [];
  composition.lengthBeats = 0;
  const warnings = new Set<string>(['Original IDs, velocity, instruments and mixer settings are not preserved. Default velocity is 0.7. Visual notation is reconstructed from musical events.']);
  let noteCount = 0;
  let tempo: number | undefined;
  let meter: [number, number] | undefined;
  const setTempo = (next: number, position: number) => {
    if (next < 20 || next > 300 || (tempo !== undefined && tempo !== next) || (position > EPS && next !== (tempo ?? 120))) throw new RangeError('Unsupported MusicXML tempo change');
    tempo = next;
  };
  const setMeter = (next: [number, number], position: number) => {
    const previous = meter ?? [4, 4];
    if (!Number.isSafeInteger(next[0]) || next[0] <= 0 || ![1, 2, 4, 8, 16, 32, 64].includes(next[1]) || ((meter || position > EPS) && (next[0] !== previous[0] || next[1] !== previous[1]))) throw new RangeError('Unsupported MusicXML meter change');
    meter = next;
  };
  const measureEnds: number[][] = [];
  for (const [index, part] of raw.parts.entries()) {
    const track = createTrack(index);
    track.name = part.name;
    let divisions = 1;
    let base = 0;
    const ends: number[] = [];
    const ties = new Map<string, NoteEvent>();
    for (const measure of part.measures) {
      let cursor = 0;
      let extent = 0;
      let previous: { onset: number; voice: string; staff: string; duration: number } | undefined;
      for (const element of Array.from(measure.children)) {
        const kind = element.localName;
        if (kind !== 'note') previous = undefined;
        if (kind === 'attributes') {
          const d = child(element, 'divisions');
          if (d) { divisions = decimal(d.textContent?.trim() ?? ''); musicXmlDurationToBeats(0, divisions); }
          const time = child(element, 'time');
          if (time) setMeter([decimal(value(time, 'beats')), decimal(value(time, 'beat-type'))], base + cursor);
          if (child(element, 'transpose')) throw new RangeError('Transposing instruments are not supported');
          continue;
        }
        if (kind === 'direction' || kind === 'sound') {
          const sound = kind === 'sound' ? element : child(element, 'sound');
          if (sound?.hasAttribute('tempo')) {
            if (child(element, 'offset')) throw new RangeError('Tempo offsets are not supported');
            setTempo(decimal(sound.getAttribute('tempo')!), base + cursor);
          }
          if (sound && Array.from(sound.attributes).some(a => a.name !== 'tempo')) throw new RangeError('Unsupported MusicXML playback instruction');
          if (kind === 'direction' && !sound?.hasAttribute('tempo')) warnings.add('Directions without sound tempo are not interpreted.');
          continue;
        }
        if (kind === 'backup' || kind === 'forward') {
          const duration = musicXmlDurationToBeats(decimal(value(element, 'duration')), divisions);
          if (duration <= 0) throw new RangeError('Invalid cursor duration');
          cursor += kind === 'backup' ? -duration : duration;
          if (cursor < -EPS) throw new RangeError('MusicXML backup before measure start');
          cursor = Math.max(0, cursor);
          extent = Math.max(extent, cursor);
          continue;
        }
        if (kind !== 'note') {
          if (kind === 'barline' && (child(element, 'repeat') || child(element, 'ending'))) throw new RangeError('Repeats and endings are not supported');
          warnings.add(`Ignored measure element: ${kind}`);
          continue;
        }
        if (child(element, 'grace') || child(element, 'cue') || child(element, 'unpitched')) throw new RangeError('Unsupported MusicXML note kind');
        const duration = musicXmlDurationToBeats(decimal(value(element, 'duration')), divisions);
        if (duration <= 0) throw new RangeError('Invalid note duration');
        const voice = child(element, 'voice')?.textContent?.trim() || '1';
        const staff = child(element, 'staff')?.textContent?.trim() || '1';
        const chord = !!child(element, 'chord');
        const rest = !!child(element, 'rest');
        if (chord && (!previous || previous.voice !== voice || previous.staff !== staff || duration > previous.duration + EPS || rest)) throw new RangeError('Invalid MusicXML chord');
        const onset = chord ? previous!.onset : cursor;
        if (!chord) cursor += duration;
        extent = Math.max(extent, onset + duration, cursor);
        if (rest) { previous = undefined; continue; }
        previous = { onset, voice, staff, duration };
        const pitch = child(element, 'pitch');
        if (!pitch) throw new RangeError('Missing MusicXML pitch');
        const step = value(pitch, 'step') as MusicXmlStep;
        const octave = decimal(value(pitch, 'octave'));
        const alter = child(pitch, 'alter');
        const frequency = musicXmlPitchToFrequency({ step, octave, alter: alter ? decimal(alter.textContent?.trim() ?? '') : 0 });
        const start = base + onset;
        const types = children(element, 'tie').map(t => t.getAttribute('type'));
        if (types.some(t => t !== 'start' && t !== 'stop') || new Set(types).size !== types.length) throw new RangeError('Invalid MusicXML tie');
        const key = JSON.stringify([voice, staff, frequency]);
        const active = ties.get(key);
        let note: NoteEvent;
        if (types.includes('stop')) {
          if (!active || Math.abs(active.startBeat + active.durationBeats - start) > EPS) throw new RangeError('Unmatched MusicXML tie');
          note = active;
          note.durationBeats = start + duration - note.startBeat;
          ties.delete(key);
        } else {
          if (active) throw new RangeError('Ambiguous MusicXML tie');
          if (++noteCount > 50_000) throw new RangeError('MusicXML note limit exceeded');
          note = createCompositionNote(track.id, frequency, start, duration, 0.7);
          track.notes.push(note);
        }
        if (types.includes('start')) ties.set(key, note);
      }
      base += extent;
      if (!Number.isFinite(base)) throw new RangeError('Invalid MusicXML measure extent');
      ends.push(base);
    }
    if (ties.size) throw new RangeError('Unclosed MusicXML tie');
    measureEnds.push(ends);
    composition.lengthBeats = Math.max(composition.lengthBeats, base);
    composition.tracks.push(track);
  }
  const reference = measureEnds[0]!;
  if (measureEnds.some(ends => ends.length !== reference.length || ends.some((end, i) => Math.abs(end - reference[i]!) > EPS))) throw new RangeError('Inconsistent MusicXML part measure lengths');
  composition.bpm = tempo ?? 120;
  composition.timeSignature = meter ?? [4, 4];
  if (!tempo) warnings.add('No sound tempo: default 120 BPM.');
  if (!meter) warnings.add('No time signature: default 4/4.');
  const validation = validateProjectComposition(composition);
  if (!validation.valid) throw new RangeError('Invalid imported MusicXML composition');
  return { composition, report: { version: raw.version, noteCount, warnings: [...warnings] } };
}
