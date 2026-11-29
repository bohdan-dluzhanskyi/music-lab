import { expect, it } from 'vitest';
import { useCompositionStore } from '@/stores/composition.store';
import { createComposition, getCompositionLength, getScheduledNotes } from '@/core/composition/composition';
import { samePreparationInput } from '@/features/notation/scorePreparationSession';

it('updates shared preparation inputs and schedules the exact edited event', () => {
  const store = useCompositionStore;
  const prior = store.getState();
  const composition = createComposition();
  const trackId = composition.tracks[0]!.id;
  const input = (current: typeof composition) => ({
    lengthBeats: getCompositionLength(current), notes: current.tracks[0]!.notes,
    trackId, timeSignature: current.timeSignature,
  });
  store.setState({ composition, selectedTrackId: trackId });
  try {
    const values = { frequency: 447.000001, startBeat: 0.1375, durationBeats: 0.333, velocity: 0.63 };
    const state = store.getState();
    expect(state.applyScoreEdit({kind:'insert', composition, trackId, values, current:()=>true})).toBe('applied');
    const next = store.getState().composition;
    expect(samePreparationInput(input(composition), input(next))).toBe(false);
    expect(getScheduledNotes(next, 0, 4)[0]).toMatchObject({
      ...values, trackId, sourceNoteId: next.tracks[0]!.notes[0]!.id,
    });
  } finally {
    store.setState(prior);
  }
});
