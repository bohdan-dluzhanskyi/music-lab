import {
  PROJECT_FILE_EXTENSION,
  PROJECT_MIME_TYPE,
} from '@/core/types/project.types';

import {
  parseProjectDocument,
} from '@/core/project/projectDocument';

export function createProjectFileName(name: string): string {
  const normalized = name
    .trim()
    .replace(/[<>:"/\\|?*]/g, '_')
    .replace(/[. ]+$/, '');

  const base = normalized
    .replace(/\.musiclab$/i, '')
    .trim();

  return `${base || 'Untitled Composition'}${PROJECT_FILE_EXTENSION}`;
}

export function downloadProjectFile(
  snapshot: string,
  name: string,
): void {
  const parsed = parseProjectDocument(snapshot);

  if (!parsed.valid) {
    throw new Error(
      parsed.issues
        .map((issue) => `${issue.path}: ${issue.message}`)
        .join('\n'),
    );
  }

  const blob = new Blob([snapshot], {
    type: PROJECT_MIME_TYPE,
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = createProjectFileName(name);

  try {
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }
}

export interface ProjectFileHandle {
  readonly name: string;
  getFile(): Promise<File>;
  createWritable(): Promise<{
    write(data: string): Promise<void>;
    close(): Promise<void>;
    abort(): Promise<void>;
  }>;
}

interface ProjectPickers {
  showOpenFilePicker?: (options: object) => Promise<ProjectFileHandle[]>;
  showSaveFilePicker?: (options: object) => Promise<ProjectFileHandle>;
}

const fileTypes = [{ description: 'Music Lab project', accept: { [PROJECT_MIME_TYPE]: [PROJECT_FILE_EXTENSION] } }];

export function projectPickers(): ProjectPickers {
  return window as unknown as ProjectPickers;
}

export async function pickProjectFile(): Promise<ProjectFileHandle | undefined> {
  const [handle] = await projectPickers().showOpenFilePicker!({ types: fileTypes, multiple: false });
  return handle;
}

export async function pickProjectDestination(name: string): Promise<ProjectFileHandle> {
  return projectPickers().showSaveFilePicker!({ types: fileTypes, suggestedName: createProjectFileName(name) });
}

export function isFileCancellation(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}

export async function writeProjectFile(handle: ProjectFileHandle, snapshot: string): Promise<void> {
  const parsed = parseProjectDocument(snapshot);
  if (!parsed.valid) throw new Error('Invalid project document');
  const stream = await handle.createWritable();
  try {
    await stream.write(snapshot);
    await stream.close();
  } catch (error) {
    try { await stream.abort(); } catch { /* Preserve original write error. */ }
    throw error;
  }
}
