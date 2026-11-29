import type { MusicXmlImportResult } from '@/core/musicxml/musicXmlImport';
import type { MusicXmlExportResult } from '@/core/musicxml/musicXmlExport';
import { captureCurrentProject, replaceCurrentProject } from '@/features/project/projectLifecycle';

export function applyMusicXmlImport(result: MusicXmlImportResult, expectedSnapshot: string) {
  const document = captureCurrentProject();
  document.composition = { ...result.composition, id: document.composition.id };
  return replaceCurrentProject(document, expectedSnapshot);
}

export function summarizeMusicXmlExport(report: MusicXmlExportResult['report']) {
  let pitch = 0, onset = 0, duration = 0;
  for (const note of report.notes) {
    pitch = Math.max(pitch, Math.abs(note.errorCents));
    onset = Math.max(onset, Math.abs(note.onsetErrorBeats));
    duration = Math.max(duration, Math.abs(note.durationErrorBeats));
  }
  return { exported: report.notes.length, pitch, onset, duration };
}

export function musicXmlFileName(name: string): string {
  const base = name.trim().replace(/[<>:"/\\|?*]/g, '_').replace(/\.(musicxml|xml)$/i, '').replace(/[. ]+$/, '');
  return `${base || 'Composition'}.musicxml`;
}

export function downloadMusicXml(xml: string, name: string): void {
  const url = URL.createObjectURL(new Blob([xml], { type: 'application/vnd.recordare.musicxml+xml' }));
  const link = document.createElement('a');
  try {
    link.href = url;
    link.download = musicXmlFileName(name);
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
