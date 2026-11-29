import { describe, expect, it } from 'vitest';
import { importMusicXml } from '@/core/musicxml/musicXmlImport';
import { exportMusicXml } from '@/core/musicxml/musicXmlExport';
import { createComposition, createCompositionNote } from '@/core/composition/composition';

const note = '<note><pitch><step>A</step><octave>4</octave></pitch><duration>1</duration></note>';
function score(content: string): string {
  return `<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Test</part-name></score-part></part-list><part id="P1"><measure number="1">${content}</measure></part></score-partwise>`;
}

it('rejects DTD before parsing', () => {
  expect(() => importMusicXml('<!DOCTYPE x>' + score(note))).toThrow(RangeError);
});

describe.skipIf(typeof DOMParser === 'undefined')('MusicXML import in browser', () => {
  it('restores pitch and duration', () => {
    const result = importMusicXml(score(note));
    expect(result.composition.tracks[0]!.notes[0]!.pitch.frequency).toBe(440);
    expect(result.composition.lengthBeats).toBe(1);
    expect(result.report.noteCount).toBe(1);
  });
  it('uses divisions', () => {
    const result = importMusicXml(score('<attributes><divisions>4</divisions></attributes>' + note));
    expect(result.composition.tracks[0]!.notes[0]!.durationBeats).toBe(0.25);
  });
  it('handles backup and chords', () => {
    const result = importMusicXml(score(note + note.replace('<note>', '<note><chord/>') + '<backup><duration>1</duration></backup>' + note));
    expect(result.composition.tracks[0]!.notes.map(n => n.startBeat)).toEqual([0, 0, 0]);
  });
  it('joins ties', () => {
    const result = importMusicXml(score(note.replace('</note>', '<tie type="start"/></note>') + note.replace('</note>', '<tie type="stop"/></note>')));
    expect(result.report.noteCount).toBe(1);
    expect(result.composition.tracks[0]!.notes[0]!.durationBeats).toBe(2);
  });
  it.each(['<backup><duration>1</duration></backup>', note.replace('</note>', '<tie type="stop"/></note>'), note.replace('</note>', '<tie type="start"/></note>'), note.replace('<duration>1', '<duration>0'), '<attributes><transpose/></attributes>', '<barline><repeat direction="backward"/></barline>'])('rejects unsupported content %s', content => {
    expect(() => importMusicXml(score(content))).toThrow(RangeError);
  });
  it('round-trips exported microtonal notes and ties', () => {
    const source = createComposition();
    const track = source.tracks[0]!;
    track.notes.push(createCompositionNote(track.id, 447.000001, 3.5, 1, 0.63));
    const exported = exportMusicXml(source);
    const restored = importMusicXml(exported.xml).composition;
    const n = restored.tracks[0]!.notes[0]!;
    expect(n.pitch.frequency).toBeCloseTo(exported.report.notes[0]!.representedFrequency, 8);
    expect(n.startBeat).toBe(3.5);
    expect(n.durationBeats).toBe(1);
  });
});
