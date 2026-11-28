import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { sequencer } from '@/engines/audio/Sequencer';
import { useSequencerStore } from '@/stores/sequencer.store';
import { useCompositionStore } from '@/stores/composition.store';
import { createPassiveCursorProjection } from '@/features/notation/StaffNotation/passiveCursorProjection';
import { createRepresentationLayoutPublisher } from '@/engines/notation/scoreGeometry';
import { sparseNotationLayout, syncLayoutInput } from './fixtures/notationTablatureSync';
import { pianoFixture } from './fixtures/pianoGrandStaff';

const state = useSequencerStore.getState;
let frames: Map<number, FrameRequestCallback>;
let ticket: number;
function frame() {
  const current = [...frames.values()];
  frames.clear();
  current.forEach((fn) => fn(0));
}

describe('shared position and passive cursor lifecycle', () => {
  beforeEach(() => {
    frames = new Map();
    ticket = 0;
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => {
      frames.set(++ticket, fn);
      return ticket;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
    state().stop();
    if (state().loop) state().toggleLoop();
    const { composition, selectedTrackId } = pianoFixture().state;
    useCompositionStore.setState({ composition, selectedTrackId });
  });
  afterEach(() => {
    state().stop();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('uses one Sequencer for play, pause, resume, seek, loop, and stop across overlays', async () => {
    const start = vi.spyOn(sequencer, 'play').mockResolvedValue(true);
    const position = vi.spyOn(sequencer, 'getPosition').mockReturnValue(0);
    const ended = vi.spyOn(sequencer, 'hasEnded').mockReturnValue(false);
    const staff = createRepresentationLayoutPublisher();
    const tab = createRepresentationLayoutPublisher();
    const staffOwner = staff.begin(syncLayoutInput);
    const tabOwner = tab.begin({ ...syncLayoutInput, representation: 'tablature' });
    staff.publish(sparseNotationLayout(staffOwner));
    tab.publish(sparseNotationLayout(tabOwner));
    const a = createPassiveCursorProjection(staff.read()!, staffOwner)!;
    const b = createPassiveCursorProjection(tab.read()!, tabOwner)!;
    const beats = () => [a(state().position)?.sourceBeat, b(state().position)?.sourceBeat];

    await state().play();
    expect(state().status).toBe('playing');
    position.mockReturnValue(1);
    frame();
    expect(beats()).toEqual([1, 1]);
    state().pause();
    expect(state().status).toBe('paused');
    expect(beats()).toEqual([1, 1]);
    await state().play();
    expect(start.mock.calls[1]?.[1]).toBe(1);
    useCompositionStore.getState().selectTrack('bass');
    expect(start).toHaveBeenCalledTimes(2);
    position.mockReturnValue(2);
    state().seek(2);
    await Promise.resolve();
    expect(beats()).toEqual([2, 2]);
    state().toggleLoop();
    ended.mockReturnValueOnce(true);
    frame();
    position.mockReturnValue(0);
    frame();
    await Promise.resolve();
    expect(start).toHaveBeenCalledTimes(4);
    expect(state().navigation.kind).toBe('loop');
    expect(beats()).toEqual([0, 0]);
    state().stop();
    expect(state().status).toBe('stopped');
    expect(beats()).toEqual([0, 0]);
  });

  it('reads the latest beat when geometry arrives, rejects obsolete ownership, and causes no effects', () => {
    const owner = createRepresentationLayoutPublisher();
    const old = owner.begin(syncLayoutInput);
    const fresh = owner.begin({ ...syncLayoutInput, trackId: 'later', preparationRequestId: 3 });
    const seek = vi.spyOn(sequencer, 'play');
    state().seek(1);
    state().seek(3);
    expect(createPassiveCursorProjection(sparseNotationLayout(old), fresh)).toBeNull();
    expect(owner.publish(sparseNotationLayout(old))).toBe(false);
    expect(owner.publish(sparseNotationLayout(fresh))).toBe(true);
    const map = createPassiveCursorProjection(owner.read()!, fresh)!;
    expect(map(state().position)?.sourceBeat).toBe(3);
    expect(seek).not.toHaveBeenCalled();
  });
});
