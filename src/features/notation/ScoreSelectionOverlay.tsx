import { useCallback, useMemo, useState, type RefObject } from 'react';
import { useCompositionStore } from '@/stores/composition.store';
import type { Diagnostic } from '@/core/types/notation.types';
import type { LayoutIdentity, NoteInteractionTarget } from '@/engines/notation/scoreGeometry';
import {
  isSelectionKey,
  resolveSelectionCandidates,
  sourceHits,
  type SelectionAssociation,
  type TablatureSelectionDiagnostic,
} from '@/engines/notation/selectionTargets';
import './ScoreSelectionOverlay.scss';

export interface ScoreSelectionLayout {
  identity: LayoutIdentity;
  width: number;
  height: number;
  viewBox: string;
  targets: readonly NoteInteractionTarget[];
  diagnostics?: readonly TablatureSelectionDiagnostic[];
  sourceDiagnostics?: readonly Diagnostic[];
}

type Intent =
  | { kind: 'member'; index: number }
  | { kind: 'point'; x: number; y: number }
  | { kind: 'diagnostic'; index: number };

interface Choice {
  target: SelectionAssociation;
  intent: Intent;
  origin: HTMLElement | SVGElement;
  left: number;
  top: number;
}

export default function ScoreSelectionOverlay({
  layout, isCurrent, canvas,
}: {
  layout: ScoreSelectionLayout;
  isCurrent: () => boolean;
  canvas: RefObject<HTMLDivElement | null>;
}) {
  const selected = useCompositionStore(state => state.selectedNoteId);
  const track = useCompositionStore(state => state.composition.tracks.find(t => t.id === layout.identity.trackId));
  const [choice, setChoice] = useState<Choice | null>(null);
  const { targets, diagnostics = [], identity } = layout;
  const notes = useMemo(() => new Map(track?.notes.map((note, index) => [note.id, { note, index }])), [track?.notes]);
  const represented = selected && targets.some(target => target.sourceIds.includes(selected));
  const available = selected && notes.has(selected);
  const unavailableDiagnostic = selected && layout.sourceDiagnostics?.find(
    diagnostic => diagnostic.code !== 'timing-approximation' && diagnostic.scope.sourceNoteIds.includes(selected),
  );
  const unavailableTab = selected && diagnostics.find(diagnostic => diagnostic.sourceIds.includes(selected));
  const focusFirstChoice = useCallback((node: HTMLButtonElement | null) => {
    node?.focus({ preventScroll: true });
  }, []);
  function noteLabel(id: string) {
    const entry = notes.get(id);
    if (!entry) return id;
    const { note, index } = entry;
    return `${note.pitch.note}${note.pitch.octave}, beat ${note.startBeat}, note ${index + 1}`;
  }

  function currentAssociation(intent: Intent): SelectionAssociation | undefined {
    const sourceIds = intent.kind === 'point'
      ? sourceHits(targets, intent.x, intent.y)
      : (intent.kind === 'diagnostic' ? diagnostics[intent.index] : targets[intent.index])?.sourceIds;
    if (!sourceIds?.length) return undefined;
    const association = intent.kind === 'point'
      ? `point:${intent.x}:${intent.y}` : `${intent.kind}:${intent.index}`;
    // Group options follow source onset, then the stable renderer/member order.
    return { identity, association, sourceIds: [...sourceIds].sort((a, b) =>
      (notes.get(a)?.note.startBeat ?? Infinity) - (notes.get(b)?.note.startBeat ?? Infinity)) };
  }

  function validate(target: SelectionAssociation, intent: Intent) {
    if (!isCurrent()) return null;
    const state = useCompositionStore.getState();
    const liveTrack = state.composition.tracks.find(t => t.id === state.selectedTrackId)
      ?? state.composition.tracks[0];
    return resolveSelectionCandidates(target, currentAssociation(intent), liveTrack);
  }

  function begin(intent: Intent, origin: HTMLElement | SVGElement) {
    const target = currentAssociation(intent);
    if (!target) return;
    const ids = validate(target, intent);
    if (!ids) return;
    if (ids.length === 1) {
      setChoice(null);
      useCompositionStore.getState().selectNote(ids[0]!);
      return;
    }
    const rect = origin.getBoundingClientRect();
    setChoice({ target, intent, origin, left: Math.max(8, Math.min(rect.left, innerWidth - 240)),
      top: Math.max(8, Math.min(rect.bottom + 4, innerHeight - 160)) });
  }

  function choose(id?: string) {
    if (!choice) return;
    const valid = validate(choice.target, choice.intent);
    setChoice(null);
    if (!valid) return;
    if (choice.origin.isConnected) choice.origin.focus({ preventScroll: true });
    if (id && valid.includes(id)) useCompositionStore.getState().selectNote(id);
  }

  return (
    <>
      <svg className="score-selection__ink" width={layout.width} height={layout.height}
        viewBox={layout.viewBox} aria-label="Selectable score notes">
        {targets.map(({ bounds, sourceIds, fragmentId }, index) => (
          <rect key={`${fragmentId}:${index}`} x={bounds.left} y={bounds.top}
            width={bounds.right-bounds.left} height={bounds.bottom-bounds.top}
            role="button" tabIndex={0} aria-label={sourceIds.map(noteLabel).join(', ')}
            aria-pressed={Boolean(selected && sourceIds.includes(selected))}
            data-source-id={sourceIds[0]} data-fragment-id={fragmentId}
            onPointerDown={event => {
              if (event.button !== 0) return;
              event.preventDefault();
              if (!isCurrent()) return;
              const svg = canvas.current?.querySelector('svg');
              const transform = svg?.getScreenCTM();
              if (!svg?.isConnected || !transform || document.elementFromPoint(event.clientX, event.clientY) !== event.currentTarget) return;
              const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse());
              if (!Number.isFinite(x) || !Number.isFinite(y)) return;
              event.currentTarget.focus({ preventScroll: true });
              begin({kind: 'point', x, y}, event.currentTarget);
            }}
            onClick={event => {
              // Assistive technology may activate without generating a pointer event.
              if (event.detail === 0) begin({kind: 'member', index}, event.currentTarget);
            }}
            onKeyDown={event => {
              if (!isSelectionKey(event.key)) return;
              event.preventDefault();
              begin({kind: 'member', index}, event.currentTarget);
            }}
          />
        ))}
      </svg>
      <div className="score-selection__status" role="status">
        {available && !represented && (
          <>
            Selected note is unavailable in this representation.
            {unavailableDiagnostic && ` ${unavailableDiagnostic.message}`}
            {unavailableTab && (unavailableTab.unplayableIds.includes(selected)
              ? ' No playable fret position.' : ' The tablature fragment is hidden.')}
          </>
        )}
      </div>
      {diagnostics.length > 0 && (
        <div className="score-selection__diagnostics" aria-label="Unavailable tablature positions">
          {diagnostics.map(({ sourceIds, unplayableIds }, index) => (
            <div key={index}>
              <button type="button" data-diagnostic-id={sourceIds.join(',')}
                onClick={event => begin({kind: 'diagnostic', index}, event.currentTarget)}>
                {sourceIds.length === 1 ? `Select ${noteLabel(sourceIds[0]!)}` : 'Choose source note'}
              </button>
              <span>{unplayableIds.map(noteLabel).join(', ')}{unplayableIds.length > 0 && ' · No playable fret position'}</span>
              {sourceIds.some(id => !unplayableIds.includes(id)) && (
                <span>
                  {' · Fragment hidden: '}{sourceIds.filter(id => !unplayableIds.includes(id)).map(noteLabel).join(', ')}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {choice && (
        <div className="score-selection__chooser" role="group" aria-label="Choose a source note"
          style={{ left: choice.left, top: choice.top }}
          onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); choose(); } }}>
          {choice.target.sourceIds.map((id, index) => (
            <button key={id} type="button" data-choice-source-id={id}
              ref={index === 0 ? focusFirstChoice : undefined}
              onClick={() => choose(id)}>
              {noteLabel(id)}
            </button>
          ))}
          <button type="button" onClick={() => choose()}>Cancel</button>
        </div>
      )}
    </>
  );
}
