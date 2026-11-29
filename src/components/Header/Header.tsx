import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ChangeEvent } from 'react';

import { useLocation } from 'react-router-dom';

import { FilePlus, FolderOpen, Save, FileDown } from 'lucide-react';

import { navigation } from '@/app/navigation';

import { compositionStorage, useCompositionStore } from '@/stores/composition.store';
import { useProjectStore } from '@/stores/project.store';
import { compositionEditGate } from '@/stores/compositionEditGate';

import {
  createNewProject,
  getProjectSnapshot,
  openProjectFromText,
  type ProjectLifecycleResult,
} from '@/features/project/projectLifecycle';

import { createProjectFileName, downloadProjectFile, projectPickers, pickProjectFile, pickProjectDestination, writeProjectFile, isFileCancellation, type ProjectFileHandle } from '@/features/project/projectFiles';

import { createProjectDocument, serializeProjectDocument } from '@/core/project/projectDocument';

import './Header.scss';

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Unexpected project error';
}

function getLifecycleMessage(result: ProjectLifecycleResult): string {
  switch (result.status) {
    case 'applied':
      return 'Project ready';

    case 'locked':
      return 'Stop or pause playback first.';

    case 'stale':
      return 'The project changed. Please try again.';

    case 'invalid':
      return result.issues.map((issue) => `${issue.path}: ${issue.message}`).join('\n');
  }
}

export default function Header() {
  const { pathname } = useLocation();

  const composition = useCompositionStore((state) => state.composition);

  const setName = useCompositionStore((state) => state.setName);

  const referenceFrequency = useProjectStore((state) => state.referenceFrequency);

  const volume = useProjectStore((state) => state.volume);

  const locked = useSyncExternalStore(compositionEditGate.subscribe, compositionEditGate.isLocked);

  const fileInput = useRef<HTMLInputElement>(null);
  const handleRef = useRef<ProjectFileHandle | null>(null);
  const operation = useRef(false);
  const openSnapshot = useRef<string | null>(null);

  const [baseline, setBaseline] = useState<string | null>(null);

  const [fileName, setFileName] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);

  const [message, setMessage] = useState('');
  const [recovery, setRecovery] = useState(compositionStorage.getRecoveryStatus);
  useEffect(() => useCompositionStore.subscribe(() => {
    // Persist writes occur after Zustand subscribers; inspect after the write.
    queueMicrotask(() => setRecovery(compositionStorage.getRecoveryStatus()));
  }), []);

  const [hasError, setHasError] = useState(false);

  const snapshot = useMemo(() => {
    try {
      return serializeProjectDocument(
        createProjectDocument(composition, {
          referenceFrequency,
          masterVolume: volume,
        }),
      );
    } catch {
      return null;
    }
  }, [composition, referenceFrequency, volume]);

  const dirty = snapshot === null || baseline === null || snapshot !== baseline;

  useEffect(() => {
    if (!dirty && !busy) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty, busy]);

  const currentPage = navigation
    .flatMap((group) => group.items)
    .find((item) => item.path === pathname);

  function notify(text: string, error = false) {
    setMessage(text);
    setHasError(error);
  }

  function confirmReplacement(): boolean {
    return (
      !dirty || window.confirm('The current project has unsaved changes. Continue without saving?')
    );
  }

  function handleNew() {
    if (compositionEditGate.isLocked() || operation.current) return;

    try {
      if (!confirmReplacement()) return;

      const result = createNewProject(getProjectSnapshot());

      if (result.status !== 'applied') {
        notify(getLifecycleMessage(result), true);
        return;
      }

      handleRef.current = null;
      setBaseline(null);
      setFileName(null);

      notify('New project created');
    } catch (error) {
      notify(getErrorMessage(error), true);
    }
  }

  async function loadFile(file: File, expectedSnapshot: string, handle: ProjectFileHandle | null) {
    const text = await file.text();
    const result = openProjectFromText(text, expectedSnapshot);
    if (result.status !== 'applied') {
      notify(getLifecycleMessage(result), true);
      return;
    }
    handleRef.current = handle;
    setBaseline(getProjectSnapshot());
    setFileName(file.name);
    notify('Project opened');
  }

  async function handleOpen() {
    if (compositionEditGate.isLocked() || operation.current) return;
    try {
      if (!confirmReplacement()) return;
      const expected = getProjectSnapshot();
      if (!projectPickers().showOpenFilePicker) {
        openSnapshot.current = expected;
        fileInput.current?.click();
        return;
      }
      operation.current = true;
      setBusy(true);
      const handle = await pickProjectFile();
      if (handle) await loadFile(await handle.getFile(), expected, handle);
    } catch (error) {
      if (!isFileCancellation(error)) notify(getErrorMessage(error), true);
    } finally {
      operation.current = false;
      setBusy(false);
    }
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    const expected = openSnapshot.current;
    openSnapshot.current = null;
    if (!file || expected === null || operation.current) return;
    operation.current = true;
    setBusy(true);
    try {
      await loadFile(file, expected, null);
    } catch (error) {
      notify(getErrorMessage(error), true);
    } finally {
      operation.current = false;
      setBusy(false);
    }
  }

  async function handleSave(saveAs = false) {
    if (operation.current) return;
    operation.current = true;
    setBusy(true);
    try {
      const currentSnapshot = getProjectSnapshot();
      let handle = saveAs ? null : handleRef.current;
      if (!handle && projectPickers().showSaveFilePicker) {
        handle = await pickProjectDestination(fileName ?? composition.name);
      }
      if (handle) {
        await writeProjectFile(handle, currentSnapshot);
        handleRef.current = handle;
        setFileName(handle.name);
        setBaseline(currentSnapshot);
        notify('Project saved');
        return;
      }
      let targetName = fileName ?? composition.name;
      if (saveAs) {
        const entered = window.prompt('Project file name', createProjectFileName(composition.name));
        if (entered === null) return;
        targetName = entered;
      }
      const normalizedName = createProjectFileName(targetName);
      downloadProjectFile(currentSnapshot, normalizedName);
      setFileName(normalizedName);
      notify('Download requested. Verify that the file was saved.');
    } catch (error) {
      if (!isFileCancellation(error)) notify(getErrorMessage(error), true);
    } finally {
      operation.current = false;
      setBusy(false);
    }
  }

  return (
    <header className="app-header">
      <div className="app-header__location">
        <span>Music Lab</span>
        <span>/</span>
        <strong>{currentPage?.label ?? 'Workspace'}</strong>
      </div>

      <div className="app-header__project">
        <FolderOpen size={16} strokeWidth={1.6} />

        <input
          aria-label="Project name"
          value={composition.name}
          disabled={locked || busy}
          onChange={(event) => setName(event.target.value)}
          placeholder="Untitled Composition"
        />

        <span
          className={dirty ? 'app-header__state app-header__state--dirty' : 'app-header__state'}
          title={fileName ?? 'No project file'}
        >
          {dirty ? 'Unsaved' : 'Saved'}
        </span>
      </div>

      <div className="app-header__actions">
        <button type="button" disabled={locked || busy} onClick={handleNew}>
          <FilePlus size={15} />
          New
        </button>

        <button type="button" disabled={locked || busy} onClick={handleOpen}>
          <FolderOpen size={15} />
          Open
        </button>

        <button type="button" disabled={busy} onClick={() => handleSave()}>
          <Save size={15} />
          Save
        </button>

        <button type="button" disabled={busy} onClick={() => handleSave(true)}>
          <FileDown size={15} />
          Save As
        </button>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept=".musiclab,application/json"
        hidden
        onChange={handleFileChange}
      />

      {(recovery === 'backed-up' || recovery === 'blocked' || recovery === 'unavailable') && (
        <div className="app-header__message app-header__message--error" role="alert">
          {recovery === 'backed-up'
            ? 'Damaged autosave backed up to music-lab-composition-v1-recovery. Save your project to a file.'
            : 'Local autosave is unavailable or blocked. Save your project to a file.'}
        </div>
      )}
      {message && (
        <div
          className={
            hasError ? 'app-header__message app-header__message--error' : 'app-header__message'
          }
          role={hasError ? 'alert' : 'status'}
        >
          <span>{message}</span>

          <button type="button" aria-label="Dismiss notification" onClick={() => setMessage('')}>
            ×
          </button>
        </div>
      )}
    </header>
  );
}
