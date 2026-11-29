import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type RefObject } from 'react';
import type { Composition, Track } from '@/core/types/composition.types';
import type { NoteEvent } from '@/core/types/music.types';
import type { InstrumentTuning, NotationMode } from '@/core/types/notation.types';
import { frequencyToPitch } from '@/core/music/notes';
import type { ScoreValues } from '@/core/composition/scoreEdit';
import { canAssignScoreFret } from '@/core/notation/tablature';
import { locateInsertionBeat } from '@/engines/notation/scoreGeometry';
import { useCompositionStore } from '@/stores/composition.store';
import { audioEngine } from '@/engines/audio/AudioEngine';
import { compositionEditGate } from '@/stores/compositionEditGate';
import { createScoreEditLifetime, subscribeScoreEditInvalidation } from './scoreEditDraft';
import type { FretDraft } from './ScoreNoteInspector';
import type { RegisterRevealLayout, RevealLayout, RevealView } from './StaffNotation/scoreRevealCoordinator';

interface Draft {
  key: number;
  audioOwner: symbol;
  composition: Composition;
  trackId: string;
  note?: NoteEvent;
  beat: number;
  origin?: RevealLayout;
  focus: HTMLElement | SVGElement | null;
  lifetime: ReturnType<typeof createScoreEditLifetime>;
}

export function useScoreEditor(
  page: RefObject<HTMLElement | null>,
  registerReveal: RegisterRevealLayout,
  mode: NotationMode,
  tuning: InstrumentTuning,
  stretch: number,
  extent: number,
) {
  const selected = useCompositionStore(state => state.selectedNoteId);
  const hasTrack = useCompositionStore(state => state.composition.tracks.some(track => track.id === state.selectedTrackId));
  const canUndo = useCompositionStore(state => state.past.length > 0);
  const canRedo = useCompositionStore(state => state.future.length > 0);
  const locked = useSyncExternalStore(compositionEditGate.subscribe, compositionEditGate.isLocked);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [stale, setStale] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState('');
  const layouts = useRef(new Map<RevealView, RevealLayout>());
  const active = useRef<Draft | null>(null);
  const nextKey = useRef(0);

  const invalidate = useCallback(() => {
    if (!active.current?.lifetime.current()) return;
    active.current.lifetime.invalidate();
    audioEngine.cancelOwnedTone(active.current.audioOwner);
    setStale(true);
  }, []);

  useLayoutEffect(() => {
    const unsubscribe = subscribeScoreEditInvalidation(useCompositionStore, compositionEditGate, invalidate);
    return () => {
      active.current?.lifetime.invalidate();
      if (active.current) audioEngine.cancelOwnedTone(active.current.audioOwner);
      unsubscribe();
    };
  }, [invalidate]);

  const register = useCallback<RegisterRevealLayout>((view, layout) => {
    const previous = layouts.current.get(view);
    if (previous && active.current?.origin === previous) invalidate();
    layouts.current.set(view, layout);
    const dispose = registerReveal(view, layout);
    return () => {
      if (layouts.current.get(view) === layout) layouts.current.delete(view);
      if (active.current?.origin === layout) invalidate();
      dispose();
    };
  }, [invalidate, registerReveal]);

  function open(kind: 'insert' | 'update', beat = 0, origin?: RevealLayout) {
    const state = useCompositionStore.getState();
    const track = state.composition.tracks.find(item => item.id === state.selectedTrackId);
    const note = kind === 'update' ? track?.notes.find(item => item.id === state.selectedNoteId) : undefined;
    if (compositionEditGate.isLocked() || !track || (kind === 'update' && !note) || (origin && !origin.isCurrent())) {
      setMessage('Editing is unavailable for this target.');
      return;
    }
    active.current?.lifetime.invalidate();
    if (active.current) audioEngine.cancelOwnedTone(active.current.audioOwner);
    const element = document.activeElement;
    const next: Draft = {
      key: ++nextKey.current, audioOwner: Symbol('score audition'), composition: state.composition, trackId: track.id, note,
      beat, origin, lifetime: createScoreEditLifetime(),
      focus: element instanceof HTMLElement || element instanceof SVGElement ? element : null,
    };
    active.current = next;
    setDraft(next);
    setStale(false);
    setPlacing(false);
    setMessage('');
  }

  function close() {
    const origin = active.current?.focus;
    active.current?.lifetime.invalidate();
    if (active.current) audioEngine.cancelOwnedTone(active.current.audioOwner);
    active.current = null;
    setDraft(null);
    (origin?.isConnected ? origin : page.current?.querySelector<HTMLElement>('[data-score-edit-open]'))
      ?.focus({ preventScroll: true });
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!placing || event.button !== 0 || !(event.target instanceof Element)) return;
    const target = event.target;
    const surface = target.closest('.staff-notation, .tablature__viewport');
    if (!surface) return;
    event.preventDefault();
    event.stopPropagation();
    const view = surface.matches('.tablature__viewport') ? 'tablature' : mode === 'piano' ? 'piano' : 'standard';
    const layout = layouts.current.get(view);
    const matrix = layout?.svg.getScreenCTM();
    const bounds = layout?.scrollport.getBoundingClientRect();
    if (!layout?.isCurrent() || !layout.svg.isConnected || !matrix || !bounds ||
      event.clientX < bounds.left || event.clientX >= bounds.right ||
      event.clientY < bounds.top || event.clientY >= bounds.bottom ||
      !surface.contains(document.elementFromPoint(event.clientX, event.clientY))) {
      setMessage('There is no current visible insertion target. Use exact beat entry.');
      return;
    }
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const beat = locateInsertionBeat(layout.score, point.x, point.y, extent);
    if (beat === undefined) {
      setMessage('This position has no unique playable beat. Use exact beat entry.');
      return;
    }
    open('insert', beat, layout);
  }

  function apply(values: ScoreValues, pair: FretDraft | undefined, remove: boolean) {
    if (!draft) return 'stale';
    const current = () => draft.lifetime.current() && (draft.origin?.isCurrent() ?? true);
    if (!current()) return 'stale';
    if (compositionEditGate.isLocked()) return 'locked';
    if (!remove && pair) {
      const track: Track | undefined = draft.composition.tracks.find(item => item.id === draft.trackId);
      if (!track) return 'stale';
      const candidate: NoteEvent = {
        id: draft.note?.id ?? '', trackId: track.id,
        pitch: frequencyToPitch(values.frequency), startBeat: values.startBeat,
        durationBeats: values.durationBeats, velocity: values.velocity,
      };
      if (!canAssignScoreFret(track.notes, pair.equivalent && draft.note ? draft.note : candidate, tuning, pair, stretch)) {
        return 'This string and fret are unavailable with the current tuning and held notes.';
      }
      if (pair.equivalent) return `Equivalent position: string ${pair.string}, fret ${pair.fret}. Source frequency remains ${draft.note?.pitch.frequency} Hz.`;
    }
    const command = { composition: draft.composition, trackId: draft.trackId, current };
    const state = useCompositionStore.getState();
    const result = state.applyScoreEdit(draft.note
      ? remove ? { ...command, kind: 'delete', id: draft.note.id } : { ...command, kind: 'update', id: draft.note.id, values }
      : { ...command, kind: 'insert', values });
    if (result === 'applied') close();
    return result;
  }

  return {
    selected, hasTrack, canUndo, canRedo, locked, draft, stale, placing, message,
    open, close, apply, register, invalidate, onPointerDown,
    audition: (hz: number) => {
      const owner = active.current;
      if (!owner) return;
      const allowed = () => active.current === owner && owner.lifetime.current() &&
        (owner.origin?.isCurrent() ?? true) && !compositionEditGate.isLocked();
      void audioEngine.playOwnedTone(owner.audioOwner, hz, allowed).catch(() => {
        if (allowed()) setMessage('Unable to audition this note.');
      });
    },
    togglePlacement: () => { setMessage(''); setPlacing(!placing); },
  };
}
