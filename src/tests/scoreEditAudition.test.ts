import { expect, it, vi } from 'vitest';

const mock = vi.hoisted(() => ({
  attacks: vi.fn(), release: vi.fn(), disposed: vi.fn(), start: vi.fn<() => Promise<void>>(),
}));
vi.mock('tone', () => {
  class Node {
    toDestination() { return this; }
    connect() { return this; }
    set() { return this; }
    dispose() { mock.disposed(); }
    triggerAttackRelease(...args: unknown[]) { mock.attacks(...args); }
    releaseAll() { mock.release(); }
  }
  return { start: mock.start, now: () => 0, Gain: Node, Limiter: Node, PolySynth: Node, Synth: Node };
});

import { audioEngine } from '@/engines/audio/AudioEngine';

it('cancels delayed inspector attacks and disposes only its own voice', async () => {
  let ready!: () => void;
  mock.start.mockImplementation(() => new Promise(resolve => { ready = resolve; }));
  const first = Symbol();
  const pending = audioEngine.playOwnedTone(first, 447, () => true);
  audioEngine.cancelOwnedTone(first);
  ready();
  await pending;
  expect(mock.attacks).not.toHaveBeenCalled();
  const second = Symbol();
  await audioEngine.playOwnedTone(second, 447, () => true);
  expect(mock.attacks.mock.calls[0]?.[0]).toBe(447);
  audioEngine.cancelOwnedTone(first);
  expect(mock.disposed).not.toHaveBeenCalled();
  audioEngine.cancelOwnedTone(second);
  expect(mock.disposed).toHaveBeenCalledOnce();
  expect(mock.release).not.toHaveBeenCalled();
  audioEngine.dispose();
});

it('checks authorization after delayed startup and replaces an outstanding owner without reviving it', async () => {
  mock.attacks.mockClear();
  mock.release.mockClear();
  mock.disposed.mockClear();
  let ready!: () => void;
  mock.start.mockImplementation(() => new Promise(resolve => { ready = resolve; }));
  const first = Symbol();
  const second = Symbol();
  let allowed = true;
  const firstPending = audioEngine.playOwnedTone(first, 447, () => true);
  const nextPending = audioEngine.playOwnedTone(second, 440, () => allowed);
  // Playback authorization changes before the shared Tone startup returns.
  allowed = false;
  ready();
  await Promise.all([firstPending, nextPending]);
  expect(mock.attacks).not.toHaveBeenCalled();
  await audioEngine.playOwnedTone(second, 894, () => true);
  expect(mock.attacks.mock.calls[0]?.[0]).toBe(894);
  audioEngine.stopAll();
  expect(mock.disposed).toHaveBeenCalledOnce();
  expect(mock.release).toHaveBeenCalledOnce();
  audioEngine.dispose();
});
