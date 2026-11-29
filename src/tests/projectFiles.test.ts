import { describe, expect, it, vi } from 'vitest';

import {
  createProjectFileName,
  downloadProjectFile,
  writeProjectFile,
  isFileCancellation,
} from '@/features/project/projectFiles';

describe('Project file names', () => {
  it('adds the project extension', () => {
    expect(
      createProjectFileName('Experiment 001'),
    ).toBe('Experiment 001.musiclab');
  });

  it('does not duplicate the extension', () => {
    expect(
      createProjectFileName('Experiment.musiclab'),
    ).toBe('Experiment.musiclab');
  });

  it('normalizes extension casing', () => {
    expect(
      createProjectFileName('Experiment.MUSICLAB'),
    ).toBe('Experiment.musiclab');
  });

  it('preserves Ukrainian names', () => {
    expect(
      createProjectFileName('Музичний експеримент'),
    ).toBe('Музичний експеримент.musiclab');
  });

  it('replaces invalid file name characters', () => {
    expect(
      createProjectFileName('Test: A/B'),
    ).toBe('Test_ A_B.musiclab');
  });

  it('trims surrounding whitespace', () => {
    expect(
      createProjectFileName('  Experiment  '),
    ).toBe('Experiment.musiclab');
  });

  it('uses a default for an empty name', () => {
    expect(
      createProjectFileName(''),
    ).toBe('Untitled Composition.musiclab');
  });

  it('uses a default for an extension-only name', () => {
    expect(
      createProjectFileName('.musiclab'),
    ).toBe('Untitled Composition.musiclab');
  });

  it('rejects invalid JSON before downloading', () => {
    expect(() =>
      downloadProjectFile('{invalid', 'Test'),
    ).toThrow();
  });

  it('rejects an invalid document before downloading', () => {
    expect(() =>
      downloadProjectFile('{}', 'Test'),
    ).toThrow();
  });
});

import { createComposition } from '@/core/composition/composition';
import { createProjectDocument, serializeProjectDocument } from '@/core/project/projectDocument';

function snapshot() {
  return serializeProjectDocument(createProjectDocument(createComposition(), { referenceFrequency: 440, masterVolume: 0.75 }));
}

function destination() {
  const stream = { write: vi.fn(async (data: string) => { void data; }), close: vi.fn(async () => {}), abort: vi.fn(async () => {}) };
  const handle = { name: 'Test.musiclab', getFile: vi.fn(async () => new File([], 'Test.musiclab')), createWritable: vi.fn(async () => stream) };
  return { stream, handle };
}

describe('Direct project writes', () => {
  it('writes exact snapshot and closes the stream', async () => {
    const { stream, handle } = destination();
    const text = snapshot();
    await writeProjectFile(handle, text);
    expect(stream.write).toHaveBeenCalledWith(text);
    expect(stream.close).toHaveBeenCalledOnce();
    expect(stream.abort).not.toHaveBeenCalled();
  });
  it('validates before opening a writable stream', async () => {
    const { handle } = destination();
    await expect(writeProjectFile(handle, '{}')).rejects.toThrow();
    expect(handle.createWritable).not.toHaveBeenCalled();
  });
  it('aborts on write failure', async () => {
    const { stream, handle } = destination();
    stream.write.mockRejectedValueOnce(new Error('Write failed'));
    await expect(writeProjectFile(handle, snapshot())).rejects.toThrow('Write failed');
    expect(stream.abort).toHaveBeenCalledOnce();
    expect(stream.close).not.toHaveBeenCalled();
  });
  it('propagates close failure', async () => {
    const { stream, handle } = destination();
    stream.close.mockRejectedValueOnce(new Error('Close failed'));
    await expect(writeProjectFile(handle, snapshot())).rejects.toThrow('Close failed');
    expect(stream.abort).toHaveBeenCalledOnce();
  });
  it('distinguishes cancellation from errors', () => {
    expect(isFileCancellation(new DOMException('Cancelled', 'AbortError'))).toBe(true);
    expect(isFileCancellation(new Error('Failed'))).toBe(false);
  });
});
