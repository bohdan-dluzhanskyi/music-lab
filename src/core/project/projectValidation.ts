import { validateProvenance } from '@/core/provenance/validateProvenance';
import { frequencyToPitch } from '@/core/music/notes';
import { MAX_HARMONICS } from '@/engines/audio/constants';

import {
  PROJECT_FORMAT,
  PROJECT_FORMAT_VERSION,
} from '@/core/types/project.types';

import {
  validateScoreValues,
} from '@/core/composition/scoreEdit';

export interface ProjectValidationIssue {
  path: string;
  message: string;
}

export type ProjectValidationResult =
  | { valid: true }
  | {
      valid: false;
      issues: ProjectValidationIssue[];
    };

type ValidationIssues = ProjectValidationIssue[];

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isFiniteNumber(
  value: unknown,
): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value)
  );
}

function isPositiveInteger(
  value: unknown,
): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value > 0
  );
}

function isUnitNumber(
  value: unknown,
): value is number {
  return (
    isFiniteNumber(value) &&
    value >= 0 &&
    value <= 1
  );
}

function addIssue(
  issues: ValidationIssues,
  path: string,
  message: string,
): void {
  issues.push({ path, message });
}

function createResult(
  issues: ValidationIssues,
): ProjectValidationResult {
  return issues.length === 0
    ? { valid: true }
    : { valid: false, issues };
}

function validateString(
  value: unknown,
  path: string,
  issues: ValidationIssues,
): void {
  if (typeof value !== 'string') {
    addIssue(issues, path, 'Must be a string');
  }
}

function validateIdentifier(
  value: unknown,
  path: string,
  identifiers: Set<string>,
  issues: ValidationIssues,
): void {
  if (
    typeof value !== 'string' ||
    value.trim().length === 0
  ) {
    addIssue(
      issues,
      path,
      'Identifier must be a non-empty string',
    );

    return;
  }

  if (identifiers.has(value)) {
    addIssue(
      issues,
      path,
      'Duplicate identifier',
    );

    return;
  }

  identifiers.add(value);
}

function validateTimeSignature(
  value: unknown,
  path: string,
  issues: ValidationIssues,
): void {
  if (
    !Array.isArray(value) ||
    value.length !== 2 ||
    !isPositiveInteger(value[0]) ||
    !isPositiveInteger(value[1]) ||
    ![1, 2, 4, 8, 16, 32, 64].includes(value[1])
  ) {
    addIssue(
      issues,
      path,
      'Invalid or unsupported time signature',
    );
  }
}

function validatePitch(value: Record<string, unknown>, path: string, issues: ValidationIssues): void {
  if (!isFiniteNumber(value.frequency) || value.frequency < 20 || value.frequency > 20000) return;
  const expected = frequencyToPitch(value.frequency);
  for (const key of ['midi', 'cents'] as const) {
    const actual = value[key];
    const tolerance = key === 'midi' ? 1e-8 : 1e-6;
    if (!isFiniteNumber(actual) || Math.abs(actual - expected[key]) > tolerance) {
      addIssue(issues, `${path}.${key}`, 'Pitch does not match frequency');
    }
  }
  for (const key of ['note', 'octave'] as const) {
    if (value[key] !== expected[key]) addIssue(issues, `${path}.${key}`, 'Pitch does not match frequency');
  }
}

function validateSynth(value: unknown, path: string, issues: ValidationIssues): void {
  if (!isRecord(value)) {
    addIssue(issues, path, 'Synth settings must be an object');
    return;
  }
  if (!['sine', 'triangle', 'square', 'sawtooth'].some(w => w === value.waveform)) {
    addIssue(issues, `${path}.waveform`, 'Unsupported waveform');
  }
  if (value.mode !== 'oscillator' && value.mode !== 'additive') {
    addIssue(issues, `${path}.mode`, 'Unsupported synthesis mode');
  }
  if (!isPositiveInteger(value.harmonicCount) || value.harmonicCount > MAX_HARMONICS) {
    addIssue(issues, `${path}.harmonicCount`, 'Invalid harmonic count');
  }
  if (!isRecord(value.envelope)) {
    addIssue(issues, `${path}.envelope`, 'Envelope must be an object');
    return;
  }
  for (const key of ['attack', 'decay', 'release'] as const) {
    const time = value.envelope[key];
    if (!isFiniteNumber(time) || time < 0) addIssue(issues, `${path}.envelope.${key}`, 'Time must be finite and nonnegative');
  }
  if (!isUnitNumber(value.envelope.sustain)) addIssue(issues, `${path}.envelope.sustain`, 'Sustain must be between 0 and 1');
}

function validateNote(
  value: unknown,
  path: string,
  trackId: unknown,
  noteIds: Set<string>,
  issues: ValidationIssues,
): void {
  if (!isRecord(value)) {
    addIssue(
      issues,
      path,
      'Note must be an object',
    );

    return;
  }

  validateIdentifier(
    value.id,
    `${path}.id`,
    noteIds,
    issues,
  );

  if (
    typeof value.trackId !== 'string' ||
    value.trackId !== trackId
  ) {
    addIssue(
      issues,
      `${path}.trackId`,
      'Note must belong to its containing track',
    );
  }

  if (isRecord(value.pitch)) validatePitch(value.pitch, `${path}.pitch`, issues);

  const frequency = isRecord(value.pitch)
    ? value.pitch.frequency
    : undefined;

  if (!isRecord(value.pitch)) {
    addIssue(
      issues,
      `${path}.pitch`,
      'Pitch must be an object',
    );
  }

  if (
    !isFiniteNumber(frequency) ||
    frequency < 20 ||
    frequency > 20000
  ) {
    addIssue(
      issues,
      `${path}.pitch.frequency`,
      'Frequency must be between 20 and 20000 Hz',
    );
  }

  if (
    !isFiniteNumber(value.startBeat) ||
    value.startBeat < 0
  ) {
    addIssue(
      issues,
      `${path}.startBeat`,
      'Onset must be a finite nonnegative beat',
    );
  }

  if (
    !isFiniteNumber(value.durationBeats) ||
    value.durationBeats <= 0
  ) {
    addIssue(
      issues,
      `${path}.durationBeats`,
      'Duration must be finite and greater than zero',
    );
  }

  if (!isUnitNumber(value.velocity)) {
    addIssue(
      issues,
      `${path}.velocity`,
      'Velocity must be between 0 and 1',
    );
  }

  if (
    isFiniteNumber(frequency) &&
    frequency >= 20 &&
    frequency <= 20000 &&
    isFiniteNumber(value.startBeat) &&
    value.startBeat >= 0 &&
    isFiniteNumber(value.durationBeats) &&
    value.durationBeats > 0 &&
    isUnitNumber(value.velocity)
  ) {
    const error = validateScoreValues({
      frequency,
      startBeat: value.startBeat,
      durationBeats: value.durationBeats,
      velocity: value.velocity,
    });

    if (error) {
      addIssue(issues, path, error);
    }
  }
}

function validateTrack(
  value: unknown,
  path: string,
  trackIds: Set<string>,
  noteIds: Set<string>,
  issues: ValidationIssues,
): void {
  if (!isRecord(value)) {
    addIssue(
      issues,
      path,
      'Track must be an object',
    );

    return;
  }

  validateIdentifier(
    value.id,
    `${path}.id`,
    trackIds,
    issues,
  );

  validateString(
    value.name,
    `${path}.name`,
    issues,
  );

  validateString(
    value.color,
    `${path}.color`,
    issues,
  );

  validateString(
    value.instrumentId,
    `${path}.instrumentId`,
    issues,
  );

  if (!isUnitNumber(value.volume)) {
    addIssue(
      issues,
      `${path}.volume`,
      'Track volume must be between 0 and 1',
    );
  }

  if (typeof value.muted !== 'boolean') {
    addIssue(
      issues,
      `${path}.muted`,
      'Muted must be a boolean',
    );
  }

  if (typeof value.solo !== 'boolean') {
    addIssue(
      issues,
      `${path}.solo`,
      'Solo must be a boolean',
    );
  }

  validateSynth(value.synth, `${path}.synth`, issues);

  if (!Array.isArray(value.notes)) {
    addIssue(
      issues,
      `${path}.notes`,
      'Notes must be an array',
    );

    return;
  }

  value.notes.forEach((note, index) => {
    validateNote(
      note,
      `${path}.notes[${index}]`,
      value.id,
      noteIds,
      issues,
    );
  });
}

export function validateProjectEnvelope(
  value: unknown,
): ProjectValidationResult {
  const issues: ValidationIssues = [];

  if (!isRecord(value)) {
    return {
      valid: false,
      issues: [
        {
          path: '$',
          message: 'Project must be an object',
        },
      ],
    };
  }

  if (value.format !== PROJECT_FORMAT) {
    addIssue(
      issues,
      'format',
      'Invalid Music Lab project format',
    );
  }

  if (value.version !== PROJECT_FORMAT_VERSION) {
    addIssue(
      issues,
      'version',
      'Unsupported project format version',
    );
  }

  if (!isRecord(value.composition)) {
    addIssue(
      issues,
      'composition',
      'Composition must be an object',
    );
  }

  if (!isRecord(value.settings)) {
    addIssue(
      issues,
      'settings',
      'Settings must be an object',
    );
  }

  return createResult(issues);
}

export function validateProjectComposition(
  value: unknown,
): ProjectValidationResult {
  const issues: ValidationIssues = [];
  const path = 'composition';

  if (!isRecord(value)) {
    addIssue(
      issues,
      path,
      'Composition must be an object',
    );

    return createResult(issues);
  }

  validateIdentifier(
    value.id,
    `${path}.id`,
    new Set<string>(),
    issues,
  );

  validateString(
    value.name,
    `${path}.name`,
    issues,
  );

  if (value.version !== 1) {
    addIssue(
      issues,
      `${path}.version`,
      'Unsupported composition version',
    );
  }

  if (
    !isFiniteNumber(value.bpm) ||
    value.bpm < 20 ||
    value.bpm > 300
  ) {
    addIssue(
      issues,
      `${path}.bpm`,
      'BPM must be between 20 and 300',
    );
  }

  validateTimeSignature(
    value.timeSignature,
    `${path}.timeSignature`,
    issues,
  );

  if (
    !isFiniteNumber(value.lengthBeats) ||
    value.lengthBeats < 0
  ) {
    addIssue(
      issues,
      `${path}.lengthBeats`,
      'Composition length must be finite and nonnegative',
    );
  }

  if (!Array.isArray(value.tracks)) {
    addIssue(
      issues,
      `${path}.tracks`,
      'Tracks must be an array',
    );

    return createResult(issues);
  }

  if (value.provenance !== undefined) {
    for (const issue of validateProvenance(value.provenance)) issues.push(issue);
  }

  const trackIds = new Set<string>();
  const noteIds = new Set<string>();

  value.tracks.forEach((track, index) => {
    validateTrack(
      track,
      `${path}.tracks[${index}]`,
      trackIds,
      noteIds,
      issues,
    );
  });

  return createResult(issues);
}

export function validateProjectDocument(value: unknown): ProjectValidationResult {
  const envelope = validateProjectEnvelope(value);
  if (!envelope.valid) return envelope;
  if (!isRecord(value) || !isRecord(value.settings)) {
    return { valid: false, issues: [{ path: '$', message: 'Invalid document' }] };
  }
  const composition = validateProjectComposition(value.composition);
  const issues: ValidationIssues = composition.valid ? [] : [...composition.issues];
  if (!isFiniteNumber(value.settings.referenceFrequency) || value.settings.referenceFrequency <= 0) {
    addIssue(issues, 'settings.referenceFrequency', 'Reference frequency must be finite and positive');
  }
  if (!isUnitNumber(value.settings.masterVolume)) {
    addIssue(issues, 'settings.masterVolume', 'Master volume must be between 0 and 1');
  }
  return createResult(issues);
}
