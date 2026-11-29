import { useRef, useState, useSyncExternalStore, type ChangeEvent } from 'react';
import { FileUp, FileDown } from 'lucide-react';
import { importMusicXml, type MusicXmlImportResult } from '@/core/musicxml/musicXmlImport';
import { exportMusicXml, type MusicXmlExportResult } from '@/core/musicxml/musicXmlExport';
import { getProjectSnapshot } from '@/features/project/projectLifecycle';
import { compositionEditGate } from '@/stores/compositionEditGate';
import { useCompositionStore } from '@/stores/composition.store';
import { applyMusicXmlImport, downloadMusicXml, summarizeMusicXmlExport } from './musicXmlExchangeActions';
import './MusicXmlExchange.scss';
import { MUSIC_XML_MAX_BYTES } from '@/core/musicxml/musicXmlReader';

type Preview =
  | { kind: 'import'; result: MusicXmlImportResult; snapshot: string }
  | { kind: 'export'; result: MusicXmlExportResult; name: string };

export default function MusicXmlExchange() {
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
    notify(reason instanceof Error ? reason.message : 'MusicXML operation failed', true);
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
      if (file.size > MUSIC_XML_MAX_BYTES) throw new RangeError('MusicXML file exceeds 8 MiB');
      const result = importMusicXml(new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer()));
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
      setPreview({ kind: 'export', result: exportMusicXml(composition), name: composition.name });
    } catch (reason) { fail(reason); }
  }

  function confirmImport() {
    if (preview?.kind !== 'import' || pending.current || compositionEditGate.isLocked()) return;
    if (!window.confirm('Replace the current composition, including unsaved edits? Undo history will be cleared. Save will still target the current project file.')) return;
    try {
      const result = applyMusicXmlImport(preview.result, preview.snapshot);
      if (result.status === 'applied') { setPreview(null); notify('MusicXML imported. Save the project to keep the changes.'); }
      else if (result.status === 'invalid') notify(result.issues.map(i => `${i.path}: ${i.message}`).join('\n'), true);
      else notify(result.status === 'locked' ? 'Stop or pause playback first.' : 'Project changed. Import the MusicXML file again.', true);
    } catch (reason) { fail(reason); }
  }

  const summary = preview?.kind === 'export' ? summarizeMusicXmlExport(preview.result.report) : null;
  return (
    <section className="musicxml-exchange" aria-label="MusicXML exchange">
      <div className="musicxml-exchange__actions">
        <button type="button" disabled={locked || busy} onClick={() => input.current?.click()}><FileUp size={16} /> Import MusicXML</button>
        <button type="button" disabled={busy} onClick={prepareExport}><FileDown size={16} /> Export MusicXML</button>
        <input ref={input} type="file" accept=".musicxml,.xml,application/xml,text/xml" hidden onChange={read} />
      </div>
      {preview && <div className="musicxml-exchange__report">
        <h2>{preview.kind === 'import' ? 'MusicXML Import Report' : 'MusicXML Export Report'}</h2>
        {preview.kind === 'import' ? <>
          <p>{preview.result.composition.name} · {preview.result.report.noteCount} notes · MusicXML {preview.result.report.version}</p>
          <p>{preview.result.composition.bpm.toFixed(6)} BPM · {preview.result.composition.timeSignature.join('/')} · {preview.result.composition.tracks.length} tracks</p>
          <p>Import replaces the current composition and clears undo history. The current project file remains linked.</p>
        </> : summary && <>
          <p>{preview.name} · {preview.result.report.divisions} divisions</p>
          <p>Exported: {summary.exported} notes · {preview.result.report.tracks.length} parts</p>
          <p>Maximum absolute pitch error: {summary.pitch.toPrecision(6)} cents</p>
          <p>Maximum onset / duration error: {summary.onset.toPrecision(6)} / {summary.duration.toPrecision(6)} beats</p>
          <p>Length: {preview.result.report.sourceLengthBeats} → {preview.result.report.writtenLengthBeats} beats</p>
          <ul>{preview.result.report.tracks.map(track => <li key={track.trackId}>{track.trackId}: {track.classification} ({track.diagnostics.length} diagnostics)</li>)}</ul>
          <p>Download uses the score snapshot shown in this report.</p>
        </>}
        <ul>{preview.result.report.warnings.map(warning => <li key={warning}>{warning}</li>)}</ul>
        <div className="musicxml-exchange__actions">
          {preview.kind === 'import' ? <button type="button" disabled={locked || busy} onClick={confirmImport}>Replace composition</button> : <button type="button" onClick={() => {
            try { downloadMusicXml(preview.result.xml, preview.name); notify('MusicXML download requested.'); } catch (reason) { fail(reason); }
          }}>Download MusicXML</button>}
          <button type="button" onClick={() => setPreview(null)}>Close</button>
        </div>
      </div>}
      {message && <p role={error ? 'alert' : 'status'}>{message}</p>}
    </section>
  );
}
