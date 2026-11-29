import { expect, it } from 'vitest';
import { createComposition } from '@/core/composition/composition';
import { useCompositionStore } from '@/stores/composition.store';
import { scoreEditingFixture } from './fixtures/interactiveScoreEditing';

it('deletes only the selected event and restores canonical states and Q4', () => {
  const store = useCompositionStore;
  const original = store.getState();
  const base = createComposition();
  const fixture = scoreEditingFixture();
  const track = { ...base.tracks[0]!, id: fixture.trackId, notes: fixture.notes };
  const composition = { ...base, tracks:[base.tracks[0]!, track] };
  store.setState({ composition, selectedTrackId:track.id, selectedNoteId:'unison-a', past:[], future:[] });
  try {
    const before = store.getState();
    before.undo();
    before.redo();
    expect(store.getState()).toBe(before);
    const command = { kind:'delete' as const, composition, trackId:track.id, id:'unison-a', current:()=>true };
    expect(before.applyScoreEdit(command)).toBe('applied');
    const after = store.getState().composition;
    expect(after.tracks[1]?.notes).toEqual(fixture.notes.filter(note=>note.id!=='unison-a'));
    store.getState().undo();
    expect(store.getState().composition).toBe(composition);
    expect(store.getState().selectedTrackId).toBe(base.tracks[0]!.id);
    expect(store.getState().selectedNoteId).toBeNull();
    store.getState().redo();
    expect(store.getState().composition).toBe(after);
    expect(store.getState().selectedTrackId).toBe(base.tracks[0]!.id);
    expect(store.getState().selectedNoteId).toBeNull();
  } finally {
    store.setState(original);
  }
});
