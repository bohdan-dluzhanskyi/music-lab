import {
  createRepresentationLayoutView,
  createScoreCursorMap,
  type RepresentationLayout,
  type LayoutSnapshot,
  type ScoreBounds,
} from '@/engines/notation/scoreGeometry';
import type { PlaybackNavigation } from '@/stores/sequencer.store';

export type RevealView = 'standard' | 'tablature' | 'piano';
type Range = readonly [number, number];

interface RevealTarget {
  view: RevealView;
  vertical: Range;
  horizontal: number | null;
}

const clamp = (value: number, limits: Range) => Math.max(limits[0], Math.min(limits[1], value));

export function nearestReveal(target: Range, viewport: Range, current: number, maximum: number): Range {
  const [start, end] = target;
  const [first, last] = viewport;
  const min = current + end - last;
  const max = current + start - first;
  const legal: Range = [0, Math.max(0, maximum)];
  if (min > max) {
    const center = clamp((min + max) / 2, legal);
    return [center, center];
  }
  return [clamp(min, legal), clamp(max, legal)];
}

export function chooseReveal<T extends RevealTarget>(targets: readonly T[], priority: RevealView, current: number) {
  const joint: Range = [
    Math.max(...targets.map(target => target.vertical[0])),
    Math.min(...targets.map(target => target.vertical[1])),
  ];
  if (!targets.length) return { top: current, targets };
  if (joint[0] <= joint[1]) return { top: clamp(current, joint), targets };
  const primary = targets.find(target => target.view === priority) ?? targets[0]!;
  return { top: clamp(current, primary.vertical), targets: [primary] };
}

interface Navigation {
  kind: PlaybackNavigation;
  revision: number;
}

export function createRevealIntentTracker(revision = 0) {
  let latest = revision;
  let pending: (Navigation & { beat: number }) | null = null;
  return {
    observe(navigation: Navigation, beat: number) {
      if (navigation.revision === latest) return;
      latest = navigation.revision;
      pending = navigation.kind === 'pause' ? null : { ...navigation, beat };
    },
    read: () => pending,
    complete: () => { pending = null; },
  };
}

type Projection = (beat: number) => ReturnType<ReturnType<typeof createScoreCursorMap>>;
export interface RevealLayout {
  revision: number;
  isCurrent: () => boolean;
  locate: Projection;
  score: LayoutSnapshot;
  svg: SVGSVGElement;
  scrollport: HTMLElement;
}

export type RegisterRevealLayout = (view: RevealView, layout: RevealLayout) => () => void;

export function registerDrawing(
  register: RegisterRevealLayout,
  view: RevealView,
  score: LayoutSnapshot,
  svg: SVGSVGElement,
  scrollport: HTMLElement,
  isCurrent: () => boolean,
) {
  const locate = view === 'piano'
    ? createScoreCursorMap(score)
    : createRepresentationLayoutView(score as RepresentationLayout, (score as RepresentationLayout).identity)?.locate;
  if (!locate) return;
  return register(view, { revision: score.version, isCurrent, locate, score, svg, scrollport });
}

function viewport(element: HTMLElement): ScoreBounds {
  const rect = element.getBoundingClientRect();
  const left = rect.left + element.clientLeft;
  const top = rect.top + element.clientTop;
  return { left, top, right: left + element.clientWidth, bottom: top + element.clientHeight };
}

function transformBounds(bounds: ScoreBounds, matrix: DOMMatrix): ScoreBounds {
  const corners = [bounds.left, bounds.right].flatMap(x =>
    [bounds.top, bounds.bottom].map(y => new DOMPoint(x, y).matrixTransform(matrix)),
  );
  const xs = corners.map(point => point.x);
  const ys = corners.map(point => point.y);
  return { left: Math.min(...xs), top: Math.min(...ys), right: Math.max(...xs), bottom: Math.max(...ys) };
}

export function projectReveal(
  view: RevealView, layout: RevealLayout, workspace: HTMLElement,
  beat: number, kind: PlaybackNavigation,
) {
  if (!layout.isCurrent() || !layout.svg.isConnected || !layout.scrollport.isConnected) return null;
  const cursor = layout.locate(beat);
  const matrix = layout.svg.getScreenCTM();
  if (!cursor || !matrix || !Number.isFinite(matrix.a * matrix.d - matrix.b * matrix.c)
    || matrix.a * matrix.d === matrix.b * matrix.c) return null;
  const system = layout.score.systems.find(item => item.index === cursor.systemIndex);
  const measure = layout.score.measures.find(item => item.index === cursor.measureIndex);
  if (!system || !measure) return null;

  const exact = kind === 'seek' || kind === 'stop';
  const area = viewport(workspace);
  const local = viewport(layout.scrollport);
  const region = transformBounds(exact ? measure : system, matrix);
  const cursorBounds = transformBounds({ ...cursor.bounds, left: cursor.x, right: cursor.x }, matrix);
  const height = area.bottom - area.top;
  const y: Range = region.bottom - region.top > height
    ? [(cursorBounds.top + cursorBounds.bottom) / 2, (cursorBounds.top + cursorBounds.bottom) / 2]
    : [region.top, region.bottom];
  const usableX: Range = [Math.max(local.left, area.left), Math.min(local.right, area.right)];
  const left = layout.scrollport.scrollLeft;
  const x: Range = exact && region.right - region.left <= usableX[1] - usableX[0]
    ? [region.left, region.right] : [cursorBounds.left, cursorBounds.right];
  const horizontal = usableX[1] > usableX[0] ? clamp(left, nearestReveal(
    x, usableX, left, layout.scrollport.scrollWidth - layout.scrollport.clientWidth,
  )) : left;
  return {
    view, element: layout.scrollport, system: cursor.systemIndex,
    vertical: nearestReveal(y, [area.top, area.bottom], workspace.scrollTop, workspace.scrollHeight - workspace.clientHeight),
    horizontal: Math.abs(horizontal - left) > 0.5 ? horizontal : null,
  };
}
