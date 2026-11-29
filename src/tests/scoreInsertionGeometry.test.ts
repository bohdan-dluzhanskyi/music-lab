import { expect, it } from 'vitest';
import { locateInsertionBeat, createRepresentationLayoutPublisher } from '@/engines/notation/scoreGeometry';
import { sparseNotationLayout, syncLayoutInput } from './fixtures/notationTablatureSync';

it('resolves a unique beat, rejects overlapping time coverage and refuses partial padding', () => {
  const layout = sparseNotationLayout(createRepresentationLayoutPublisher().begin(syncLayoutInput));
  const first = layout.measures[0]!;
  const last = { ...layout.measures[1]!, top: 90, bottom: 150 };
  const score = { ...layout, measures: [first, last] };
  expect(locateInsertionBeat(score, 60, 40, 10)).toBe(2);
  expect(locateInsertionBeat(score, 60, 100, 10)).toBe(10);
  expect(locateInsertionBeat(score, 85, 100, 10)).toBeUndefined();
  expect(locateInsertionBeat(score, 60, 85, 10)).toBeUndefined();
  const flat = { ...first, anchors: first.anchors.map(anchor => ({...anchor, x: 60})) };
  expect(locateInsertionBeat({...score, measures:[flat, last]}, 60, 40, 10)).toBeUndefined();
});

it('accepts a shared boundary once and clips a plateau to the playable extent', () => {
  const layout = sparseNotationLayout(createRepresentationLayoutPublisher().begin(syncLayoutInput));
  const first = layout.measures[0]!;
  const next = { ...first, index: 3, left:110, right:220, contentLeft:110, contentRight:210,
    playableInterval:[4,8] as const, sourceInterval:[4,8] as const, writtenRange:[1024,2048] as const,
    anchors:[{measureIndex:3,writtenTick:1024,x:110},{measureIndex:3,writtenTick:2048,x:210}],
    sourceAnchors:[{sourceBeat:4,writtenTick:1024},{sourceBeat:8,writtenTick:2048}],
  };
  expect(locateInsertionBeat({...layout, measures:[first,next]}, 110, 35, 10)).toBe(4);
  const padded = {...first, playableInterval:[0,2] as const, anchors:[
    {measureIndex:first.index,writtenTick:0,x:10},
    {measureIndex:first.index,writtenTick:512,x:60},
    {measureIndex:first.index,writtenTick:1024,x:60},
  ]};
  expect(locateInsertionBeat({...layout, measures:[padded], playbackEndAnchor:{
    measureIndex:first.index, sourceBeat:2, writtenTick:512, x:60,
  }}, 60, 35, 2)).toBe(2);
});
