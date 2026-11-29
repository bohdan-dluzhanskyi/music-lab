import { useState } from 'react';
import { useCompositionStore } from '@/stores/composition.store';
import { compareGeneration } from '@/core/provenance/compareGeneration';
import type { ScoreValues } from '@/core/composition/scoreEdit';
import './GenerationProvenance.scss';

const fields = [
  ['frequency', 'Frequency (Hz)'], ['startBeat', 'Start (beats)'],
  ['durationBeats', 'Duration (beats)'], ['velocity', 'Velocity'],
] as const satisfies readonly (readonly [keyof ScoreValues, string])[];

export default function GenerationProvenance() {
  const composition = useCompositionStore((state) => state.composition);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('');
  const records = composition.provenance ?? [];
  const record = records.find((item) => item.id === selected) ?? records[0];
  const comparison = open && record ? compareGeneration(record, composition) : null;

  return (
    <section className="generation-provenance">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        Generation Provenance ({records.length}) {open ? '−' : '+'}
      </button>
      {open && (!record || !comparison ? <p>No generation records in this composition.</p> : (
        <>
          <label>Generation record
            <select value={record.id} onChange={(event) => setSelected(event.target.value)}>
              {records.map((item, index) => <option key={item.id} value={item.id}>
                {index + 1}. {item.parameters.generator} — {item.generatedAt}
              </option>)}
            </select>
          </label>
          <p>Track: {comparison.trackName ?? 'Deleted track'}</p>
          <p>Original events: {record.events.length} · Unchanged: {comparison.unchanged} · Modified: {comparison.modified} · Deleted: {comparison.deleted} · Added: {comparison.added}</p>
          <p>Generator: {record.parameters.bpm} BPM · Transfer: {record.compositionBpmBefore} → {record.compositionBpmAfter} BPM ({record.transferTempo}) · Current: {composition.bpm} BPM</p>
          <details>
            <summary>Original parameters and identifiers</summary>
            <dl>
              {Object.entries({ version: record.version, recordId: record.id, sourceSequenceId: record.sourceSequenceId,
                generatedAt: record.generatedAt, targetTrackId: record.targetTrackId, totalBeats: record.totalBeats,
                ...record.parameters }).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{JSON.stringify(value)}</dd></div>)}
            </dl>
          </details>
          <details>
            <summary>Original and current events</summary>
            <div className="generation-provenance__table" tabIndex={0} role="region" aria-label="Event comparison">
              <table>
                <thead><tr><th scope="col">Event</th><th scope="col">Status</th><th scope="col">Value</th><th scope="col">Original</th><th scope="col">Current</th></tr></thead>
                {comparison.events.map(({ original, current, status }, index) => <tbody key={original.targetNoteId}>{fields.map(([field, label], row) => (
                  <tr key={`${original.targetNoteId}-${field}`}>
                    {row === 0 && <><th scope="rowgroup" rowSpan={fields.length} title={`Source: ${original.sourceNoteId}\nTarget: ${original.targetNoteId}`}>{index + 1}</th><td rowSpan={fields.length} data-status={status}>{status}</td></>}
                    <td>{label}</td><td>{original[field]}</td><td>{current ? current[field] : '—'}</td>
                  </tr>
                ))}</tbody>)}
              </table>
            </div>
          </details>
          <p>Original generation data is preserved. Event status compares canonical values, not playback or mathematical reproducibility.</p>
        </>
      ))}
    </section>
  );
}
