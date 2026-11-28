import { getMeasureRange } from '@/core/notation/measures';
import { useSequencerStore } from '@/stores/sequencer.store';

export default function MeasureNavigation({ beatsPerMeasure, length, enabled }: {
  beatsPerMeasure: number;
  length: number;
  enabled: boolean;
}) {
  const count = Math.max(1, Math.ceil(length / beatsPerMeasure));
  const position = useSequencerStore(state => state.position);
  const current = Math.max(0, Math.min(count - 1, Math.floor(position / beatsPerMeasure)));
  const navigate = (index: number) => {
    const range = getMeasureRange(index, beatsPerMeasure, length);
    useSequencerStore.getState().seek(Math.min(range.startBeat, range.playableEndBeat));
  };
  return (
    <>
      <label>
        Measure
        <select aria-label="Go to measure" value={current} disabled={!enabled}
          onChange={event => navigate(Number(event.target.value))}>
          {Array.from({ length: count }, (_, index) =>
            <option key={index} value={index}>{index + 1}</option>,
          )}
        </select>
      </label>
      <button type="button" disabled={!enabled} onClick={() => navigate(current)}>Show current measure</button>
    </>
  );
}
