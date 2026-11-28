import { useLayoutEffect, useRef, useState } from 'react';
import { notationEngine, type NotationRenderOptions } from '@/engines/notation/NotationEngine';
import {
  createRepresentationLayoutPublisher,
  createScoreLayoutPublisher,
  type RepresentationLayout,
} from '@/engines/notation/scoreGeometry';
import type { Diagnostic } from '@/core/types/notation.types';

import { registerDrawing, type RegisterRevealLayout } from './scoreRevealCoordinator';
import PlaybackCursor, { type ScoreViewport } from './PlaybackCursor';
import PassivePlaybackCursor from './PassivePlaybackCursor';
import ScoreSelectionOverlay, { type ScoreSelectionLayout } from '../ScoreSelectionOverlay';

import './StaffNotation.scss';

export default function StaffNotation({
  score,
  registerReveal,
  isCurrent,
  trackId,
  preparationRequestId,
  timeSignature,
  clef = 'treble',
  showCents = true,
  piano = false,
  splitMidi,
  zoom = 1,
}: NotationRenderOptions & {
  isCurrent?: () => boolean;
  trackId: string;
  preparationRequestId: number;
  registerReveal: RegisterRevealLayout;
}) {
  const surfaceRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [publisher] = useState(createScoreLayoutPublisher);
  const [timingPublisher] = useState(createRepresentationLayoutPublisher);
  const [timing, setTiming] = useState<RepresentationLayout | null>(null);
  const [selectionLayout, setSelectionLayout] = useState<ScoreSelectionLayout | null>(null);
  const [viewport, setViewport] = useState<ScoreViewport | null>(null);
  const [error, setError] = useState('');
  const [diagnostics, setDiagnostics] = useState<readonly Diagnostic[]>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const surface = surfaceRef.current;
    if (!container || !surface) return;

    let frameId = 0;
    let lastWidth = 0;
    const render = () => {
      const version = publisher.begin();
      const identity = timingPublisher.begin({
        representation: piano ? 'piano' : 'standard',
        trackId,
        preparationRequestId,
      });
      setSelectionLayout(null);
      setTiming(null);
      setViewport(null);
      cancelAnimationFrame(frameId);
      lastWidth = surface.clientWidth;
      frameId = requestAnimationFrame(() => {
        if (isCurrent && !isCurrent()) return;
        try {
          const result = notationEngine.render(
            container,
            {
              score,
              timeSignature,
              clef,
              showCents,
              piano,
              splitMidi,
              zoom,
              availableWidth: lastWidth,
            },
            version,
            identity,
          );
          if (isCurrent && !isCurrent()) return;
          if (result.snapshot && !publisher.publish(version, result.snapshot)) return;
          if (result.timingLayout && timingPublisher.publish(result.timingLayout)) {
            setTiming(result.timingLayout);
          }
          const svg = container.querySelector('svg');
          if (svg) {
            setSelectionLayout({
              identity, targets: result.selectionTargets, sourceDiagnostics: result.diagnostics,
              viewBox: svg.getAttribute('viewBox') ?? '',
              width: svg.width.baseVal.value, height: svg.height.baseVal.value,
            });
          }
          if (result.snapshot && svg) {
            setViewport({
              layout: result.snapshot,
              viewBox: svg.getAttribute('viewBox') ?? '',
              width: svg.width.baseVal.value,
              height: svg.height.baseVal.value,
            });
          }
          setDiagnostics(result.diagnostics);
          setError('');
        } catch (error) {
          notationEngine.clear(container);
          setDiagnostics([]);
          setError(error instanceof Error ? error.message : 'Unable to render notation');
        }
      });
    };

    render();
    const observer = piano
      ? new ResizeObserver(() => {
          if (surface.clientWidth !== lastWidth) render();
        })
      : undefined;
    observer?.observe(surface);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frameId);
      publisher.invalidate();
      timingPublisher.invalidate();
      notationEngine.clear(container);
    };
  }, [
    score,
    timeSignature,
    clef,
    showCents,
    piano,
    splitMidi,
    zoom,
    publisher,
    isCurrent,
    trackId,
    preparationRequestId,
    timingPublisher,
  ]);

  useLayoutEffect(() => {
    const svg = containerRef.current?.querySelector('svg');
    const surface = surfaceRef.current;
    const scoreLayout = piano ? viewport?.layout : timing;
    const identity = selectionLayout?.identity;
    if (!svg || !surface || !scoreLayout || !identity) return;
    return registerDrawing(registerReveal, piano ? 'piano' : 'standard', scoreLayout, svg, surface,
      () => timingPublisher.isCurrent(identity) && (!isCurrent || isCurrent()));
  }, [piano, viewport, timing, selectionLayout, timingPublisher, registerReveal, isCurrent]);

  const outsideRange = diagnostics.filter((diagnostic) => diagnostic.code === 'piano-range').length;
  const invalidVoices = diagnostics.filter(
    (diagnostic) => diagnostic.code === 'invalid-staff-voice',
  ).length;

  return (
    <section
      className="staff-notation"
      ref={surfaceRef}
      aria-label={piano ? 'Piano grand staff' : 'Standard notation'}
    >
      {error && (
        <p className="staff-notation__error" role="alert">
          {error}
        </p>
      )}
      {piano && outsideRange > 0 && (
        <p className="staff-notation__diagnostic" role="status">
          {outsideRange} {outsideRange === 1 ? 'note is' : 'notes are'} outside the piano range
          (A0–C8).
        </p>
      )}
      {piano && invalidVoices > 0 && (
        <p className="staff-notation__diagnostic" role="status">
          {invalidVoices} {invalidVoices === 1 ? 'staff voice was' : 'staff voices were'} replaced
          with rests.
        </p>
      )}
      <div className="staff-notation__stage">
        <div className="staff-notation__selection-surface">
          <div className="staff-notation__canvas" ref={containerRef} />
          {selectionLayout && (
            <ScoreSelectionOverlay
              key={selectionLayout.identity.revision}
              layout={selectionLayout}
              canvas={containerRef}
              isCurrent={() => timingPublisher.isCurrent(selectionLayout.identity) && (!isCurrent || isCurrent())}
            />
          )}
        </div>
        {!piano && timing && <PassivePlaybackCursor layout={timing} />}
        {piano && <PlaybackCursor viewport={viewport} />}
      </div>
    </section>
  );
}
