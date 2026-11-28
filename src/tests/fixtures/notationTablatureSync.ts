import type {
  LayoutIdentity,
  MeasureGeometry,
  RepresentationLayout,
} from '@/engines/notation/scoreGeometry';
import { scoreNote } from './pianoGrandStaff';

const bounds = { left: 0, right: 120, top: 10, bottom: 80 };

function measure(index: number, start: number, systemIndex: number): MeasureGeometry {
  return {
    ...bounds,
    index,
    systemIndex,
    sourceInterval: [start, start + 4],
    playableInterval: [start, start + 4],
    writtenRange: [start * 256, (start + 4) * 256],
    contentLeft: 10,
    contentRight: 110,
    anchors: [
      { measureIndex: index, writtenTick: start * 256, x: 10 },
      { measureIndex: index, writtenTick: (start + 4) * 256, x: 110 },
    ],
    sourceAnchors: [
      { sourceBeat: start, writtenTick: start * 256 },
      { sourceBeat: start + 4, writtenTick: (start + 4) * 256 },
    ],
  };
}

export const syncLayoutInput = {
  representation: 'standard',
  trackId: 'sync-track',
  preparationRequestId: 1,
} as const;

export function sparseNotationLayout(identity: LayoutIdentity): RepresentationLayout {
  const first = measure(2, 0, 0);
  const last = measure(7, 8, 1);
  last.playableInterval = [8, 10];
  return {
    identity,
    viewport: { viewBox: [0, 0, 120, 200], width: 240, height: 400 },
    version: identity.revision,
    systems: [0, 1].map((index) => ({ ...bounds, index, staffBounds: bounds })),
    measures: [first, last],
    staffBounds: [bounds, bounds],
    anchors: [...first.anchors, ...last.anchors],
    playbackEndBeat: 10,
    playbackEndAnchor: { measureIndex: 7, writtenTick: 2560, x: 60, sourceBeat: 10 },
    interactionTargets: [
      {
        identity,
        measureIndex: 2,
        systemIndex: 0,
        fragmentId: 'chord-fragment',
        voiceId: 0,
        sourceIds: ['upper', 'lower'],
        bounds,
        label: 'Chord members',
      },
    ],
  };
}

export function notationSyncNotes() {
  const track = syncLayoutInput.trackId;
  return [
    scoreNote('upper', 0, 1, 659.255, track),
    scoreNote('lower', 0, 1, 440, track),
    scoreNote('unison', 0, 1, 440, track),
    scoreNote('voice', 0, 2, 523.251, track),
    scoreNote('microtone', 2.1, 0.45, 355.967478, track),
    scoreNote('unplayable', 4, 1, 22, track),
    scoreNote('tied', 11, 2, 440, track),
  ];
}

export const syncFixtureCases = {
  G: {
    lengthBeats: 13.5,
    meter: [4, 4] as const,
    exactBeat: 0,
    approximateBeat: 2.1,
    emptyBeat: 9,
    terminalBeat: 13.5,
    notes: notationSyncNotes().filter(({ id }) => id !== 'tied'),
  },
  S: { chordIds: ['upper', 'lower', 'unison'], simultaneousVoice: 'voice', tieId: 'tied' },
  D: { diagnosticAssociations: [['unplayable'], ['upper', 'lower']], omittedId: 'unplayable' },
  N: { widths: [850, 1440], missingInterval: [4, 8], finalMeasureIndex: 7 },
  P: { observationSeconds: 10 },
  A: {
    leadTrack: 'sync-track',
    alternateTrack: 'sync-bass',
    notes: [scoreNote('audible-bass', 0, 4, 110, 'sync-bass')],
  },
} as const;
