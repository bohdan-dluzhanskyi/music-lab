import type { Composition } from './composition.types';

export const PROJECT_FORMAT = 'music-lab' as const;

export const PROJECT_FORMAT_VERSION = 1 as const;

export const PROJECT_FILE_EXTENSION = '.musiclab' as const;

export const PROJECT_MIME_TYPE = 'application/json' as const;

export interface ProjectSettings {
  referenceFrequency: number;
  masterVolume: number;
}

export interface ProjectDocumentV1 {
  format: typeof PROJECT_FORMAT;
  version: typeof PROJECT_FORMAT_VERSION;
  composition: Composition;
  settings: ProjectSettings;
}

export type ProjectDocument = ProjectDocumentV1;