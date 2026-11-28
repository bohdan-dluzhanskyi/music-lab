import { expect, it, vi } from 'vitest';
import { sequencer } from '@/engines/audio/Sequencer';
import { useCompositionStore } from '@/stores/composition.store';
import { useSequencerStore } from '@/stores/sequencer.store';
import { getCompositionLength } from '@/core/composition/composition';
import { createRepresentationLayoutPublisher } from '@/engines/notation/scoreGeometry';
import { createPassiveCursorProjection } from '@/features/notation/StaffNotation/passiveCursorProjection';
import { sparseNotationLayout, syncLayoutInput } from './fixtures/notationTablatureSync';
import { pianoFixture } from './fixtures/pianoGrandStaff';
import { createRevealIntentTracker } from '@/features/notation/StaffNotation/scoreRevealCoordinator';
import { followAfterInput, scoreScrollBehavior, shouldRevealSystem } from '@/features/notation/StaffNotation/scoreFollow';

it.each([0, 0.75])('captures the actual normalized seek beat with late geometry and live beat %s', async liveBeat => {
  const transport = useSequencerStore.getState;
  const originalComposition = useCompositionStore.getState();
  const tracker = createRevealIntentTracker(transport().navigation.revision);
  const unsubscribe = useSequencerStore.subscribe(state => tracker.observe(state.navigation, state.position));
  const start = vi.spyOn(sequencer, 'play').mockResolvedValue(true);
  const position = vi.spyOn(sequencer, 'getPosition').mockReturnValue(0);
  vi.spyOn(sequencer, 'hasEnded').mockReturnValue(false);
  vi.stubGlobal('requestAnimationFrame', () => 1);
  vi.stubGlobal('cancelAnimationFrame', () => {});
  try {
    useCompositionStore.setState(pianoFixture().state);
    if (!transport().loop) transport().toggleLoop();
    await transport().play();
    const seek = vi.fn(transport().seek);
    const end = getCompositionLength(useCompositionStore.getState().composition);
    const staff = createRepresentationLayoutPublisher();
    const tab = createRepresentationLayoutPublisher();
    const standardIdentity = staff.begin(syncLayoutInput);
    const tabIdentity = tab.begin({ ...syncLayoutInput, representation: 'tablature' });
    expect(staff.read()).toBeUndefined();
    expect(tab.read()).toBeUndefined();

    position.mockReturnValue(liveBeat);
    seek(end);
    const revision = transport().navigation.revision;
    expect(transport().position).toBe(0);
    await Promise.resolve();
    expect(staff.publish(sparseNotationLayout(standardIdentity))).toBe(true);
    expect(tab.publish(sparseNotationLayout(tabIdentity))).toBe(true);
    expect(tracker.read()).toEqual({ kind: 'seek', revision, beat: 0 });
    const standard = createPassiveCursorProjection(staff.read()!, standardIdentity)!;
    const tablature = createPassiveCursorProjection(tab.read()!, tabIdentity)!;
    expect([standard(transport().position)?.sourceBeat, tablature(transport().position)?.sourceBeat])
      .toEqual([liveBeat, liveBeat]);
    expect(standard(tracker.read()!.beat)?.sourceBeat).toBe(0);
    expect(seek).toHaveBeenCalledExactlyOnceWith(end);
    expect(start.mock.calls[1]?.[1]).toBe(0);
    tracker.complete();
    expect(tracker.read()).toBeNull();
  } finally {
    unsubscribe();
    transport().stop();
    if (transport().loop) transport().toggleLoop();
    useCompositionStore.setState(originalComposition);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  }
});

it('supersedes an obsolete seek and preserves Pause viewport', () => {
  const tracker = createRevealIntentTracker();
  tracker.observe({ kind: 'seek', revision: 1 }, 4);
  tracker.observe({ kind: 'seek', revision: 2 }, 8);
  expect(tracker.read()?.beat).toBe(8);
  tracker.observe({ kind: 'pause', revision: 3 }, 9);
  expect(tracker.read()).toBeNull();
  tracker.observe({ kind: 'stop', revision: 4 }, 0);
  expect(tracker.read()?.beat).toBe(0);
});

it('suspends only for manual input and retains explicit seek and suspended Stop', () => {
  expect(followAfterInput('following', 'programmatic')).toBe('following');
  expect(followAfterInput('following', 'manual')).toBe('suspended');
  expect(followAfterInput('suspended', 'toggle')).toBe('following');
  expect(shouldRevealSystem('off', 'seek', false)).toBe(true);
  expect(shouldRevealSystem('suspended', 'stop', false)).toBe(true);
  expect(shouldRevealSystem('following', 'pause', false)).toBe(false);
  expect(scoreScrollBehavior(true)).toBe('instant');
});
