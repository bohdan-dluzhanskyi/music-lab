import { describe, expect, it } from 'vitest';
import { createComposition, createCompositionNote, createTrack } from '@/core/composition/composition';
import { exportMusicXml } from '@/core/musicxml/musicXmlExport';

function fixture() {
  const composition = createComposition();
  composition.lengthBeats = 4;
  const track = composition.tracks[0]!;
  return { composition, track };
}

describe('MusicXML export', () => {
  it('exports an empty part with rests', () => {
    const { composition } = fixture();
    const result = exportMusicXml(composition);
    expect(result.xml).toContain('<score-partwise version="4.0">');
    expect(result.xml).toContain('<rest/>');
    expect(result.report.notes).toEqual([]);
  });
  it('escapes titles and names', () => {
    const { composition, track } = fixture();
    composition.name = 'A & B < C';
    track.name = '"Piano"';
    const { xml } = exportMusicXml(composition);
    expect(xml).toContain('A &amp; B &lt; C');
    expect(xml).toContain('&quot;Piano&quot;');
  });
  it('writes tempo, meter and divisions', () => {
    const { composition } = fixture();
    composition.bpm = 89;
    composition.timeSignature = [7, 8];
    const { xml } = exportMusicXml(composition);
    expect(xml).toContain('<divisions>256</divisions>');
    expect(xml).toContain('<beats>7</beats><beat-type>8</beat-type>');
    expect(xml).toContain('<sound tempo="89"/>');
  });
  it('reports microtonal pitch without mutating source', () => {
    const { composition, track } = fixture();
    track.notes.push(createCompositionNote(track.id, 447.000001, 0, 1));
    const before = structuredClone(composition);
    const result = exportMusicXml(composition);
    expect(result.xml).toContain('<step>A</step><alter>0.');
    expect(Math.abs(result.report.notes[0]!.errorCents)).toBeLessThan(1e-6);
    expect(composition).toEqual(before);
  });
  it('writes chords', () => {
    const { composition, track } = fixture();
    track.notes.push(createCompositionNote(track.id, 440, 0, 1), createCompositionNote(track.id, 660, 0, 1));
    expect(exportMusicXml(composition).xml).toContain('<chord/>');
  });
  it('writes independent voices with backup', () => {
    const { composition, track } = fixture();
    track.notes.push(createCompositionNote(track.id, 440, 0, 2), createCompositionNote(track.id, 660, 1, 1));
    expect(exportMusicXml(composition).xml).toContain('<backup><duration>1024</duration></backup>');
  });
  it('writes ties across bars', () => {
    const { composition, track } = fixture();
    track.notes.push(createCompositionNote(track.id, 440, 3, 2));
    const { xml, report } = exportMusicXml(composition);
    expect(xml).toContain('<tie type="start"/>');
    expect(xml).toContain('<tie type="stop"/>');
    expect(xml).toContain('<tied type="start"/>');
    expect(report.notes[0]!.durationErrorBeats).toBe(0);
    expect(report.writtenLengthBeats).toBe(8);
  });
  it('writes dotted durations', () => {
    const { composition, track } = fixture();
    track.notes.push(createCompositionNote(track.id, 440, 0, 1.5));
    expect(exportMusicXml(composition).xml).toContain('<type>quarter</type><dot/>');
  });
  it('includes muted tracks and reports padding', () => {
    const { composition, track } = fixture();
    composition.lengthBeats = 1;
    track.muted = true;
    track.notes.push(createCompositionNote(track.id, 440, 0, 1));
    composition.tracks.push(createTrack(1));
    const result = exportMusicXml(composition);
    expect(result.xml).toContain('<part id="P2">');
    expect(result.report.notes).toHaveLength(1);
    expect(result.report.writtenLengthBeats).toBe(4);
  });
  it('rejects unsupported octave', () => {
    const { composition, track } = fixture();
    track.notes.push(createCompositionNote(track.id, 20000, 0, 1));
    expect(() => exportMusicXml(composition)).toThrow('Unsupported MusicXML pitch');
  });
  it('rejects a composition without parts', () => {
    const { composition } = fixture();
    composition.tracks = [];
    expect(() => exportMusicXml(composition)).toThrow('at least one part');
  });
  it('rejects invalid XML characters', () => {
    const { composition } = fixture();
    composition.name = 'bad\u0000name';
    expect(() => exportMusicXml(composition)).toThrow('Invalid XML character');
  });
});
