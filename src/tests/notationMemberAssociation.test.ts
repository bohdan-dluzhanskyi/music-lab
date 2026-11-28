import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { frequencyToNotationPitch } from '@/core/notation/pitch';
import { prepareScoreResult } from '@/core/notation/score';
import { notationEngine } from '@/engines/notation/NotationEngine';
import { createTablatureMemberNote } from '@/engines/notation/TablatureEngine';
import { notationSyncNotes } from './fixtures/notationTablatureSync';

describe('explicit renderer source members', () => {
  beforeEach(() => {
    const warn = console.warn;
    vi.spyOn(console, 'warn').mockImplementation((...args) => {
      if (args[0] !== 'Element: No context for txtCanvas. Returning empty text metrics.')
        warn(...args);
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it('binds ordered staff keys to IDs for unisons, independent voices and tied fragments', () => {
    const source = notationSyncNotes();
    const before = structuredClone(source);
    const score = prepareScoreResult(source, 13.5);
    const options = { score, timeSignature: [4, 4] as const, availableWidth: 350 };
    const standard = notationEngine.layoutStandard(options);
    const piano = notationEngine.layoutPiano(options, 1);
    for (const events of [standard.events, piano.measures.flatMap((measure) => measure.events)]) {
      const chords = events.filter(({ event }) => event.sourceNoteIds.includes('unison'));
      expect(chords.length).toBeGreaterThan(0);
      expect(chords[0]!.memberSourceIds).toContain('lower');
      expect(chords[0]!.memberSourceIds).not.toContain('voice');
      expect(events.some(({ memberSourceIds }) => memberSourceIds.includes('voice'))).toBe(true);
      const ties = events.filter(({ memberSourceIds }) => memberSourceIds.includes('tied'));
      expect(new Set(ties.map(({ row }) => row)).size).toBeGreaterThan(1);
      for (const { event, note, memberSourceIds } of events) {
        expect(memberSourceIds).toEqual(event.isRest ? [] : event.notes.map((note) => note.id));
        if (!event.isRest)
          expect(note.getKeys()).toEqual(
            event.notes.map(({ pitch }) => frequencyToNotationPitch(pitch.frequency).key),
          );
      }
    }
    expect(source).toEqual(before);
  });

  it('binds tab positions in supplied string order and keeps incomplete fragments as ghosts', () => {
    const [upper, lower, unison] = notationSyncNotes();
    const score = prepareScoreResult([upper!, lower!, unison!], 4);
    const event = score.measures[0]!.voices[0]!.segments.find((segment) => !segment.isRest)!;
    const positions = [
      { note: unison!, position: { string: 5, fret: 12 } },
      { note: upper!, position: { string: 1, fret: 3 } },
      { note: lower!, position: { string: 3, fret: 8 } },
    ];
    const rendered = createTablatureMemberNote(event, positions)!;
    expect(rendered.note.getPositions()).toMatchObject([
      { str: 5, fret: 12 },
      { str: 1, fret: 3 },
      { str: 3, fret: 8 },
    ]);
    expect(rendered.memberSourceIds).toEqual(['unison', 'upper', 'lower']);
    expect(createTablatureMemberNote(event, positions.slice(1))).toBeUndefined();
    expect(
      createTablatureMemberNote(event, [positions[0]!, positions[0]!, positions[2]!]),
    ).toBeUndefined();
  });
});
