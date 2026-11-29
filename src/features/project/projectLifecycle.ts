
import { createComposition } from '@/core/composition/composition';

import {
  createProjectDocument,
  parseProjectDocument,
  serializeProjectDocument,
} from '@/core/project/projectDocument';

import {
  validateProjectDocument,
  type ProjectValidationIssue,
} from '@/core/project/projectValidation';

import type {
  ProjectDocument,
} from '@/core/types/project.types';

import { useCompositionStore } from '@/stores/composition.store';
import { useProjectStore } from '@/stores/project.store';
import { useSequencerStore } from '@/stores/sequencer.store';
import { compositionEditGate } from '@/stores/compositionEditGate';

export type ProjectLifecycleResult =
  | { status: 'applied' }
  | { status: 'locked' }
  | { status: 'stale' }
  | {
      status: 'invalid';
      issues: ProjectValidationIssue[];
    };

export function captureCurrentProject(): ProjectDocument {
  const { composition } = useCompositionStore.getState();

  const {
    referenceFrequency,
    volume,
  } = useProjectStore.getState();

  return createProjectDocument(composition, {
    referenceFrequency,
    masterVolume: volume,
  });
}

export function getProjectSnapshot(): string {
  return serializeProjectDocument(
    captureCurrentProject(),
  );
}

export function hasProjectChanges(
  baseline: string,
): boolean {
  return getProjectSnapshot() !== baseline;
}

export function replaceCurrentProject(
  document: ProjectDocument,
  expectedSnapshot: string,
): ProjectLifecycleResult {
  if (compositionEditGate.isLocked()) {
    return { status: 'locked' };
  }

  const validation = validateProjectDocument(document);

  if (!validation.valid) {
    return {
      status: 'invalid',
      issues: validation.issues,
    };
  }

  if (hasProjectChanges(expectedSnapshot)) {
    return { status: 'stale' };
  }

  const next = structuredClone(document);

  useSequencerStore.getState().stop();

  useSequencerStore.setState({
    loop: false,
    omitted: 0,
  });

  const settings = useProjectStore.getState();

  settings.setReferenceFrequency(
    next.settings.referenceFrequency,
  );

  settings.setVolume(
    next.settings.masterVolume,
  );

  useCompositionStore.setState({
    composition: next.composition,
    selectedTrackId:
      next.composition.tracks[0]?.id ?? null,
    selectedNoteId: null,
    past: [],
    future: [],
  });

  return { status: 'applied' };
}

export function createNewProject(
  expectedSnapshot: string,
): ProjectLifecycleResult {
  const document = createProjectDocument(
    createComposition(),
    {
      referenceFrequency: 440,
      masterVolume: 0.75,
    },
  );

  return replaceCurrentProject(
    document,
    expectedSnapshot,
  );
}

export function openProjectFromText(
  text: string,
  expectedSnapshot: string,
): ProjectLifecycleResult {
  const parsed = parseProjectDocument(text);

  if (!parsed.valid) {
    return {
      status: 'invalid',
      issues: parsed.issues,
    };
  }

  return replaceCurrentProject(
    parsed.document,
    expectedSnapshot,
  );
}
