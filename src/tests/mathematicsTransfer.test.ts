import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { transferSequence } from '@/features/mathematics/transferSequence';
import { useCompositionStore } from '@/stores/composition.store';
import { useSequencerStore } from '@/stores/sequencer.store';
import { compositionEditGate } from '@/stores/compositionEditGate';
import { pianoFixture, scoreNote } from './fixtures/pianoGrandStaff';

const store = useCompositionStore.getState;
const transport = useSequencerStore.getState;
const source = [scoreNote('generated', 0.35, 0.65, 271.023)];

beforeEach(() => {
  const { composition, selectedTrackId } = pianoFixture().state;
  useCompositionStore.setState({
    composition,
    selectedTrackId,
    selectedNoteId: 'bass',
    past: [composition],
    future: [composition],
  });
});
afterEach(() => {
  vi.restoreAllMocks();
  useSequencerStore.setState({ status: 'stopped', position: 0 });
});

it.each(['initializing', 'playing'] as const)(
  'rejects Mathematics transfer before any side effect while %s',
  (status) => {
    useSequencerStore.setState({ status, position: 1 });
    const token = compositionEditGate.acquire()!;
    const before = store();
    const stop = vi.spyOn(transport(), 'stop');
    const importNotes = vi.spyOn(store(), 'importSequence');
    const setBpm = vi.spyOn(store(), 'setBpm');
    const navigate = vi.fn();
    try {
      transferSequence(source, 'Generated', 6, 138, navigate);
      expect(stop).not.toHaveBeenCalled();
      expect(importNotes).not.toHaveBeenCalled();
      expect(setBpm).not.toHaveBeenCalled();
      expect(navigate).not.toHaveBeenCalled();
      expect(store()).toBe(before);
      expect(transport()).toMatchObject({ status, position: 1 });
    } finally {
      compositionEditGate.release(token);
    }
  },
);

it.each(['stopped', 'paused'] as const)(
  'applies explicitly selected generator tempo while %s',
  (status) => {
    useSequencerStore.setState({ status, position: 1 });
    const navigate = vi.fn();
    const before = store();
    transferSequence(source, 'Generated', 7, 138, navigate, 'generator');
    expect(transport()).toMatchObject({ status: 'stopped', position: 0 });
    const imported = store().composition.tracks.at(-1)!;
    expect(imported.name).toBe('Generated');
    expect(imported.notes[0]).toMatchObject({
      startBeat: 0.35,
      durationBeats: 0.65,
      pitch: { frequency: 271.023 },
    });
    expect(store().composition).toMatchObject({ bpm: 138, lengthBeats: 7 });
    expect(store().past).toHaveLength(before.past.length + 1);
    expect(store().future).toEqual([]);
    expect(store().selectedTrackId).toBe(imported.id);
    expect(store().selectedNoteId).toBeNull();
    expect(navigate).toHaveBeenCalledExactlyOnceWith('/composer');
  },
);


it.each(['stopped', 'paused'] as const)('keeps composition tempo by default while %s', (status) => {
  useSequencerStore.setState({ status, position: 1 });
  const before = store();
  const navigate = vi.fn();
  transferSequence(source, 'Generated', 7, 138, navigate);
  expect(store().composition.bpm).toBe(before.composition.bpm);
  expect(store().composition.tracks.slice(0, -1)).toEqual(before.composition.tracks);
  expect(store().past).toHaveLength(before.past.length + 1);
  expect(navigate).toHaveBeenCalledExactlyOnceWith('/composer');
});

it('undoes and redoes the entire generator tempo transfer in one step', () => {
  const before = store().composition;
  transferSequence(source, 'Generated', 7, 138, vi.fn(), 'generator');
  const after = store().composition;
  expect(after.bpm).toBe(138);
  expect(after.tracks.slice(0, -1)).toEqual(before.tracks);
  store().undo();
  expect(store().composition).toBe(before);
  store().redo();
  expect(store().composition).toBe(after);
});

it.each([NaN, Infinity, 19, 301])('rejects invalid generator tempo %s without side effects', (bpm) => {
  const before = store();
  const stop = vi.spyOn(transport(), 'stop');
  const navigate = vi.fn();
  transferSequence(source, 'Generated', 7, bpm, navigate, 'generator');
  expect(store()).toBe(before);
  expect(stop).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
});


const generation = {
  sourceSequenceId: 'sequence-1', generatedAt: '2026-11-29T12:00:00.000Z',
  parameters: {
    generator: 'golden-ratio', algorithmVersion: 1, reference: 220, count: 1,
    foldOctaves: true, period: 8, logisticRate: 3.9, logisticSeed: 0.37,
    classicalPattern: [0, 3, 7], mathematicalWeight: 0.5, quantize: false,
    scale: 'minor', rhythmEnabled: false, rhythmSteps: 16, pulses: 5, rotation: 0,
    durationBeats: 0.65, velocity: source[0]!.velocity, bpm: 138,
  },
} as const;

it.each(['keep', 'generator'] as const)('records provenance atomically with %s tempo', (tempo) => {
  const before = store().composition;
  transferSequence(source, 'Generated', 7, 138, vi.fn(), tempo, generation);
  const after = store().composition;
  const track = after.tracks.at(-1)!;
  expect(after.provenance).toHaveLength(1);
  expect(after.provenance![0]).toMatchObject({
    targetTrackId: track.id, transferTempo: tempo,
    compositionBpmBefore: before.bpm, compositionBpmAfter: after.bpm,
    parameters: generation.parameters,
    events: [{ sourceNoteId: source[0]!.id, targetNoteId: track.notes[0]!.id,
      frequency: 271.023, startBeat: 0.35, durationBeats: 0.65 }],
  });
  store().undo();
  expect(store().composition).toBe(before);
  store().redo();
  expect(store().composition).toBe(after);
});

it('preserves the original record after note editing and track removal', () => {
  transferSequence(source, 'Generated', 7, 138, vi.fn(), 'keep', generation);
  const track = store().composition.tracks.at(-1)!;
  const record = store().composition.provenance![0];
  store().updateNote(track.id, track.notes[0]!.id, { frequency: 440 });
  expect(store().composition.provenance![0]).toEqual(record);
  expect(record!.events[0]!.frequency).toBe(271.023);
  store().removeTrack(track.id);
  expect(store().composition.provenance![0]).toEqual(record);
});

it('rejects mismatched provenance tempo without side effects', () => {
  const before = store();
  const stop = vi.spyOn(transport(), 'stop');
  const navigate = vi.fn();
  transferSequence(source, 'Generated', 7, 120, navigate, 'keep', generation);
  expect(store()).toBe(before);
  expect(stop).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
});

it('records repeated transfers independently', () => {
  transferSequence(source, 'Generated', 7, 138, vi.fn(), 'keep', generation);
  transferSequence(source, 'Generated', 7, 138, vi.fn(), 'keep', generation);
  const records = store().composition.provenance!;
  expect(records).toHaveLength(2);
  expect(records[0]!.id).not.toBe(records[1]!.id);
  expect(records[0]!.events[0]!.targetNoteId).not.toBe(records[1]!.events[0]!.targetNoteId);
});
