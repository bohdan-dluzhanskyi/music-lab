import { useCompositionStore } from '@/stores/composition.store';
import { createCompositionEditGate } from '@/stores/compositionEditGate';
import { expect, it } from 'vitest';
import { createScoreEditLifetime, subscribeScoreEditInvalidation } from '@/features/notation/scoreEditDraft';

it('never revives an opening after invalidation even when current values return', () => {
  const draft = createScoreEditLifetime();
  expect(draft.current()).toBe(true);
  draft.invalidate();
  expect(draft.current()).toBe(false);
  expect(createScoreEditLifetime().current()).toBe(true);
  expect(draft.current()).toBe(false);
});

it('rejects restored snapshots, selection ABA and synchronous gate cycles', () => {
  const before = useCompositionStore.getState();
  const gate = createCompositionEditGate();
  let lifetime = createScoreEditLifetime();
  const release = subscribeScoreEditInvalidation(useCompositionStore, gate, () => lifetime.invalidate());
  try {
    useCompositionStore.setState({composition:{...before.composition}});
    useCompositionStore.setState({composition:before.composition});
    expect(lifetime.current()).toBe(false);
    lifetime = createScoreEditLifetime();
    useCompositionStore.setState({selectedNoteId:'temporary'});
    useCompositionStore.setState({selectedNoteId:before.selectedNoteId});
    expect(lifetime.current()).toBe(false);
    lifetime = createScoreEditLifetime();
    gate.release(gate.acquire()!);
    expect(lifetime.current()).toBe(false);
  } finally {
    release();
    useCompositionStore.setState(before);
  }
});
