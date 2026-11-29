import { validateScoreValues } from '@/core/composition/scoreEdit';
import type { NoteEvent } from '@/core/types/music.types';
import { compositionEditGate } from '@/stores/compositionEditGate';
import { useCompositionStore, type GenerationTransfer } from '@/stores/composition.store';
import { useSequencerStore } from '@/stores/sequencer.store';

export type TransferTempo = 'keep' | 'generator';

export function transferSequence(
  sequence: readonly NoteEvent[],
  name: string,
  totalBeats: number,
  bpm: number,
  navigate: (path: string) => void,
  tempo: TransferTempo = 'keep',
  generation?: GenerationTransfer,
): void {
  if (compositionEditGate.isLocked()) return;

  if (!sequence.length || !Number.isFinite(totalBeats) || totalBeats < 0) return;
  if (tempo !== 'keep' && tempo !== 'generator') return;
  if (tempo === 'generator' && (!Number.isFinite(bpm) || bpm < 20 || bpm > 300)) return;
  if (sequence.some((note) => validateScoreValues({ ...note, frequency: note.pitch.frequency }))) return;

  if (generation && (generation.parameters.bpm !== bpm ||
      !generation.sourceSequenceId || !generation.generatedAt ||
      new Set(sequence.map((note) => note.id)).size !== sequence.length ||
      sequence.some((note) => !note.id))) return;

  useSequencerStore.getState().stop();
  const { importSequence } = useCompositionStore.getState();
  importSequence(sequence, name, totalBeats, tempo === 'generator' ? bpm : undefined, generation);
  navigate('/composer');
}
