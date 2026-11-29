import { expect, it } from 'vitest';
import { createComposition } from '@/core/composition/composition';
import { useCompositionStore } from '@/stores/composition.store';
import { compositionEditGate } from '@/stores/compositionEditGate';

it('does not publish invalid, stale or locked commands', () => {
  const before = useCompositionStore.getState();
  const composition = createComposition();
  const trackId = composition.tracks[0]!.id;
  useCompositionStore.setState({ composition, selectedTrackId: trackId });
  const state = useCompositionStore.getState();
  const command = { kind: 'insert' as const, trackId, composition, current: () => true,
    values: { frequency: 447, startBeat: 0, durationBeats: 1, velocity: 0.5 } };
  try {
    expect(state.applyScoreEdit({...command, values:{...command.values, startBeat:Infinity}})).toBe('invalid');
    expect(state.applyScoreEdit({...command, current:() => false})).toBe('stale');
    expect(state.applyScoreEdit({...command, trackId:'missing'})).toBe('stale');
    const lock = compositionEditGate.acquire()!;
    try {
      expect(state.applyScoreEdit(command)).toBe('locked');
    } finally {
      compositionEditGate.release(lock);
    }
    expect(useCompositionStore.getState()).toBe(state);
  } finally {
    useCompositionStore.setState(before);
  }
});
