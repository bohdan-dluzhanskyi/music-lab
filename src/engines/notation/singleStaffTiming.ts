import type { Stave, Tickable } from 'vexflow';
import type { Measure } from '@/core/types/notation.types';
import type { PreparedScore, ScoreEvent } from '@/core/notation/score';
import {
  monotoneSourceAnchors,
  type LayoutIdentity,
  type MeasureGeometry,
  type RepresentationLayout,
  type SourceAnchor,
} from './scoreGeometry';

export interface TimedStaffMeasure {
  index: number;
  row: number;
  stave: Stave;
  events: readonly { event: ScoreEvent; note: Tickable }[];
}

function getMeasureTiming(
  measure: Measure<ScoreEvent>,
  drawing: TimedStaffMeasure,
  onsets: PreparedScore['onsetGroups'],
): MeasureGeometry {
  const { stave, events, row } = drawing;
  const [start, end] = measure.writtenRange;
  const [sourceStart, sourceEnd] = measure.sourceInterval;
  const contentLeft = stave.getNoteStartX();
  const contentRight = stave.getNoteEndX();
  const written = new Map([
    [start, contentLeft],
    [end, contentRight],
  ]);
  const optional: SourceAnchor[] = [];
  let complete = true;
  for (const { event, note } of events) {
    const x = note.getAbsoluteX() - (note.isCenterAligned() ? note.getCenterXShift() : 0);
    if (Number.isFinite(x) && contentLeft <= x && x <= contentRight)
      written.set(event.startTick, x);
    else complete = false;
    if (!event.tieToNext) {
      for (const source of event.notes) {
        optional.push({
          sourceBeat: source.startBeat + source.durationBeats,
          writtenTick: event.startTick + event.durationTicks,
        });
      }
    }
  }
  const required: SourceAnchor[] = [{ sourceBeat: sourceStart, writtenTick: start }];
  for (const group of onsets) {
    required.push({ sourceBeat: group.sourceOnsetBeat, writtenTick: group.writtenOnsetTick });
  }
  if (measure.writtenPlaybackCutoff !== null && measure.playableInterval[1] < sourceEnd) {
    required.push({
      sourceBeat: measure.playableInterval[1],
      writtenTick: measure.writtenPlaybackCutoff,
    });
  }
  required.push({ sourceBeat: sourceEnd, writtenTick: end });
  return {
    index: measure.index,
    systemIndex: row,
    sourceInterval: measure.sourceInterval,
    playableInterval: measure.playableInterval,
    writtenRange: measure.writtenRange,
    contentLeft,
    contentRight,
    left: stave.getX(),
    right: stave.getX() + stave.getWidth(),
    top: stave.getYForLine(0),
    bottom: stave.getBottomLineY(),
    anchors: complete
      ? [...written]
          .sort(([a], [b]) => a - b)
          .map(([writtenTick, x]) => ({ measureIndex: measure.index, writtenTick, x }))
      : [],
    sourceAnchors: monotoneSourceAnchors(required, optional),
  };
}

export function createSingleStaffTimingLayout(
  score: PreparedScore,
  drawing: readonly TimedStaffMeasure[],
  identity: LayoutIdentity,
  width: number,
  height: number,
): RepresentationLayout {
  const byIndex = new Map(score.measures.map((measure) => [measure.index, measure]));
  const drawingByIndex = new Map(drawing.map((measure) => [measure.index, measure]));
  const byOnsetMeasure = new Map<number, PreparedScore['onsetGroups'][number][]>();
  let cursor = 0;
  for (const group of score.onsetGroups) {
    while (
      score.measures[cursor] &&
      group.sourceOnsetBeat >= score.measures[cursor]!.sourceInterval[1]
    )
      cursor++;
    const measure = score.measures[cursor];
    if (!measure || group.sourceOnsetBeat < measure.sourceInterval[0]) continue;
    const groups = byOnsetMeasure.get(measure.index) ?? [];
    groups.push(group);
    byOnsetMeasure.set(measure.index, groups);
  }

  const measures = [...byIndex.values()].flatMap((measure) => {
    const view = drawingByIndex.get(measure.index);
    return view ? [getMeasureTiming(measure, view, byOnsetMeasure.get(measure.index) ?? [])] : [];
  });
  const systemsByIndex = new Map<number, RepresentationLayout['systems'][number]>();
  for (const measure of measures) {
    const current = systemsByIndex.get(measure.systemIndex);
    const bounds = {
      left: current ? Math.min(current.left, measure.left) : measure.left,
      right: current ? Math.max(current.right, measure.right) : measure.right,
      top: current ? Math.min(current.top, measure.top) : measure.top,
      bottom: current ? Math.max(current.bottom, measure.bottom) : measure.bottom,
    };
    systemsByIndex.set(measure.systemIndex, {
      ...bounds,
      index: measure.systemIndex,
      staffBounds: bounds,
    });
  }
  const systems = [...systemsByIndex.values()];
  const last = score.measures.at(-1);
  const playbackEndBeat = last?.playableInterval[1] ?? 0;
  const terminal = measures.find((measure) => measure.index === last?.index);
  const anchor = terminal?.anchors.find((item) => item.writtenTick === last?.writtenPlaybackCutoff);

  return {
    identity,
    version: identity.revision,
    viewport: { viewBox: [0, 0, width, height], width, height },
    measures,
    systems,
    staffBounds: systems.map((system) => system.staffBounds),
    anchors: measures.flatMap((measure) => measure.anchors),
    playbackEndBeat,
    playbackEndAnchor: anchor ? { ...anchor, sourceBeat: playbackEndBeat } : null,
    interactionTargets: [],
  };
}
