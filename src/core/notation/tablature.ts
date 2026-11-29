import type { NoteEvent } from '@/core/types/music.types';

import type { FretPosition, InstrumentTuning, TablatureNote } from '@/core/types/notation.types';

import type { PreparedScore } from './score';

import { findChordFingerings, type ChordFingering } from './chordFingering';

export interface TablatureGroup {
  startBeat: number;
  notes: TablatureNote[];
  alternatives: ChordFingering[];
  playable: boolean;
}

export function prepareTablature(
  notes: readonly NoteEvent[],
  tuning: InstrumentTuning,
  maxStretch = 4,
  requested?: {noteId: string; position: Pick<FretPosition, 'string' | 'fret'>},
): TablatureGroup[] {
  const groups = new Map<number, NoteEvent[]>();

  for (const note of notes) {
    const existing = groups.get(note.startBeat) ?? [];

    existing.push(note);

    groups.set(note.startBeat, existing);
  }

  const active: TablatureNote[] = [];

  let previousFret = 0;

  return [...groups.entries()]
    .sort(([a], [b]) => a - b)
    .map(([startBeat, groupNotes]) => {
      for (let index = active.length - 1; index >= 0; index--) {
        const item = active[index]!;

        const endBeat = item.note.startBeat + item.note.durationBeats;

        if (endBeat <= startBeat + 1e-8) {
          active.splice(index, 1);
        }
      }

      const occupiedStrings = active.flatMap((item) =>
        item.position ? [item.position.string] : [],
      );

      const heldFrets = active.flatMap((item) => (item.position ? [item.position.fret] : []));

      const alternatives = findChordFingerings(groupNotes, tuning, {
        previousFret,
        maxStretch,
        maxResults: 10,
        occupiedStrings,
        heldFrets,
        required: groupNotes.some(note => note.id === requested?.noteId) ? requested : undefined,
      });

      const best = alternatives[0];

      const tablatureNotes =
        best?.notes ??
        groupNotes.map((note) => ({
          note,
          position: null,
        }));

      if (best) {
        previousFret = best.handPosition;

        active.push(...best.notes);
      }

      return {
        startBeat,
        notes: tablatureNotes,
        alternatives,
        playable: Boolean(best),
      };
    });
}

export function prepareTablatureScore(
  score: PreparedScore,
  notes: readonly NoteEvent[],
  tuning: InstrumentTuning,
  maxStretch = 4,
) {
  const groups = prepareTablature(notes, tuning, maxStretch);
  const fingerings = groups.flatMap((group) => group.notes);
  const byId = new Map(fingerings.map((item) => [item.note.id, item]));
  return {
    groups,
    unplayableCount: fingerings.filter((item) => !item.position).length,
    diagnostics: score.diagnostics,
    measures: score.measures.map((measure) => ({
      index: measure.index,
      voices: measure.voices.map((voice) => ({
        id: voice.id,
        segments: voice.segments.map((event) => ({
          event,
          positions: event.sourceNoteIds.flatMap((id) => {
            const item = byId.get(id);
            return item?.position ? [{ note: item.note, position: item.position }] : [];
          }),
        })),
      })),
    })),
  };
}

export function scoreFretMidi(tuning: InstrumentTuning, string: number, fret: number): number | undefined {
  if (!Number.isInteger(string) || string < 1 || string > tuning.strings.length ||
    !Number.isInteger(fret) || fret < 0 || fret > tuning.maxFret) return undefined;
  return tuning.strings[tuning.strings.length - string]! + fret;
}

export function canAssignScoreFret(
  notes: readonly NoteEvent[], note: NoteEvent, tuning: InstrumentTuning, position: Pick<FretPosition, 'string' | 'fret'>, maxStretch: number,
): boolean {
  if (scoreFretMidi(tuning, position.string, position.fret) === undefined) return false;
  const context = [...notes.filter(other => other.id !== note.id && other.startBeat <= note.startBeat), note];
  return prepareTablature(context, tuning, maxStretch, { noteId: note.id, position }).at(-1)?.playable ?? false;
}
