import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createCompositionStorage } from '@/engines/storage/compositionStorage';

import type { Composition, Track } from '@/core/types/composition.types';

import { createGenerationRecord, type GenerationRecordInput } from '@/core/provenance/generationRecord';
import type { NoteEvent } from '@/core/types/music.types';

import {
  createComposition,
  createTrack,
  createCompositionNote,
} from '@/core/composition/composition';

import { frequencyToPitch } from '@/core/music/notes';
import { validateScoreValues, type ScoreValues } from '@/core/composition/scoreEdit';
import { compositionEditGate } from './compositionEditGate';

export type GenerationTransfer = Pick<GenerationRecordInput, 'sourceSequenceId' | 'generatedAt' | 'parameters'>;

type TrackPatch = Partial<Omit<Track, 'id' | 'notes'>>;

interface NotePatch {
  frequency?: number;
  startBeat?: number;
  durationBeats?: number;
  velocity?: number;
}

type ScoreEditCommand = {
  composition: Composition;
  trackId: string;
  current: () => boolean;
} & ({ kind: 'insert'; values: ScoreValues } |
  { kind: 'update'; id: string; values: ScoreValues } |
  { kind: 'delete'; id: string });

export type ScoreEditResult = 'applied' | 'unchanged' | 'invalid' | 'locked' | 'stale';

interface CompositionState {
  composition: Composition;
  selectedTrackId: string | null;
  selectedNoteId: string | null;

  past: Composition[];
  future: Composition[];

  selectTrack: (id: string) => void;
  selectNote: (id: string | null) => void;

  setName: (name: string) => void;
  setBpm: (bpm: number) => void;

  addTrack: () => void;
  removeTrack: (id: string) => void;
  updateTrack: (id: string, patch: TrackPatch) => void;

  applyScoreEdit: (command: ScoreEditCommand) => ScoreEditResult;

  addNote: (trackId: string, frequency: number, startBeat: number, durationBeats?: number) => void;

  updateNote: (trackId: string, noteId: string, patch: NotePatch) => void;

  removeNote: (trackId: string, noteId: string) => void;

  importSequence: (notes: readonly NoteEvent[], name?: string, totalBeats?: number, bpm?: number, generation?: GenerationTransfer) => void;

  undo: () => void;
  redo: () => void;
  reset: () => void;
}

const HISTORY_LIMIT = 100;
const initial = createComposition();
export const compositionStorage = createCompositionStorage(() => localStorage);

export const useCompositionStore = create<CompositionState>()(
  persist(
    (set, get) => {
      function commit(composition: Composition) {
        set((state) => ({
          composition,
          past: [...state.past, state.composition].slice(-HISTORY_LIMIT),
          future: [],
        }));
      }

      function changeTrack(id: string, updater: (track: Track) => Track) {
        const composition = get().composition;

        if (!composition.tracks.some((t) => t.id === id)) {
          return;
        }

        commit({
          ...composition,
          tracks: composition.tracks.map((track) => (track.id === id ? updater(track) : track)),
        });
      }

      return {
        composition: initial,
        selectedTrackId: initial.tracks[0]?.id ?? null,
        selectedNoteId: null,
        past: [],
        future: [],

        selectTrack: (id) =>
          set({
            selectedTrackId: id,
            selectedNoteId: null,
          }),

        selectNote: (id) => set({ selectedNoteId: id }),

        setName: (name) => {
          if (compositionEditGate.isLocked()) return;
          commit({ ...get().composition, name });
        },

        setBpm: (bpm) => {
          if (compositionEditGate.isLocked()) return;

          if (!Number.isFinite(bpm)) return;

          commit({
            ...get().composition,
            bpm: Math.max(20, Math.min(300, bpm)),
          });
        },

        addTrack: () => {
          if (compositionEditGate.isLocked()) return;

          const composition = get().composition;
          const track = createTrack(composition.tracks.length);

          commit({
            ...composition,
            tracks: [...composition.tracks, track],
          });

          set({
            selectedTrackId: track.id,
            selectedNoteId: null,
          });
        },

        removeTrack: (id) => {
          if (compositionEditGate.isLocked()) return;

          const composition = get().composition;

          if (composition.tracks.length <= 1) return;

          const tracks = composition.tracks.filter((track) => track.id !== id);

          commit({ ...composition, tracks });

          set({
            selectedTrackId: tracks[0]?.id ?? null,
            selectedNoteId: null,
          });
        },

        updateTrack: (id, patch) => {
          if (compositionEditGate.isLocked()) return;

          if (patch.volume !== undefined && !Number.isFinite(patch.volume)) {
            return;
          }

          changeTrack(id, (track) => ({
            ...track,
            ...patch,
            volume: Math.max(0, Math.min(1, patch.volume ?? track.volume)),
          }));
        },

        applyScoreEdit: command => {
          if (compositionEditGate.isLocked()) return 'locked';
          const state = get();
          if (state.composition !== command.composition || state.selectedTrackId !== command.trackId || !command.current()) return 'stale';
          const track = state.composition.tracks.find(item => item.id === command.trackId);
          if (!track) return 'stale';
          const note = command.kind === 'insert' ? undefined : track.notes.find(item => item.id === command.id);
          if (command.kind !== 'insert' && (!note || state.selectedNoteId !== note.id)) return 'stale';
          if (command.kind !== 'delete' && validateScoreValues(command.values)) return 'invalid';

          let notes: NoteEvent[];
          let selectedNoteId: string | null = null;
          if (command.kind === 'insert') {
            const { frequency, startBeat, durationBeats, velocity } = command.values;
            const created = createCompositionNote(track.id, frequency, startBeat, durationBeats, velocity);
            notes = [...track.notes, created];
            selectedNoteId = created.id;
          } else if (command.kind === 'delete') {
            notes = track.notes.filter(item => item.id !== command.id);
          } else {
            const { frequency, startBeat, durationBeats, velocity } = command.values;
            const original = note!;
            if (frequency === original.pitch.frequency && startBeat === original.startBeat &&
              durationBeats === original.durationBeats && velocity === original.velocity) return 'unchanged';
            const pitch = frequency === original.pitch.frequency ? original.pitch : frequencyToPitch(frequency);
            notes = track.notes.map(item => item === original ? { ...original, pitch, startBeat, durationBeats, velocity } : item);
            selectedNoteId = original.id;
          }
          set({
            composition: { ...state.composition, tracks: state.composition.tracks.map(item => item === track ? { ...track, notes } : item) },
            past: [...state.past, state.composition].slice(-HISTORY_LIMIT),
            future: [],
            selectedNoteId,
          });
          return 'applied';
        },

        addNote: (trackId, frequency, startBeat, durationBeats = 0.5) => {
          if (compositionEditGate.isLocked()) return;

          const note = createCompositionNote(trackId, frequency, startBeat, durationBeats);

          changeTrack(trackId, (track) => ({
            ...track,
            notes: [...track.notes, note],
          }));

          set({
            selectedTrackId: trackId,
            selectedNoteId: note.id,
          });
        },

        updateNote: (trackId, noteId, patch) => {
          if (compositionEditGate.isLocked()) return;

          changeTrack(trackId, (track) => ({
            ...track,
            notes: track.notes.map((note) => {
              if (note.id !== noteId) return note;

              const validated = createCompositionNote(
                trackId,
                patch.frequency ?? note.pitch.frequency,
                patch.startBeat ?? note.startBeat,
                patch.durationBeats ?? note.durationBeats,
                patch.velocity ?? note.velocity,
              );

              return {
                ...validated,
                id: note.id,
                pitch:
                  patch.frequency === undefined ? note.pitch : frequencyToPitch(patch.frequency),
              };
            }),
          }));
        },

        removeNote: (trackId, noteId) => {
          if (compositionEditGate.isLocked()) return;

          changeTrack(trackId, (track) => ({
            ...track,
            notes: track.notes.filter((note) => note.id !== noteId),
          }));

          set({ selectedNoteId: null });
        },

        importSequence: (notes, name = 'Mathematics', totalBeats = 0, bpm, generation) => {
          if (compositionEditGate.isLocked()) return;

          const composition = get().composition;
          const track = createTrack(composition.tracks.length);

          if (bpm !== undefined && (!Number.isFinite(bpm) || bpm < 20 || bpm > 300)) return;
          if (!Number.isFinite(totalBeats) || totalBeats < 0) return;
          if (notes.some((note) => validateScoreValues({ ...note, frequency: note.pitch.frequency }))) return;

          track.name = name;

          track.notes = notes.map((note) =>
            createCompositionNote(
              track.id,
              note.pitch.frequency,
              note.startBeat,
              note.durationBeats,
              note.velocity,
            ),
          );

          const record = generation ? createGenerationRecord({
            ...generation,
            id: crypto.randomUUID(),
            totalBeats,
            targetTrackId: track.id,
            transferTempo: bpm === undefined ? 'keep' : 'generator',
            compositionBpmBefore: composition.bpm,
            compositionBpmAfter: bpm ?? composition.bpm,
            sourceNotes: notes,
            targetNotes: track.notes,
          }) : undefined;

          commit({
            ...composition,
            ...(record ? { provenance: [...(composition.provenance ?? []), record] } : {}),
            bpm: bpm ?? composition.bpm,
            lengthBeats: Math.max(composition.lengthBeats, totalBeats),
            tracks: [...composition.tracks, track],
          });

          set({
            selectedTrackId: track.id,
            selectedNoteId: null,
          });
        },

        undo: () => {
          if (compositionEditGate.isLocked()) return;

          const { past, future, composition } = get();
          const previous = past.at(-1);

          if (!previous) return;

          set({
            composition: previous,
            past: past.slice(0, -1),
            future: [composition, ...future],
            selectedTrackId: previous.tracks[0]?.id ?? null,
            selectedNoteId: null,
          });
        },

        redo: () => {
          if (compositionEditGate.isLocked()) return;

          const { past, future, composition } = get();
          const next = future[0];

          if (!next) return;

          set({
            composition: next,
            past: [...past, composition],
            future: future.slice(1),
            selectedTrackId: next.tracks[0]?.id ?? null,
            selectedNoteId: null,
          });
        },

        reset: () => {
          if (compositionEditGate.isLocked()) return;

          const composition = createComposition();

          commit(composition);

          set({
            selectedTrackId: composition.tracks[0]?.id ?? null,
            selectedNoteId: null,
          });
        },
      };
    },
    {
      name: 'music-lab-composition-v1',
      version: 1,
      storage: compositionStorage,

      partialize: (state) => ({
        composition: state.composition,
        selectedTrackId: state.selectedTrackId,
      }),
    },
  ),
);
