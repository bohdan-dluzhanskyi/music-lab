import type { MidiImportResult } from '@/core/midi/midiImport';
import type { MidiExportResult } from '@/core/midi/midiExport';
import { captureCurrentProject, replaceCurrentProject } from '@/features/project/projectLifecycle';

export function applyMidiImport(result: MidiImportResult, expectedSnapshot: string) {
  const document = captureCurrentProject();
  document.composition = { ...result.composition, id: document.composition.id };
  return replaceCurrentProject(document, expectedSnapshot);
}

export function summarizeMidiExport(report: MidiExportResult['report']) {
  let exported = 0, clipped = 0, pitch = 0, onset = 0, duration = 0, velocity = 0;
  for (const note of report.notes) {
    if (note.omitted) continue;
    exported++;
    if (note.pitch.clipped) clipped++;
    pitch = Math.max(pitch, Math.abs(note.pitch.errorCents));
    onset = Math.max(onset, Math.abs(note.onsetErrorBeats ?? 0));
    duration = Math.max(duration, Math.abs(note.durationErrorBeats ?? 0));
    velocity = Math.max(velocity, Math.abs(note.velocityError));
  }
  return { exported, omitted: report.notes.length - exported, clipped, pitch, onset, duration, velocity };
}

export function midiFileName(name: string): string {
  const base = name.trim().replace(/[<>:"/\\|?*]/g, '_').replace(/\.(mid|midi)$/i, '').replace(/[. ]+$/, '');
  return `${base || 'Composition'}.mid`;
}

export function downloadMidi(bytes: Uint8Array, name: string): void {
  const url = URL.createObjectURL(new Blob([Uint8Array.from(bytes)], { type: 'audio/midi' }));
  const link = document.createElement('a');
  try {
    link.href = url;
    link.download = midiFileName(name);
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
