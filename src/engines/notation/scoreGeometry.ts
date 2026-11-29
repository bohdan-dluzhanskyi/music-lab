import type { ScoreInterval } from '@/core/types/notation.types';

export interface ScoreBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface WrittenAnchor {
  measureIndex: number;
  writtenTick: number;
  x: number;
}

export interface SourceAnchor {
  sourceBeat: number;
  writtenTick: number;
}

export interface MeasureGeometry extends ScoreBounds {
  index: number;
  systemIndex: number;
  sourceInterval: ScoreInterval;
  playableInterval: ScoreInterval;
  writtenRange: ScoreInterval;
  contentLeft: number;
  contentRight: number;
  anchors: readonly WrittenAnchor[];
  sourceAnchors: readonly SourceAnchor[];
}

export interface LayoutSnapshot {
  version: number;
  systems: readonly (ScoreBounds & { index: number; staffBounds: ScoreBounds })[];
  measures: readonly MeasureGeometry[];
  staffBounds: readonly ScoreBounds[];
  anchors: readonly WrittenAnchor[];
  playbackEndAnchor: (WrittenAnchor & { sourceBeat: number }) | null;
}

export function createScoreLayoutPublisher() {
  let current = 0;
  let snapshot: LayoutSnapshot | undefined;

  return {
    begin() {
      snapshot = undefined;
      return ++current;
    },
    invalidate() {
      current++;
      snapshot = undefined;
    },
    publish(request: number, value: LayoutSnapshot) {
      if (request !== current || value.version !== request) return false;
      snapshot = value;
      return true;
    },
    read: () => snapshot,
  };
}

export function monotoneSourceAnchors(
  required: readonly SourceAnchor[],
  optional: readonly SourceAnchor[],
): SourceAnchor[] {
  const fixed = new Map<number, SourceAnchor>();
  for (const anchor of required) fixed.set(anchor.sourceBeat, anchor);
  const ordered = [...fixed.values()].sort((a, b) => a.sourceBeat - b.sourceBeat);
  if (
    ordered.some(
      (anchor, index) => index > 0 && anchor.writtenTick < ordered[index - 1]!.writtenTick,
    )
  ) {
    return [];
  }

  const extras = [...optional].sort((a, b) => a.sourceBeat - b.sourceBeat);
  const result: SourceAnchor[] = [];
  let index = 0;
  for (const anchor of ordered) {
    while (index < extras.length && extras[index]!.sourceBeat < anchor.sourceBeat) {
      const candidate = extras[index++]!;
      const previous = result.at(-1);
      if (
        previous &&
        previous.sourceBeat < candidate.sourceBeat &&
        previous.writtenTick <= candidate.writtenTick &&
        candidate.writtenTick <= anchor.writtenTick
      ) {
        result.push(candidate);
      }
    }
    result.push(anchor);
  }
  return result;
}

function interpolate<T>(
  anchors: readonly T[],
  target: number,
  key: (anchor: T) => number,
  value: (anchor: T) => number,
): number {
  const start = anchors[0]!;
  const end = anchors.at(-1)!;
  if (target <= key(start)) return value(start);
  if (target >= key(end)) return value(end);
  const right = anchors.findIndex((anchor) => key(anchor) >= target);
  const a = anchors[right - 1]!;
  const b = anchors[right]!;
  return value(a) + (value(b) - value(a)) * ((target - key(a)) / (key(b) - key(a)));
}

export function createScoreCursorMap(layout: LayoutSnapshot) {
  const systems = new Map(layout.systems.map((system) => [system.index, system.staffBounds]));
  let previous: MeasureGeometry | undefined;
  const valid = layout.measures.every((measure) => {
    if (measure.sourceAnchors.length < 2 || measure.anchors.length < 2) return false;
    const sameSystem = previous?.systemIndex === measure.systemIndex;
    const ordered =
      !previous ||
      (previous.sourceInterval[1] <= measure.sourceInterval[0] &&
        (!sameSystem || previous.contentRight <= measure.anchors[0]!.x));
    previous = measure;
    return (
      ordered &&
      systems.has(measure.systemIndex) &&
      measure.sourceAnchors.every(
        (anchor, index, list) =>
          Number.isFinite(anchor.sourceBeat) &&
          Number.isFinite(anchor.writtenTick) &&
          (index === 0 ||
            (list[index - 1]!.sourceBeat < anchor.sourceBeat &&
              list[index - 1]!.writtenTick <= anchor.writtenTick)),
      ) &&
      measure.anchors.every(
        (anchor, index, list) =>
          Number.isFinite(anchor.x) &&
          Number.isFinite(anchor.writtenTick) &&
          (index === 0 ||
            (list[index - 1]!.x <= anchor.x && list[index - 1]!.writtenTick < anchor.writtenTick)),
      )
    );
  });

  return (beat: number, version = layout.version) => {
    if (!valid || version !== layout.version || !Number.isFinite(beat)) return null;
    const end = layout.playbackEndAnchor;
    const sourceBeat = Math.max(0, Math.min(beat, end?.sourceBeat ?? Infinity));
    let low = 0;
    let high = layout.measures.length;
    while (low < high) {
      const center = (low + high) >>> 1;
      if (layout.measures[center]!.sourceInterval[1] <= sourceBeat) low = center + 1;
      else high = center;
    }
    const terminal = end && sourceBeat === end.sourceBeat;
    const measure = terminal ? layout.measures[end.measureIndex] : layout.measures[low];
    if (!measure) return null;
    const writtenTick = interpolate(
      measure.sourceAnchors,
      sourceBeat,
      (anchor) => anchor.sourceBeat,
      (anchor) => anchor.writtenTick,
    );
    const x = terminal
      ? end.x
      : interpolate(
          measure.anchors,
          writtenTick,
          (anchor) => anchor.writtenTick,
          (anchor) => anchor.x,
        );
    return {
      sourceBeat,
      x,
      systemIndex: measure.systemIndex,
      layoutVersion: layout.version,
      measureIndex: measure.index,
      bounds: systems.get(measure.systemIndex)!,
    };
  };
}

export interface LayoutInput {
  readonly representation: 'standard' | 'tablature' | 'piano';
  readonly trackId: string;
  readonly preparationRequestId: number;
}

export interface LayoutIdentity extends LayoutInput {
  readonly owner: symbol;
  readonly revision: number;
}

export interface NoteInteractionTarget {
  readonly identity: LayoutIdentity;
  readonly measureIndex: number;
  readonly systemIndex: number;
  readonly fragmentId: string;
  readonly voiceId: number;
  readonly sourceIds: readonly string[];
  readonly bounds: Readonly<ScoreBounds>;
  readonly label: string;
}

export interface RepresentationLayout extends LayoutSnapshot {
  readonly identity: LayoutIdentity;
  readonly viewport: {
    readonly viewBox: readonly [number, number, number, number];
    readonly width: number;
    readonly height: number;
  };
  readonly playbackEndBeat: number;
  readonly interactionTargets: readonly NoteInteractionTarget[];
}

export function matchesLayout(a: LayoutIdentity, b: LayoutIdentity): boolean {
  return (
    a.owner === b.owner &&
    a.revision === b.revision &&
    a.representation === b.representation &&
    a.trackId === b.trackId &&
    a.preparationRequestId === b.preparationRequestId
  );
}

export function createRepresentationLayoutPublisher() {
  const owner = Symbol('notation renderer mount');
  let revision = 0;
  let current: LayoutIdentity | undefined;
  let snapshot: RepresentationLayout | undefined;
  return {
    begin(input: LayoutInput): LayoutIdentity {
      snapshot = undefined;
      current = Object.freeze({ ...input, owner, revision: ++revision });
      return current;
    },
    invalidate() {
      current = undefined;
      snapshot = undefined;
    },
    publish(value: RepresentationLayout): boolean {
      if (!current || value.version !== current.revision || !matchesLayout(value.identity, current))
        return false;
      snapshot = value;
      return true;
    },
    read: () => snapshot,
    isCurrent: (identity: LayoutIdentity) => current !== undefined && matchesLayout(identity, current),
  };
}

function finiteBounds({ left, right, top, bottom }: ScoreBounds): boolean {
  return [left, right, top, bottom].every(Number.isFinite) && left < right && top < bottom;
}

function uniqueIndexes<T extends { index: number }>(entries: readonly T[]) {
  const byIndex = new Map<number, T>();
  const duplicate = new Set<number>();
  for (const entry of entries) {
    if (!Number.isSafeInteger(entry.index) || entry.index < 0) continue;
    if (byIndex.has(entry.index)) duplicate.add(entry.index);
    byIndex.set(entry.index, entry);
  }
  for (const index of duplicate) byIndex.delete(index);
  return byIndex;
}

function usableTiming(measure: MeasureGeometry, endBeat: number): boolean {
  const [start, end] = measure.sourceInterval;
  const [first, last] = measure.playableInterval;
  const [firstTick, lastTick] = measure.writtenRange;
  const { sourceAnchors, anchors } = measure;
  return (
    [start, end, first, last, firstTick, lastTick].every(Number.isFinite) &&
    start >= 0 &&
    start < end &&
    start <= first &&
    first <= last &&
    last <= Math.min(end, endBeat) &&
    firstTick < lastTick &&
    sourceAnchors.length >= 2 &&
    anchors.length >= 2 &&
    sourceAnchors[0]!.sourceBeat <= first &&
    sourceAnchors.at(-1)!.sourceBeat >= last &&
    anchors[0]!.writtenTick <= sourceAnchors[0]!.writtenTick &&
    anchors.at(-1)!.writtenTick >= sourceAnchors.at(-1)!.writtenTick &&
    sourceAnchors.every(
      (a, i) =>
        Number.isFinite(a.sourceBeat) &&
        Number.isFinite(a.writtenTick) &&
        start <= a.sourceBeat &&
        a.sourceBeat <= end &&
        firstTick <= a.writtenTick &&
        a.writtenTick <= lastTick &&
        (i === 0 ||
          (sourceAnchors[i - 1]!.sourceBeat < a.sourceBeat &&
            sourceAnchors[i - 1]!.writtenTick <= a.writtenTick)),
    ) &&
    anchors.every(
      (a, i) =>
        a.measureIndex === measure.index &&
        Number.isFinite(a.x) &&
        Number.isFinite(a.writtenTick) &&
        firstTick <= a.writtenTick &&
        a.writtenTick <= lastTick &&
        (i === 0 || (anchors[i - 1]!.writtenTick < a.writtenTick && anchors[i - 1]!.x <= a.x)),
    )
  );
}

export function createRepresentationLayoutView(
  layout: RepresentationLayout,
  expected: LayoutIdentity,
) {
  if (layout.version !== expected.revision || !matchesLayout(layout.identity, expected))
    return null;
  const { viewBox, width, height } = layout.viewport;
  if (
    ![...viewBox, width, height].every(Number.isFinite) ||
    Math.min(viewBox[2], viewBox[3], width, height) <= 0
  )
    return null;

  const systems = uniqueIndexes(
    layout.systems.filter((system) => finiteBounds(system.staffBounds)),
  );
  const measures = uniqueIndexes(layout.measures);
  const interactionTargets = layout.interactionTargets.filter(
    (target) =>
      matchesLayout(target.identity, expected) &&
      systems.has(target.systemIndex) &&
      measures.get(target.measureIndex)?.systemIndex === target.systemIndex &&
      finiteBounds(target.bounds) &&
      target.fragmentId.length > 0 &&
      target.label.trim().length > 0 &&
      Number.isSafeInteger(target.voiceId) &&
      target.voiceId >= 0 &&
      target.sourceIds.length > 0 &&
      target.sourceIds.every((id) => id.length > 0) &&
      new Set(target.sourceIds).size === target.sourceIds.length,
  );

  const endBeat = layout.playbackEndBeat;
  const candidates = [...measures.values()]
    .filter((m) => systems.has(m.systemIndex) && usableTiming(m, endBeat))
    .sort((a, b) => a.playableInterval[0] - b.playableInterval[0]);
  const coverage: MeasureGeometry[] = [];
  const endXBySystem = new Map<number, number>();
  let furthestEnd = -Infinity;
  for (const [index, measure] of candidates.entries()) {
    const [start, end] = measure.playableInterval;
    const overlaps =
      start < furthestEnd || (candidates[index + 1]?.playableInterval[0] ?? Infinity) < end;
    furthestEnd = Math.max(furthestEnd, end);
    const previousX = endXBySystem.get(measure.systemIndex) ?? -Infinity;
    if (overlaps || measure.anchors[0]!.x < previousX) continue;
    coverage.push(measure);
    endXBySystem.set(measure.systemIndex, measure.anchors.at(-1)!.x);
  }
  const coveredMeasures = new Map(coverage.map((measure) => [measure.index, measure]));

  return {
    interactionTargets,
    locate(beat: number) {
      if (!Number.isFinite(beat) || !Number.isFinite(endBeat) || endBeat < 0) return null;
      const sourceBeat = Math.max(0, Math.min(beat, endBeat));
      const terminal = sourceBeat === endBeat;
      const anchor = layout.playbackEndAnchor;
      let measure: MeasureGeometry | undefined;
      if (terminal) {
        if (!anchor || anchor.sourceBeat !== endBeat || !Number.isFinite(anchor.x)) return null;
        measure = coveredMeasures.get(anchor.measureIndex);
        if (measure?.playableInterval[1] !== endBeat) return null;
      } else {
        let low = 0;
        let high = coverage.length;
        while (low < high) {
          const center = (low + high) >>> 1;
          if (coverage[center]!.playableInterval[1] <= sourceBeat) low = center + 1;
          else high = center;
        }
        measure = coverage[low];
        if (!measure || sourceBeat < measure.playableInterval[0]) return null;
      }

      const writtenTick = interpolate(
        measure.sourceAnchors,
        sourceBeat,
        (a) => a.sourceBeat,
        (a) => a.writtenTick,
      );
      const mappedX = interpolate(
        measure.anchors,
        writtenTick,
        (a) => a.writtenTick,
        (a) => a.x,
      );
      if (
        terminal &&
        (!Number.isFinite(anchor!.writtenTick) ||
          anchor!.writtenTick < writtenTick ||
          anchor!.writtenTick > measure.writtenRange[1] ||
          anchor!.x < mappedX ||
          anchor!.x > measure.anchors.at(-1)!.x)
      )
        return null;
      return {
        sourceBeat,
        x: terminal ? anchor!.x : mappedX,
        systemIndex: measure.systemIndex,
        layoutVersion: layout.version,
        measureIndex: measure.index,
        bounds: systems.get(measure.systemIndex)!.staffBounds,
      };
    },
  };
}

function preimage(points: readonly (readonly [number, number])[], lower: number, upper: number) {
  let first = Infinity;
  let last = -Infinity;
  for (let i = 1; i < points.length; i++) {
    const [a, fa] = points[i - 1]!;
    const [b, fb] = points[i]!;
    if (upper < fa || lower > fb) continue;
    const invert = (value: number) => value === fa ? a : value === fb ? b : a + (b - a) * ((value - fa) / (fb - fa));
    first = Math.min(first, fa === fb ? a : invert(Math.max(fa, lower)));
    last = Math.max(last, fa === fb ? b : invert(Math.min(fb, upper)));
  }
  return first <= last ? [first, last] as const : undefined;
}

/** Invert the bounded score-time mapping without using cursor clamping. */
export function locateInsertionBeat(layout: LayoutSnapshot, x: number, y: number, end: number): number | undefined {
  if (![x, y, end].every(Number.isFinite)) return undefined;
  const measures = uniqueIndexes(layout.measures);
  const candidates = new Set<number>();
  for (const measure of measures.values()) {
    if (x < measure.contentLeft || x > measure.contentRight || y < measure.top || y > measure.bottom) continue;
    if (!usableTiming(measure, end)) continue;
    const [start, finish] = measure.playableInterval;
    if ([...measures.values()].some(other => other !== measure &&
      other.playableInterval[0] < finish && other.playableInterval[1] > start)) return undefined;
    const terminal = layout.playbackEndAnchor;
    const last = finish === end;
    if (last && terminal?.measureIndex === measure.index && x > terminal.x) continue;
    const ticks = preimage(measure.anchors.map(a => [a.writtenTick, a.x]), x, x);
    const beats = ticks && preimage(measure.sourceAnchors.map(a => [a.sourceBeat, a.writtenTick]), ...ticks);
    if (beats) {
      const from = Math.max(start, beats[0]);
      const to = Math.min(finish, beats[1]);
      if (from < to) return undefined;
      if (from === to && (from !== end || (terminal?.measureIndex === measure.index && terminal.sourceBeat === end && terminal.x === x))) {
        candidates.add(from);
      }
    }
    if (last && terminal?.measureIndex === measure.index && terminal.sourceBeat === end &&
      terminal.x === x && terminal.writtenTick >= measure.writtenRange[0] && terminal.writtenTick <= measure.writtenRange[1]) candidates.add(end);
  }
  return candidates.size === 1 ? candidates.values().next().value : undefined;
}
