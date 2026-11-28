import { expect, it, vi } from 'vitest';
import { resolveSelectionCandidates, buildTablatureSelectionDiagnostics } from '@/engines/notation/selectionTargets';
import { createRepresentationLayoutPublisher } from '@/engines/notation/scoreGeometry';
import { useCompositionStore } from '@/stores/composition.store';
import { useSequencerStore } from '@/stores/sequencer.store';
import { notationSyncNotes, syncLayoutInput } from './fixtures/notationTablatureSync';
import { pianoFixture } from './fixtures/pianoGrandStaff';

it('distinguishes genuinely missing positions from members hidden by fragment fallback', () => {
  const [one, two] = notationSyncNotes();
  const result = buildTablatureSelectionDiagnostics(
    [{ startBeat: 0, playable: false, notes: [{ note: one!, position: null }, { note: two!, position: null }], alternatives: [] }],
    [['upper', 'lower'], ['upper', 'voice']],
  );
  expect(result.map(d => [d.sourceIds, d.unplayableIds])).toEqual([
    [['upper', 'lower'], ['upper', 'lower']],
    [['upper', 'voice'], ['upper']],
  ]);
});

it('revalidates both opening and confirmation against complete current identity and association', () => {
  const publisher = createRepresentationLayoutPublisher();
  const identity = publisher.begin(syncLayoutInput);
  const otherMount = createRepresentationLayoutPublisher().begin(syncLayoutInput);
  const target = { identity, association: 'diagnostic:0', sourceIds: ['upper', 'lower'] };
  const track = { id: identity.trackId, notes: notationSyncNotes() };
  expect(resolveSelectionCandidates(target, target, track)).toEqual(['upper','lower']);
  expect(otherMount.revision).toBe(identity.revision);
  for (const obsolete of [
    otherMount,
    { ...identity, representation: 'tablature' as const },
    { ...identity, preparationRequestId: identity.preparationRequestId + 1 },
    { ...identity, trackId: 'different' },
  ]) {
    expect(resolveSelectionCandidates(target, { ...target, identity: obsolete }, track)).toBeNull();
  }
  expect(resolveSelectionCandidates(target, { ...target, sourceIds: ['upper'] }, track)).toBeNull();
  expect(resolveSelectionCandidates(target, target, { ...track, notes: track.notes.slice(1) })).toBeNull();
  expect(resolveSelectionCandidates(target, target, { ...track, id: 'different' })).toBeNull();
  expect(resolveSelectionCandidates(target, { ...target, identity: publisher.begin(syncLayoutInput) }, track)).toBeNull();
  expect(resolveSelectionCandidates(target, undefined, track)).toBeNull();
});

it('uses existing note selection without changing composition, history, or transport', () => {
  const { composition, selectedTrackId } = pianoFixture().state;
  const original = useCompositionStore.getState();
  useCompositionStore.setState({ composition, selectedTrackId, selectedNoteId: null });
  const store = useCompositionStore.getState();
  const transport = useSequencerStore.getState();
  const seek = vi.spyOn(transport, 'seek');
  try {
    store.selectNote(composition.tracks[0]!.notes[0]!.id);
    expect(useCompositionStore.getState().composition).toBe(composition);
    expect(useCompositionStore.getState().past).toBe(store.past);
    expect(useSequencerStore.getState()).toBe(transport);
    expect(seek).not.toHaveBeenCalled();
    store.selectTrack(composition.tracks[1]!.id);
    expect(useCompositionStore.getState().selectedNoteId).toBeNull();
    store.selectTrack(selectedTrackId!);
    const noteId = composition.tracks[0]!.notes[0]!.id;
    store.selectNote(noteId);
    store.removeNote(composition.tracks[0]!.id, noteId);
    expect(useCompositionStore.getState().selectedNoteId).toBeNull();
  } finally {
    seek.mockRestore();
    useCompositionStore.setState(original);
  }
});
