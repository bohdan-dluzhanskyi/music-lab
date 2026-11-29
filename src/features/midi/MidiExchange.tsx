import { useRef, useState, useSyncExternalStore, type ChangeEvent } from 'react';
import { FileUp, FileDown } from 'lucide-react';
import { importMidi, type MidiImportResult } from '@/core/midi/midiImport';
import { exportMidi, type MidiExportResult } from '@/core/midi/midiExport';
import { getProjectSnapshot } from '@/features/project/projectLifecycle';
import { compositionEditGate } from '@/stores/compositionEditGate';
import { useCompositionStore } from '@/stores/composition.store';
import { applyMidiImport, downloadMidi, summarizeMidiExport } from './midiExchangeActions';
import './MidiExchange.scss';

type Preview =
  | { kind: 'import'; result: MidiImportResult; snapshot: string }
  | { kind: 'export'; result: MidiExportResult; name: string };

export default function MidiExchange() {
  const input = useRef<HTMLInputElement>(null);
  const pending = useRef(false);
  const locked = useSyncExternalStore(compositionEditGate.subscribe, compositionEditGate.isLocked);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<Preview | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  function notify(value: string, failed = false) {
    setMessage(value);
    setError(failed);
  }

  function fail(reason: unknown) {
    notify(reason instanceof Error ? reason.message : 'MIDI operation failed', true);
  }

  async function read(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || pending.current || compositionEditGate.isLocked()) return;
    pending.current = true;
    setBusy(true);
    setPreview(null);
    notify('');
    try {
      const snapshot = getProjectSnapshot();
      if (file.size > 8 * 1024 * 1024) throw new RangeError('MIDI file exceeds 8 MiB');
      const result = importMidi(new Uint8Array(await file.arrayBuffer()), file.name.replace(/\.(mid|midi)$/i, ''));
      setPreview({ kind: 'import', result, snapshot });
    } catch (reason) { fail(reason); }
    finally { pending.current = false; setBusy(false); }
  }

  function prepareExport() {
    if (pending.current) return;
    setPreview(null);
    notify('');
    try {
      const composition = useCompositionStore.getState().composition;
      setPreview({ kind: 'export', result: exportMidi(composition), name: composition.name });
    } catch (reason) { fail(reason); }
  }

  function confirmImport() {
    if (preview?.kind !== 'import' || pending.current || compositionEditGate.isLocked()) return;
    if (!window.confirm('Replace the current composition, including unsaved edits? Undo history will be cleared. Save will still target the current project file.')) return;
    try {
      const result = applyMidiImport(preview.result, preview.snapshot);
      if (result.status === 'applied') { setPreview(null); notify('MIDI imported. Save the project to keep the changes.'); }
      else if (result.status === 'invalid') notify(result.issues.map(i => `${i.path}: ${i.message}`).join('\n'), true);
      else notify(result.status === 'locked' ? 'Stop or pause playback first.' : 'Project changed. Import the MIDI file again.', true);
    } catch (reason) { fail(reason); }
  }

  const summary = preview?.kind === 'export' ? summarizeMidiExport(preview.result.report) : null;
  return (
    <section className="midi-exchange" aria-label="MIDI exchange">
      <div className="midi-exchange__actions">
        <button type="button" disabled={locked || busy} onClick={() => input.current?.click()}><FileUp size={16} /> Import MIDI</button>
        <button type="button" disabled={busy} onClick={prepareExport}><FileDown size={16} /> Export MIDI</button>
        <input ref={input} type="file" accept=".mid,.midi,audio/midi" hidden onChange={read} />
      </div>
      {preview && <div className="midi-exchange__report">
        <h2>{preview.kind === 'import' ? 'MIDI Import Report' : 'MIDI Export Report'}</h2>
        {preview.kind === 'import' ? <>
          <p>{preview.result.composition.name} · {preview.result.report.noteCount} notes · {preview.result.report.ppq} PPQ · SMF {preview.result.report.format}</p>
          <p>{preview.result.composition.bpm.toFixed(6)} BPM · {preview.result.composition.timeSignature.join('/')} · {preview.result.composition.tracks.length} tracks</p>
          <p>Import replaces the current composition and clears undo history. The current project file remains linked.</p>
        </> : summary && <>
          <p>{preview.name} · {preview.result.report.ppq} PPQ</p>
          <p>Exported: {summary.exported} · Omitted: {summary.omitted} · Clipped: {summary.clipped}</p>
          <p>Maximum absolute pitch error: {summary.pitch.toPrecision(6)} cents</p>
          <p>Maximum onset / duration error: {summary.onset.toPrecision(6)} / {summary.duration.toPrecision(6)} beats</p>
          <p>Maximum velocity error: {summary.velocity.toPrecision(6)} · Tempo error: {preview.result.report.tempoErrorBpm.toPrecision(6)} BPM</p>
          <p>Download uses the score snapshot shown in this report.</p>
        </>}
        <ul>{preview.result.report.warnings.map(warning => <li key={warning}>{warning}</li>)}</ul>
        <div className="midi-exchange__actions">
          {preview.kind === 'import' ? <button type="button" disabled={locked || busy} onClick={confirmImport}>Replace composition</button> : <button type="button" onClick={() => {
            try { downloadMidi(preview.result.bytes, preview.name); notify('MIDI download requested.'); } catch (reason) { fail(reason); }
          }}>Download MIDI</button>}
          <button type="button" onClick={() => setPreview(null)}>Close</button>
        </div>
      </div>}
      {message && <p role={error ? 'alert' : 'status'}>{message}</p>}
    </section>
  );
}
