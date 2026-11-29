import type { NoteEvent } from '@/core/types/music.types';
import type { GenerationRecord, GenerationParametersV1 } from '@/core/types/provenance.types';
import { validateScoreValues } from '@/core/composition/scoreEdit';

export interface GenerationRecordInput extends Omit<GenerationRecord, 'version' | 'events'> {
  readonly sourceNotes: readonly NoteEvent[];
  readonly targetNotes: readonly NoteEvent[];
}

export function createGenerationRecord(input: GenerationRecordInput): GenerationRecord {
  const { sourceNotes, targetNotes, parameters, ...metadata } = input;
  if (!sourceNotes.length || sourceNotes.length !== targetNotes.length) {
    throw new RangeError('Generation event mapping must be complete');
  }
  if (!Number.isFinite(metadata.totalBeats) || metadata.totalBeats < 0) {
    throw new RangeError('Invalid sequence length');
  }
  const sourceIds = new Set<string>();
  const targetIds = new Set<string>();
  const events = sourceNotes.map((source, index) => {
    const target = targetNotes[index]!;
    const values = {
      frequency: source.pitch.frequency,
      startBeat: source.startBeat,
      durationBeats: source.durationBeats,
      velocity: source.velocity,
    };
    if (validateScoreValues(values) || !source.id || !target.id ||
        sourceIds.has(source.id) || targetIds.has(target.id) ||
        target.trackId !== metadata.targetTrackId ||
        target.pitch.frequency !== values.frequency || target.startBeat !== values.startBeat ||
        target.durationBeats !== values.durationBeats || target.velocity !== values.velocity) {
      throw new RangeError('Invalid generation event mapping');
    }
    sourceIds.add(source.id);
    targetIds.add(target.id);
    return { ...values, sourceNoteId: source.id, targetNoteId: target.id };
  });
  const snapshot: GenerationParametersV1 = structuredClone(parameters);
  return { ...metadata, version: 1, parameters: snapshot, events };
}
