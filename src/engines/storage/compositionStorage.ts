import type { PersistStorage } from 'zustand/middleware';
import type { Composition } from '@/core/types/composition.types';
import { validateProjectComposition } from '@/core/project/projectValidation';

interface SyncStorage {
  getItem(name: string): string | null;
  setItem(name: string, value: string): void;
  removeItem(name: string): void;
}

export interface StoredComposition {
  composition: Composition;
  selectedTrackId: string | null;
}

export type RecoveryStatus = 'idle' | 'restored' | 'backed-up' | 'blocked' | 'unavailable';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function createCompositionStorage(getStorage: () => SyncStorage) {
  // Browser LocalStorage is synchronous. Do not accept asynchronous adapters here.
  let status: RecoveryStatus = 'idle';
  const blocked = new Set<string>();
  const adapter: PersistStorage<StoredComposition> = {
    getItem(name) {
      let storage: SyncStorage;
      let raw: string | null;
      try {
        storage = getStorage();
        const result = storage.getItem(name);
        if (result !== null && typeof result !== 'string') throw new Error('Expected synchronous storage');
        raw = result;
      } catch {
        blocked.add(name);
        status = 'unavailable';
        return null;
      }
      if (raw === null) return null;
      try {
        const value: unknown = JSON.parse(raw);
        if (!isRecord(value) || value.version !== 1 || !isRecord(value.state)) {
          throw new Error('Unsupported persisted envelope');
        }
        const state = value.state;
        if (!validateProjectComposition(state.composition).valid) throw new Error('Invalid composition');
        const composition = state.composition as Composition;
        const selectedTrackId = composition.tracks.some(track => track.id === state.selectedTrackId)
          ? state.selectedTrackId as string
          : composition.tracks[0]?.id ?? null;
        status = 'restored';
        return { version: 1, state: { composition, selectedTrackId } };
      } catch {
        // Never overwrite an existing different backup. Keep original on failure.
        const backup = `${name}-recovery`;
        try {
          const previous = storage.getItem(backup);
          if (previous !== null && previous !== raw) throw new Error('Backup already exists');
          storage.setItem(backup, raw);
          if (storage.getItem(backup) !== raw) throw new Error('Backup verification failed');
          status = 'backed-up';
        } catch {
          blocked.add(name);
          status = 'blocked';
        }
        return null;
      }
    },
    setItem(name, value) {
      if (blocked.has(name)) return;
      try {
        getStorage().setItem(name, JSON.stringify(value));
      } catch {
        status = 'unavailable';
        blocked.add(name);
      }
    },
    removeItem(name) {
      if (blocked.has(name)) return;
      try {
        getStorage().removeItem(name);
      } catch {
        status = 'unavailable';
        blocked.add(name);
      }
    },
  };
  return Object.assign(adapter, { getRecoveryStatus: () => status });
}
