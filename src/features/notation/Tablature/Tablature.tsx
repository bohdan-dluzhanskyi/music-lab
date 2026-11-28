import { useLayoutEffect, useMemo, useRef, useState } from 'react';

import {
  tablatureEngine,
  type TablatureRenderOptions,
  type TablatureRenderResult,
} from '@/engines/notation/TablatureEngine';

import { createRepresentationLayoutPublisher } from '@/engines/notation/scoreGeometry';
import { registerDrawing, type RegisterRevealLayout } from '../StaffNotation/scoreRevealCoordinator';
import PassivePlaybackCursor from '../StaffNotation/PassivePlaybackCursor';
import ScoreSelectionOverlay, { type ScoreSelectionLayout } from '../ScoreSelectionOverlay';

import './Tablature.scss';

type TablatureProps = TablatureRenderOptions & {
  registerReveal: RegisterRevealLayout;
  isCurrent?: () => boolean;
  trackId: string;
  preparationRequestId: number;
};

export default function Tablature({
  registerReveal,
  notes,
  score,
  isCurrent,
  trackId,
  preparationRequestId,
  timeSignature,
  tuning,
  maxStretch = 4,
  showCents = true,
}: TablatureProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [error, setError] = useState('');

  const [publisher] = useState(createRepresentationLayoutPublisher);
  const input = useMemo(
    () => ({
      notes,
      score,
      timeSignature,
      tuning,
      maxStretch,
      showCents,
      trackId,
      preparationRequestId,
      isCurrent,
    }),
    [
      notes,
      score,
      timeSignature,
      tuning,
      maxStretch,
      showCents,
      trackId,
      preparationRequestId,
      isCurrent,
    ],
  );
  const [publication, setPublication] = useState<{
    input: typeof input;
    result: TablatureRenderResult;
    selection?: ScoreSelectionLayout;
  } | null>(null);
  const result = publication?.input === input ? publication.result : null;

  const [showAlternatives, setShowAlternatives] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const identity = publisher.begin({
      representation: 'tablature',
      trackId: input.trackId,
      preparationRequestId: input.preparationRequestId,
    });
    const frameId = requestAnimationFrame(() => {
      if (input.isCurrent && !input.isCurrent()) return;
      try {
        const rendered = tablatureEngine.render(container, input, identity);
        if (input.isCurrent && !input.isCurrent()) return;
        if (rendered.timingLayout && !publisher.publish(rendered.timingLayout)) return;
        const svg = container.querySelector('svg');
        const selection = svg && rendered.selectionTargets ? {
          identity, targets: rendered.selectionTargets, diagnostics: rendered.selectionDiagnostics,
          sourceDiagnostics: rendered.diagnostics,
          viewBox: svg.getAttribute('viewBox') ?? '',
          width: svg.width.baseVal.value, height: svg.height.baseVal.value,
        } : undefined;
        setPublication({ input, result: rendered, selection });
        setError('');
      } catch (error) {
        tablatureEngine.clear(container);

        setPublication(null);

        setError(error instanceof Error ? error.message : 'Unable to render tablature');
      }
    });

    return () => {
      cancelAnimationFrame(frameId);
      publisher.invalidate();
      tablatureEngine.clear(container);
    };
  }, [input, publisher]);

  useLayoutEffect(() => {
    const svg = containerRef.current?.querySelector('svg');
    const scrollport = svg?.closest<HTMLElement>('.tablature__viewport');
    const timing = result?.timingLayout;
    if (!svg || !scrollport || !timing) return;
    return registerDrawing(registerReveal, 'tablature', timing, svg, scrollport,
      () => publisher.isCurrent(timing.identity) && (!isCurrent || isCurrent()));
  }, [result, publisher, registerReveal, isCurrent]);

  return (
    <section className="tablature">
      <header className="tablature__header">
        <span>{tuning.name}</span>

        <span>{tuning.strings.length} strings</span>

        <span>{tuning.maxFret} frets</span>

        <button type="button" onClick={() => setShowAlternatives((value) => !value)}>
          {showAlternatives ? 'Hide fingerings' : 'Show fingerings'}
        </button>
      </header>

      {error && (
        <p className="tablature__error" role="alert">
          {error}
        </p>
      )}

      {Boolean(result?.unplayableCount) && (
        <p className="tablature__warning" role="status">
          {result?.unplayableCount} notes cannot be played with the selected tuning and fingering
          constraints.
        </p>
      )}

      <div className="tablature__viewport">
        <div className="tablature__stage">
          <div className="tablature__canvas" ref={containerRef} />
          {result?.timingLayout && <PassivePlaybackCursor layout={result.timingLayout} />}
          {result && publication?.selection && (
            <ScoreSelectionOverlay key={publication.selection.identity.revision}
              layout={publication.selection} canvas={containerRef}
              isCurrent={() => !!publication.selection && publisher.isCurrent(publication.selection.identity) && (!isCurrent || isCurrent())}
            />
          )}
        </div>
      </div>

      {showAlternatives && result && (
        <div className="tablature__fingerings">
          {result.groups.map((group) => (
            <details key={group.startBeat}>
              <summary>
                Beat {group.startBeat + 1}
                {' — '}
                {group.alternatives.length} available positions
              </summary>

              {!group.playable && <p>No valid fingering found.</p>}

              {group.alternatives.map((alternative, index) => (
                <div className="tablature__alternative" key={index}>
                  <span>#{index + 1}</span>

                  <span>
                    {alternative.notes
                      .map(({ position }) =>
                        position ? `S${position.string}:${position.fret}` : '—',
                      )
                      .join(' / ')}
                  </span>

                  <span>Cost: {alternative.cost.toFixed(2)}</span>
                </div>
              ))}
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
