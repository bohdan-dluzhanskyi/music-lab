import type { useCompositionStore } from '@/stores/composition.store';
import type { compositionEditGate } from '@/stores/compositionEditGate';

export function createScoreEditLifetime() {
  let active = true;
  return {
    current: () => active,
    invalidate: () => { active = false; },
  };
}

export function subscribeScoreEditInvalidation(
  store: Pick<typeof useCompositionStore, 'subscribe'>,
  gate: Pick<typeof compositionEditGate, 'subscribe' | 'isLocked'>,
  invalidate: () => void,
) {
  const releaseStore = store.subscribe((state, previous) => {
    if (state.composition !== previous.composition || state.selectedTrackId !== previous.selectedTrackId ||
      state.selectedNoteId !== previous.selectedNoteId) invalidate();
  });
  const releaseGate = gate.subscribe(() => {
    if (gate.isLocked()) invalidate();
  });
  return () => { releaseStore(); releaseGate(); };
}
