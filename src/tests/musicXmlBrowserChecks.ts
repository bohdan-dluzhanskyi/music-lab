import { readMusicXml } from '@/core/musicxml/musicXmlReader';
import { importMusicXml } from '@/core/musicxml/musicXmlImport';
import { exportMusicXml } from '@/core/musicxml/musicXmlExport';
import { createComposition, createCompositionNote } from '@/core/composition/composition';

// Run explicitly from the browser console on the local Vite server.
export function runMusicXmlBrowserChecks() {
  const results: { name: string; status: string; error?: string }[] = [];
  function check(name: string, run: () => void) {
    try { run(); results.push({ name, status: 'PASS' }); }
    catch (error) { results.push({ name, status: 'FAIL', error: String(error) }); }
  }
  function assert(condition: boolean) {
    if (!condition) throw new Error('Assertion failed');
  }
  function rejects(run: () => unknown) {
    try { run(); } catch (error) { assert(error instanceof RangeError); return; }
    throw new Error('Expected RangeError');
  }
  const valid = '<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>A &amp; B</part-name></score-part></part-list><part id="P1"><measure number="1"/></part></score-partwise>';
  const note = '<note><pitch><step>A</step><octave>4</octave></pitch><duration>1</duration></note>';
  const score = (content: string) => valid.replace('<measure number="1"/>', `<measure number="1">${content}</measure>`);
  check('Reader: parts and names', () => {
    const r = readMusicXml(valid);
    assert(r.version === '4.0' && r.parts[0]?.name === 'A & B' && r.parts[0]?.measures.length === 1);
  });
  for (const [i, text] of ['<broken>', '<score-timewise/>', valid.replace('part id="P1"', 'part id="P2"'), valid.replace('<measure number="1"/>', '')].entries()) {
    check(`Reader: invalid structure ${i + 1}`, () => rejects(() => readMusicXml(text)));
  }
  check('Import: pitch and duration', () => {
    const r = importMusicXml(score(note));
    assert(r.composition.tracks[0]!.notes[0]!.pitch.frequency === 440 && r.composition.lengthBeats === 1 && r.report.noteCount === 1);
  });
  check('Import: divisions', () => {
    assert(importMusicXml(score('<attributes><divisions>4</divisions></attributes>' + note)).composition.tracks[0]!.notes[0]!.durationBeats === 0.25);
  });
  check('Import: backup and chords', () => {
    const notes = importMusicXml(score(note + note.replace('<note>', '<note><chord/>') + '<backup><duration>1</duration></backup>' + note)).composition.tracks[0]!.notes;
    assert(notes.length === 3 && notes.every(n => n.startBeat === 0));
  });
  check('Import: ties', () => {
    const r = importMusicXml(score(note.replace('</note>', '<tie type="start"/></note>') + note.replace('</note>', '<tie type="stop"/></note>')));
    assert(r.report.noteCount === 1 && r.composition.tracks[0]!.notes[0]!.durationBeats === 2);
  });
  for (const [i, content] of ['<backup><duration>1</duration></backup>', note.replace('</note>', '<tie type="stop"/></note>'), note.replace('</note>', '<tie type="start"/></note>'), note.replace('<duration>1', '<duration>0'), '<attributes><transpose/></attributes>', '<barline><repeat direction="backward"/></barline>'].entries()) {
    check(`Import: unsupported content ${i + 1}`, () => rejects(() => importMusicXml(score(content))));
  }
  check('Import: microtonal round trip', () => {
    const source = createComposition();
    const track = source.tracks[0]!;
    track.notes.push(createCompositionNote(track.id, 447.000001, 3.5, 1, 0.63));
    const exported = exportMusicXml(source);
    const n = importMusicXml(exported.xml).composition.tracks[0]!.notes[0]!;
    assert(Math.abs(n.pitch.frequency - exported.report.notes[0]!.representedFrequency) < 5e-9 && n.startBeat === 3.5 && n.durationBeats === 1);
  });
  return { passed: results.filter(r => r.status === 'PASS').length, total: results.length, results };
}
