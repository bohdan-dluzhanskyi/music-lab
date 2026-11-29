import { describe, expect, it } from 'vitest';
import { createComposition, createCompositionNote, createTrack } from '@/core/composition/composition';
import { exportMidi } from '@/core/midi/midiExport';

function fixture(frequencies = [440]) {
  const composition = createComposition();
  const track = composition.tracks[0]!;
  track.notes = frequencies.map(f => createCompositionNote(track.id, f, 0, 1, 0.63));
  return composition;
}

describe('MIDI export', () => {
  it('writes an SMF type 1 header and correct chunk lengths', () => {
    const { bytes } = exportMidi(fixture());
    expect(Array.from(bytes.slice(0, 14))).toEqual([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, 2, 3, 192]);
    const view = new DataView(bytes.buffer);
    let offset = 14;
    for (let i = 0; i < 2; i++) {
      expect(new TextDecoder().decode(bytes.slice(offset, offset + 4))).toBe('MTrk');
      offset += 8 + view.getUint32(offset + 4);
      expect(Array.from(bytes.slice(offset - 3, offset))).toEqual([255, 47, 0]);
    }
    expect(offset).toBe(bytes.length);
  });
  it('does not mutate canonical data', () => {
    const composition = fixture([447.000001]);
    const before = structuredClone(composition);
    exportMidi(composition);
    expect(composition).toEqual(before);
  });
  it('separates overlapping different bends', () => {
    const { report } = exportMidi(fixture([440, 447]));
    expect(report.notes[0]!.channel).not.toBe(report.notes[1]!.channel);
  });
  it('separates overlapping identical pitches', () => {
    const { report } = exportMidi(fixture([440, 440]));
    expect(report.notes[0]!.channel).not.toBe(report.notes[1]!.channel);
  });
  it('shares a channel for compatible pitches', () => {
    const { report } = exportMidi(fixture([440, 880]));
    expect(report.notes[0]!.channel).toBe(report.notes[1]!.channel);
  });
  it('reuses channels after a note ends', () => {
    const composition = fixture([440, 447]);
    composition.tracks[0]!.notes[1]!.startBeat = 1;
    const { report } = exportMidi(composition);
    expect(report.notes[0]!.channel).toBe(report.notes[1]!.channel);
  });
  it('reserves the percussion channel', () => {
    const { report } = exportMidi(fixture(Array(15).fill(440)));
    expect(report.notes.map(n => n.channel)).not.toContain(9);
    expect(new Set(report.notes.map(n => n.channel)).size).toBe(15);
  });
  it('rejects channel exhaustion', () => {
    expect(() => exportMidi(fixture(Array(16).fill(440)))).toThrow(/channel capacity/);
  });
  it('keeps channels exclusive across tracks', () => {
    const composition = fixture();
    const track = createTrack(1);
    track.notes.push(createCompositionNote(track.id, 440, 2));
    composition.tracks.push(track);
    const { report } = exportMidi(composition);
    expect(report.notes[0]!.channel).not.toBe(report.notes[1]!.channel);
  });
  it('reports omitted silent notes', () => {
    const composition = fixture();
    composition.tracks[0]!.notes[0]!.velocity = 0;
    expect(exportMidi(composition).report.notes[0]).toMatchObject({ omitted: true, channel: null });
  });
  it('raises positive tiny velocity to one', () => {
    const composition = fixture();
    composition.tracks[0]!.notes[0]!.velocity = 0.0001;
    expect(exportMidi(composition).report.notes[0]!.velocityError).toBeCloseTo(1 / 127 - 0.0001);
  });
  it('preserves a minimum tick duration', () => {
    const composition = fixture();
    composition.tracks[0]!.notes[0]!.durationBeats = 0.00001;
    expect(exportMidi(composition).report.notes[0]!.durationErrorBeats).toBeCloseTo(1 / 960 - 0.00001);
  });
  it('reports clipping', () => {
    expect(exportMidi(fixture([20000])).report.notes[0]!.pitch.clipped).toBe(true);
  });
  it('rejects an invalid composition', () => {
    const composition = fixture();
    composition.bpm = NaN;
    expect(() => exportMidi(composition)).toThrow(RangeError);
  });
  it('rejects an unrepresentable meter numerator', () => {
    const composition = fixture();
    composition.timeSignature = [256, 4];
    expect(() => exportMidi(composition)).toThrow(/numerator/);
  });
  it('rejects an excessive delta rather than wrapping', () => {
    const composition = fixture();
    composition.lengthBeats = 1_000_000;
    expect(() => exportMidi(composition)).toThrow(/VLQ/);
  });
  it('supports empty compositions', () => {
    const composition = fixture();
    composition.tracks = [];
    expect(exportMidi(composition).report.notes).toEqual([]);
  });
  it('is deterministic', () => {
    const composition = fixture([447, 440]);
    expect(exportMidi(composition)).toEqual(exportMidi(composition));
  });
});
