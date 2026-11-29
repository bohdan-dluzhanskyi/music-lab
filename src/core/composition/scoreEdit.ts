export interface ScoreValues {
  frequency: number;
  startBeat: number;
  durationBeats: number;
  velocity: number;
}

export function scoreNumber(text: string): number | undefined {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text.trim())) return undefined;
  const value = Number(text);
  return Number.isFinite(value) ? value : undefined;
}

export function scoreTiming(value: number, grid?: number): number | undefined {
  if (!Number.isFinite(value) || value < 0) return undefined;
  if (grid === undefined) return value;
  if (!Number.isFinite(grid) || grid <= 0) return undefined;
  const snapped = Math.round(value / grid) * grid;
  return Number.isFinite(snapped) ? snapped : undefined;
}

export function validateNoteValues({ frequency, startBeat, durationBeats, velocity }: ScoreValues): string | undefined {
  if (!Number.isFinite(frequency) || frequency < 20 || frequency > 20000) return 'Frequency must be 20–20,000 Hz.';
  if (!Number.isFinite(startBeat) || startBeat < 0) return 'Onset must be a finite nonnegative beat.';
  if (!Number.isFinite(durationBeats) || durationBeats <= 0) return 'Duration must be finite and greater than zero.';
  if (!Number.isFinite(velocity) || velocity < 0 || velocity > 1) return 'Velocity must be between 0 and 1.';

}

export function validateScoreValues(values: ScoreValues): string | undefined {
  return validateNoteValues(values) ??
    (!Number.isFinite(values.startBeat + values.durationBeats) ? 'The event end must be finite.' : undefined);
}
