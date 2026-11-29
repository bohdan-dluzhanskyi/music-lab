import { useState } from 'react';
import { MAX_SCORE_MEASURES } from '@/core/notation/score';
import { getMeasureRange } from '@/core/notation/measures';
import { useSequencerStore } from '@/stores/sequencer.store';

export default function MeasureNavigation({ beatsPerMeasure, length, enabled }: {
  beatsPerMeasure: number;
  length: number;
  enabled: boolean;
}) {
  const count = Math.max(1, Math.ceil(length / beatsPerMeasure));
  const [requested, setRequested] = useState('');
  const position = useSequencerStore(state => state.position);
  const current = Math.max(0, Math.min(count - 1, Math.floor(position / beatsPerMeasure)));
  const overLimit = count > MAX_SCORE_MEASURES;
  const requestedIndex = Number(requested) - 1;
  const canNavigate = Number.isSafeInteger(requestedIndex) && requestedIndex >= 0 && requestedIndex < count;
  const navigate = (index: number) => {
    const range = getMeasureRange(index, beatsPerMeasure, length);
    useSequencerStore.getState().seek(Math.min(range.startBeat, range.playableEndBeat));
  };
  return (
    <>
      {overLimit ? <>
        <label>Measure
          <input aria-label="Go to measure" inputMode="numeric" value={requested}
            disabled={!enabled} onChange={event => setRequested(event.target.value)} />
        </label>
        <button type="button" disabled={!enabled || !canNavigate} onClick={() => navigate(requestedIndex)}>
          Seek to measure
        </button>
      </> : <label>
        Measure
        <select aria-label="Go to measure" value={current} disabled={!enabled}
          onChange={event => navigate(Number(event.target.value))}>
          {Array.from({ length: count }, (_, index) =>
            <option key={index} value={index}>{index + 1}</option>,
          )}
        </select>
      </label>}
      <button type="button" disabled={!enabled} onClick={() => navigate(current)}>Show current measure</button>
    </>
  );
}
