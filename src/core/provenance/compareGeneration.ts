import type { Composition } from '@/core/types/composition.types';
import type { GenerationRecord, GeneratedEventSnapshot } from '@/core/types/provenance.types';
import type { ScoreValues } from '@/core/composition/scoreEdit';

export function compareGeneration(record: GenerationRecord, composition: Composition) {
  const track = composition.tracks.find((item) => item.id === record.targetTrackId);
  const notes = new Map(track?.notes.map((note) => [note.id, note] as const));
  const events = record.events.map((original): {
    original: GeneratedEventSnapshot;
    current: ScoreValues | null;
    status: 'Unchanged' | 'Modified' | 'Deleted';
  } => {
    const note = notes.get(original.targetNoteId);
    if (!note) return { original, current: null, status: 'Deleted' };
    const current = { frequency: note.pitch.frequency, startBeat: note.startBeat,
      durationBeats: note.durationBeats, velocity: note.velocity };
    const unchanged = current.frequency === original.frequency && current.startBeat === original.startBeat &&
      current.durationBeats === original.durationBeats && current.velocity === original.velocity;
    return { original, current, status: unchanged ? 'Unchanged' : 'Modified' };
  });
  const originalIds = new Set(record.events.map((event) => event.targetNoteId));
  return {
    trackName: track?.name ?? null,
    events,
    unchanged: events.filter((event) => event.status === 'Unchanged').length,
    modified: events.filter((event) => event.status === 'Modified').length,
    deleted: events.filter((event) => event.status === 'Deleted').length,
    added: track?.notes.filter((note) => !originalIds.has(note.id)).length ?? 0,
  };
}
