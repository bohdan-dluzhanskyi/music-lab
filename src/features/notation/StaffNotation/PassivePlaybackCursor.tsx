import { useMemo } from 'react';
import type { RepresentationLayout } from '@/engines/notation/scoreGeometry';
import { useSequencerStore } from '@/stores/sequencer.store';
import { createPassiveCursorProjection } from './passiveCursorProjection';
import './PassivePlaybackCursor.scss';

export default function PassivePlaybackCursor({ layout }: { layout: RepresentationLayout }) {
  const beat = useSequencerStore((state) => state.position);
  const project = useMemo(() => createPassiveCursorProjection(layout, layout.identity), [layout]);
  const cursor = project?.(beat);
  if (!cursor) return null;

  const { x, bounds } = cursor;
  const { width, height, viewBox } = layout.viewport;
  return (
    <svg
      className="notation-passive-cursor"
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={viewBox.join(' ')}
      data-cursor-view={layout.identity.representation}
      data-source-beat={cursor.sourceBeat}
      data-system={cursor.systemIndex}
      data-layout-version={cursor.layoutVersion}
      data-track-id={layout.identity.trackId}
    >
      <line x1={x} x2={x} y1={bounds.top} y2={bounds.bottom} />
    </svg>
  );
}
