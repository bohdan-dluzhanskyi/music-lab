import type { Composition } from '@/core/types/composition.types';

import {
  PROJECT_FORMAT,
  PROJECT_FORMAT_VERSION,
  type ProjectDocument,
  type ProjectSettings,
} from '@/core/types/project.types';

export function createProjectDocument(
  composition: Composition,
  settings: ProjectSettings,
): ProjectDocument {
  return {
    format: PROJECT_FORMAT,
    version: PROJECT_FORMAT_VERSION,
    composition: structuredClone(composition),
    settings: {
      referenceFrequency: settings.referenceFrequency,
      masterVolume: settings.masterVolume,
    },
  };
}

export function serializeProjectDocument(
  document: ProjectDocument,
): string {
  return JSON.stringify(
    document,
    (_key, value: unknown) => {
      if (
        typeof value === 'number' &&
        !Number.isFinite(value)
      ) {
        throw new RangeError(
          'Project contains a non-finite number',
        );
      }

      return value;
    },
    2,
  );
}