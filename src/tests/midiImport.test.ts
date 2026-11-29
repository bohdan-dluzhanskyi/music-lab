import { describe, expect, it } from 'vitest';
import { importMidi } from '@/core/midi/midiImport';
import { exportMidi } from '@/core/midi/midiExport';
import { createComposition, createCompositionNote } from '@/core/composition/composition';

function fixture(events: number[]): Uint8Array {
  const data = [...events, 0, 255, 47, 0];
  return new Uint8Array([77,84,104,100,0,0,0,6,0,0,0,1,1,224,77,84,114,107,0,0,0,data.length,...data]);
}
const note = [0,144,69,80, 0x83,0x60,128,69,0];
describe('MIDI import', () => {
  it('reads format 0 with default tempo and meter', () => {
    const { composition, report } = importMidi(fixture(note));
    expect(composition.bpm).toBe(120);
    expect(composition.timeSignature).toEqual([4,4]);
    expect(report.noteCount).toBe(1);
    expect(composition.tracks[0]!.notes[0]).toMatchObject({ pitch: { frequency: 440 }, startBeat: 0, durationBeats: 1, velocity: 80/127 });
  });
  it('round trips microtonal polyphony and extent', () => {
    const source = createComposition();
    source.name = 'Експеримент';
    source.bpm = 89;
    source.timeSignature = [7,8];
    const track = source.tracks[0]!;
    track.notes.push(createCompositionNote(track.id,447.000001,0.1375,1/3,0.63),createCompositionNote(track.id,432,0.1375,1,0.8));
    const before = JSON.stringify(source);
    const exported = exportMidi(source);
    const { composition, report } = importMidi(exported.bytes);
    expect(JSON.stringify(source)).toBe(before);
    expect(composition.name).toBe(source.name);
    expect(composition.bpm).toBeCloseTo(89,3);
    expect(composition.timeSignature).toEqual([7,8]);
    expect(composition.lengthBeats).toBe(16);
    expect(report.noteCount).toBe(2);
    expect(composition.tracks).toHaveLength(1);
    for (const [i,n] of composition.tracks[0]!.notes.entries()) {
      const r = exported.report.notes[i]!;
      expect(n.pitch.frequency).toBe(r.pitch.representedFrequency);
      expect(n.startBeat).toBe(track.notes[i]!.startBeat);
      expect(n.durationBeats).toBeCloseTo(track.notes[i]!.durationBeats,10);
      expect(n.id).not.toBe(track.notes[i]!.id);
    }
  });
  it('accepts note-on zero as note-off', () => {
    expect(importMidi(fixture([0,144,69,80, 10,144,69,0])).report.noteCount).toBe(1);
  });
  it('rejects changing tempo', () => {
    expect(() => importMidi(fixture([1,255,81,3,6,0,0,...note]))).toThrow(/Tempo changes/);
  });
  it('rejects changing meter', () => {
    expect(() => importMidi(fixture([1,255,88,4,3,2,24,8,...note]))).toThrow(/Meter changes/);
  });
  it('rejects bend during a note', () => {
    expect(() => importMidi(fixture([0,144,69,80,1,224,1,64,1,128,69,0]))).toThrow(/Pitch bend during/);
  });
  it('rejects sustain', () => {
    expect(() => importMidi(fixture([0,176,64,127,...note]))).toThrow(/controller 64/);
  });
  it('rejects percussion', () => {
    expect(() => importMidi(fixture([0,153,69,80,10,137,69,0]))).toThrow(/percussion/);
  });
  it('rejects unmatched note off', () => {
    expect(() => importMidi(fixture([0,128,69,0]))).toThrow(/Unmatched/);
  });
  it('rejects unterminated notes', () => {
    expect(() => importMidi(fixture([0,144,69,80]))).toThrow(/Unterminated/);
  });
  it('rejects overlapping identical notes', () => {
    expect(() => importMidi(fixture([0,144,69,80,1,144,69,80]))).toThrow(/Overlapping/);
  });
  it('warns about program changes', () => {
    expect(importMidi(fixture([0,192,12,...note])).report.warnings.join(' ')).toContain('Program changes');
  });
  it('rejects oversized files before parsing', () => {
    expect(() => importMidi(new Uint8Array(8*1024*1024+1))).toThrow(/8 MiB/);
  });
  it('rejects invalid bytes', () => {
    expect(() => importMidi(new Uint8Array())).toThrow(RangeError);
  });
});
