import { expect, it } from 'vitest';
import { useCompositionStore } from '@/stores/composition.store';
import { createComposition, getCompositionLength } from '@/core/composition/composition';

it('applies one history entry and preserves exact untouched data and the ID on redo', () => {
  const store = useCompositionStore;
  const before = store.getState();
  const composition = createComposition();
  const trackId = composition.tracks[0]!.id;
  store.setState({ composition, selectedTrackId: trackId, selectedNoteId: null, past: [], future: [] });
  try {
    expect(store.getState().applyScoreEdit({ kind: 'insert', trackId, composition, current: () => true,
      values: {frequency:447, startBeat:0.1375, durationBeats:0.33, velocity:0.63} })).toBe('applied');
    const inserted = store.getState();
    const note = inserted.composition.tracks[0]!.notes[0]!;
    const update = (velocity: number) => store.getState().applyScoreEdit({ kind:'update', trackId,
      composition:inserted.composition, current:()=>true, id:note.id, values:{frequency:447, startBeat:0.1375, durationBeats:0.33, velocity} });
    expect(update(0.63)).toBe('unchanged');
    expect(store.getState()).toBe(inserted);
    expect(update(0.64)).toBe('applied');
    expect(store.getState().past).toHaveLength(2);
    expect(store.getState().composition.tracks[0]!.notes[0]).toEqual({...note, velocity:0.64});
    expect(update(0.65)).toBe('stale');
    store.getState().undo();
    expect(store.getState().composition).toBe(inserted.composition);
    expect(store.getState().selectedNoteId).toBeNull();
    store.getState().redo();
    expect(store.getState().composition.tracks[0]!.notes[0]!.id).toBe(note.id);
    expect(store.getState().selectedNoteId).toBeNull();
  } finally {
    store.setState(before);
  }
});

it('commits several exact changes together and clears Redo only on an effective new edit', () => {
  const store = useCompositionStore;
  const before = store.getState();
  const composition = createComposition();
  const trackId = composition.tracks[0]!.id;
  const current = () => true;
  store.setState({ composition, selectedTrackId:trackId, selectedNoteId:null, past:[], future:[] });
  try {
    const values = {frequency:447, startBeat:0.1375, durationBeats:0.33, velocity:0.63};
    store.getState().applyScoreEdit({kind:'insert', trackId, composition, current, values});
    const inserted = store.getState();
    const id = inserted.selectedNoteId!;
    const first = {kind:'update' as const, id, trackId, composition:inserted.composition, current,
      values:{...values, startBeat:0.13750000000001, durationBeats:32, velocity:0.64}};
    expect(inserted.applyScoreEdit(first)).toBe('applied');
    expect(store.getState().past).toHaveLength(2);
    const updated = store.getState().composition;
    expect(updated.lengthBeats).toBe(composition.lengthBeats);
    expect(getCompositionLength(updated)).toBe(first.values.startBeat + first.values.durationBeats);
    expect(updated.tracks[0]!.notes[0]).toMatchObject({id, startBeat:first.values.startBeat, durationBeats:32, velocity:0.64, pitch:{frequency:447}});
    store.getState().undo();
    expect(store.getState().composition).toBe(inserted.composition);
    expect(store.getState().future).toEqual([updated]);
    store.getState().selectNote(id);
    expect(store.getState().applyScoreEdit({...first, values})).toBe('unchanged');
    expect(store.getState().future).toEqual([updated]);
    expect(store.getState().applyScoreEdit({...first, values:{...values, frequency:447.000001}})).toBe('applied');
    expect(store.getState().future).toHaveLength(0);
  } finally {
    store.setState(before);
  }
});
