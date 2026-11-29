import { scoreNote } from './pianoGrandStaff';

export function scoreEditingFixture(bars = 8) {
  const trackId = 'score-edit';
  const note = (id: string, beat: number, duration: number, hz: number) => scoreNote(id, beat, duration, hz, trackId);
  return {
    trackId,
    lengthBeats: bars * 4,
    notes: [
      { ...note('microtone', 0.1375, 0.3333333333333333, 447), velocity: 0.63 },
      note('unison-a', 4, 1, 440),
      note('unison-b', 4, 2, 440),
      note('chord-member', 4, 1, 659.255),
      note('unplayable', 8, 1, 22),
      note('tied', 11, 3, 440),
    ],
  };
}
