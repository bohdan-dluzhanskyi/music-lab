import type { GeneratorType } from '../composition/generators';
import type { QuantizationScale } from '../composition/quantization';
import type { ScoreValues } from '../composition/scoreEdit';

export interface GenerationParametersV1 {
  readonly generator: GeneratorType;
  readonly algorithmVersion: 1;
  readonly reference: number;
  readonly count: number;
  readonly foldOctaves: boolean;
  readonly period: number;
  readonly logisticRate: number;
  readonly logisticSeed: number;
  readonly classicalPattern: readonly number[];
  readonly mathematicalWeight: number;
  readonly quantize: boolean;
  readonly scale: QuantizationScale;
  readonly rhythmEnabled: boolean;
  readonly rhythmSteps: number;
  readonly pulses: number;
  readonly rotation: number;
  readonly durationBeats: number;
  readonly velocity: number;
  readonly bpm: number;
}

export interface GeneratedEventSnapshot extends Readonly<ScoreValues> {
  readonly sourceNoteId: string;
  readonly targetNoteId: string;
}

export interface GenerationRecordV1 {
  readonly version: 1;
  readonly id: string;
  readonly sourceSequenceId: string;
  readonly generatedAt: string;
  readonly parameters: GenerationParametersV1;
  readonly totalBeats: number;
  readonly targetTrackId: string;
  readonly transferTempo: 'keep' | 'generator';
  readonly compositionBpmBefore: number;
  readonly compositionBpmAfter: number;
  readonly events: readonly GeneratedEventSnapshot[];
}

export type GenerationRecord = GenerationRecordV1;
