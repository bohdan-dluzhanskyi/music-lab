import PianoRoll from '@/features/piano-roll/PianoRoll';
import NoteInspector from '@/features/piano-roll/NoteInspector';

import { useCompositionStore } from '@/stores/composition.store';
import { isCompositionPlaybackActive, useSequencerStore } from '@/stores/sequencer.store';

import '../ComposerPage/ComposerPage.scss';

export default function PianoRollPage() {
  const canUndo = useCompositionStore(state => state.past.length > 0);
  const canRedo = useCompositionStore(state => state.future.length > 0);
  const locked = useSequencerStore(isCompositionPlaybackActive);
  return (
    <section className="composer-page">
      <header className="composer-page__header">
        <h1>Piano Roll</h1>
        <button type="button" disabled={locked || !canUndo} onClick={() => useCompositionStore.getState().undo()}>Undo</button>
        <button type="button" disabled={locked || !canRedo} onClick={() => useCompositionStore.getState().redo()}>Redo</button>
      </header>

      <div className="composer-page__editor">
        <PianoRoll />
        <NoteInspector />
      </div>
    </section>
  );
}
