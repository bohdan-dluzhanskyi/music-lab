import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import type { NotationMode } from '@/core/types/notation.types';
import { useSequencerStore } from '@/stores/sequencer.store';
import { DEFAULT_FOLLOW_MODE, followAfterInput, scoreScrollBehavior, shouldRevealSystem } from './scoreFollow';
import {
  chooseReveal, createRevealIntentTracker, projectReveal,
  type RegisterRevealLayout, type RevealLayout, type RevealView,
} from './scoreRevealCoordinator';

export function useScoreReveal(page: RefObject<HTMLElement | null>, input: object | null, mode: NotationMode) {
  const [follow, setFollow] = useState(DEFAULT_FOLLOW_MODE);
  const [priority, setPriority] = useState<'standard' | 'tablature'>('standard');
  const [unavailable, setUnavailable] = useState('');
  const navigationMode = useRef(mode);
  const unavailableBeat = useRef<number | null>(null);
  const refreshAvailability = useRef(false);
  const clearAvailability = useRef(false);
  const [layouts] = useState(() => new Map<RevealView, RevealLayout>());
  const [tracker] = useState(() => createRevealIntentTracker(useSequencerStore.getState().navigation.revision));
  const schedule = useRef<() => void>(() => {});
  const interrupt = useRef<() => void>(() => {});
  const lastSystem = useRef('');
  const refresh = useRef(false);
  const followRef = useRef(follow);
  const priorityRef = useRef(priority);

  const register = useCallback<RegisterRevealLayout>((view, layout) => {
    layouts.set(view, layout);
    refreshAvailability.current = true;
    lastSystem.current = '';
    schedule.current();
    return () => {
      if (layouts.get(view) !== layout) return;
      layouts.delete(view);
      refreshAvailability.current = true;
      interrupt.current();
      lastSystem.current = '';
      schedule.current();
    };
  }, [layouts]);

  useLayoutEffect(() => {
    priorityRef.current = priority;
    navigationMode.current = mode;
    refreshAvailability.current = true;
    schedule.current();
  }, [follow, priority, mode]);

  useLayoutEffect(() => {
    const workspace = page.current?.closest<HTMLElement>('.app-layout__workspace');
    if (!workspace) return;
    let frame: number | null = null;
    const moving = new Map<HTMLElement, { top?: number; left?: number }>();
    const stopMovement = () => {
      for (const [element, destination] of moving) {
        if ((destination.top !== undefined && Math.abs(element.scrollTop - destination.top) > 0.5)
          || (destination.left !== undefined && Math.abs(element.scrollLeft - destination.left) > 0.5)) {
          element.scrollTo({ top: element.scrollTop, left: element.scrollLeft, behavior: 'instant' });
        }
      }
      moving.clear();
    };
    interrupt.current = stopMovement;

    const targets = (beat: number, kind: ReturnType<typeof useSequencerStore.getState>['navigation']['kind']) =>
      [...layouts].flatMap(([view, layout]) => {
        const target = projectReveal(view, layout, workspace, beat, kind);
        return target ? [target] : [];
      });

    const updateUnavailable = (beat: number) => {
      const viewMode = navigationMode.current;
      const views: readonly RevealView[] = viewMode === 'both' ? ['standard', 'tablature'] : [viewMode];
      const missing = views.filter(view => {
        const layout = layouts.get(view);
        return !layout?.isCurrent() || !layout.locate(beat);
      });
      unavailableBeat.current = missing.length ? beat : null;
      if (missing.length === views.length) {
        setUnavailable('Measure reveal unavailable in the current score layout.');
      } else {
        setUnavailable(missing[0]
          ? `Measure reveal unavailable in ${missing[0] === 'standard' ? 'Standard Notation' : 'Tablature'}.`
          : '');
      }
    };

    const reveal = () => {
      frame = null;
      const { position, status } = useSequencerStore.getState();
      const pending = tracker.read();
      const resumed = refresh.current;
      if (clearAvailability.current) {
        clearAvailability.current = false;
        setUnavailable('');
      }
      if (pending?.kind === 'seek') updateUnavailable(pending.beat);
      else if (unavailableBeat.current !== null && refreshAvailability.current) {
        updateUnavailable(unavailableBeat.current);
      }
      refreshAvailability.current = false;
      const kind = pending?.kind ?? 'play';
      if (!pending && !resumed && status !== 'playing') return;
      if (!shouldRevealSystem(followRef.current, kind, false)) {
        tracker.complete();
        return;
      }
      const key = [...layouts].map(([view, layout]) => {
        if (!layout.isCurrent()) return '';
        return [view, layout.revision, layout.locate(position)?.systemIndex].join(':');
      }).join('|');
      if (!pending && !resumed && key === lastSystem.current) return;
      const targetBeat = pending && (kind === 'seek' || kind === 'stop') ? pending.beat : position;
      const options = targets(targetBeat, kind);
      if (!options.length) return;
      tracker.complete();
      refresh.current = false;
      lastSystem.current = key;
      const decision = chooseReveal(options, priorityRef.current, workspace.scrollTop);
      const behavior = scoreScrollBehavior(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const destinations = new Map<HTMLElement, { top?: number; left?: number }>();
      if (Math.abs(workspace.scrollTop - decision.top) > 0.5)
        destinations.set(workspace, { top: decision.top });
      for (const { element, horizontal } of decision.targets) {
        if (horizontal !== null)
          destinations.set(element, { ...destinations.get(element), left: horizontal });
      }
      for (const [element, destination] of destinations) {
        element.scrollTo({ ...destination, behavior });
        if (behavior === 'smooth') moving.set(element, destination);
      }
    };
    schedule.current = () => {
      if (frame === null) frame = requestAnimationFrame(reveal);
    };
    const unsubscribe = useSequencerStore.subscribe((state, previous) => {
      if (state.navigation.revision !== previous.navigation.revision) {
        stopMovement();
        tracker.observe(state.navigation, state.position);
        refresh.current = false;
        unavailableBeat.current = null;
        setUnavailable('');
      }
      schedule.current();
    });
    const manual = () => {
      stopMovement();
      tracker.complete();
      refresh.current = false;
      followRef.current = followAfterInput(followRef.current, 'manual');
      setFollow(followRef.current);
    };
    const keyboard = (event: KeyboardEvent) => {
      if (!event.defaultPrevented &&
        !(event.target instanceof Element && event.target.closest('button, input, select, textarea, a, [contenteditable], [role=button]')) &&
        ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key))
        manual();
    };
    const scrollbar = (event: PointerEvent) => {
      for (const element of [workspace, ...Array.from(layouts.values(), layout => layout.scrollport)]) {
        const area = element.getBoundingClientRect();
        const over = event.clientX >= area.left && event.clientX < area.right &&
          event.clientY >= area.top && event.clientY < area.bottom;
        if (over && (event.clientX >= area.left + element.clientLeft + element.clientWidth ||
          event.clientY >= area.top + element.clientTop + element.clientHeight)) manual();
      }
    };
    const scrollEnd = (event: Event) => {
      if (!(event.target instanceof HTMLElement)) return;
      const target = moving.get(event.target);
      if (target && (target.top === undefined || Math.abs(event.target.scrollTop - target.top) <= 0.5)
        && (target.left === undefined || Math.abs(event.target.scrollLeft - target.left) <= 0.5))
        moving.delete(event.target);
    };
    const observer = new ResizeObserver(() => {
      lastSystem.current = '';
      schedule.current();
    });
    observer.observe(workspace);
    workspace.addEventListener('wheel', manual, { passive: true });
    workspace.addEventListener('touchmove', manual, { passive: true });
    workspace.addEventListener('keydown', keyboard);
    workspace.addEventListener('pointerdown', scrollbar, true);
    workspace.addEventListener('scrollend', scrollEnd, true);
    schedule.current();
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      stopMovement();
      unsubscribe();
      observer.disconnect();
      workspace.removeEventListener('wheel', manual);
      workspace.removeEventListener('touchmove', manual);
      workspace.removeEventListener('keydown', keyboard);
      workspace.removeEventListener('pointerdown', scrollbar, true);
      workspace.removeEventListener('scrollend', scrollEnd, true);
      schedule.current = () => {};
      interrupt.current = () => {};
    };
  }, [page, tracker, layouts]);

  useLayoutEffect(() => {
    tracker.complete();
    unavailableBeat.current = null;
    clearAvailability.current = true;
    interrupt.current();
    lastSystem.current = '';
    schedule.current();
  }, [input, tracker]);

  return {
    register, follow, priority, setPriority, unavailable,
    toggleFollow() {
      const next = followAfterInput(followRef.current, 'toggle');
      if (next === 'off') interrupt.current();
      refresh.current = next === 'following';
      followRef.current = next;
      setFollow(next);
    },
  };
}
