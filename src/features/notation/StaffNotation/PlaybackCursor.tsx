import { useMemo } from 'react';
import { createScoreCursorMap, type LayoutSnapshot } from '@/engines/notation/scoreGeometry';
import { useSequencerStore } from '@/stores/sequencer.store';

export interface ScoreViewport {
  layout: LayoutSnapshot;
  viewBox: string;
  width: number;
  height: number;
}

export default function PlaybackCursor({ viewport }: { viewport: ScoreViewport | null }) {
  const position = useSequencerStore(state => state.position);
  const cursorMap = useMemo(() => viewport && createScoreCursorMap(viewport.layout), [viewport]);
  const cursor = cursorMap?.(position);
  if (!cursor || !viewport) return null;
  return (
    <svg className="staff-notation__cursor" aria-hidden="true"
      width={viewport.width} height={viewport.height} viewBox={viewport.viewBox}
      data-layout-version={cursor.layoutVersion} data-source-beat={cursor.sourceBeat}
      data-system={cursor.systemIndex}>
      <line x1={cursor.x} x2={cursor.x} y1={cursor.bounds.top} y2={cursor.bounds.bottom} />
    </svg>
  );
}
