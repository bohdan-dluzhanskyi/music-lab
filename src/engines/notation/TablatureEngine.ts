import { Annotation, Dot, Formatter, GhostNote, Renderer, TabNote, TabStave, Voice } from 'vexflow';

import type { RenderContext, Tickable } from 'vexflow';

import type { NoteEvent } from '@/core/types/music.types';
import type { FretPosition, InstrumentTuning } from '@/core/types/notation.types';

import type { PreparedScore, ScoreEvent } from '@/core/notation/score';

import { prepareTablatureScore, type TablatureGroup } from '@/core/notation/tablature';

import { NOTATION_LAYOUT } from './constants';
import type { LayoutIdentity, NoteInteractionTarget, RepresentationLayout } from './scoreGeometry';
import { buildTablatureSelectionDiagnostics, memberTargets, type TablatureSelectionDiagnostic } from './selectionTargets';
import { createSingleStaffTimingLayout } from './singleStaffTiming';

export interface TablatureRenderOptions {
  notes: readonly NoteEvent[];
  score: PreparedScore;
  timeSignature: readonly [number, number];
  tuning: InstrumentTuning;
  maxStretch?: number;
  showCents?: boolean;
}

export interface TablatureRenderResult {
  groups: TablatureGroup[];
  unplayableCount: number;
  diagnostics: PreparedScore['diagnostics'];
  timingLayout?: RepresentationLayout;
  selectionTargets?: readonly NoteInteractionTarget[];
  selectionDiagnostics?: readonly TablatureSelectionDiagnostic[];
  renderedMembers: readonly { fragmentId: string; memberSourceIds: readonly string[] }[];
}

type TabMember = { note: NoteEvent; position: Pick<FretPosition, 'string' | 'fret'> };

export function createTablatureMemberNote(event: ScoreEvent, positions: readonly TabMember[]) {
  if (event.isRest || positions.length !== event.sourceNoteIds.length) return undefined;

  const memberSourceIds = positions.map(({ note }) => note.id);
  const positioned = new Set(memberSourceIds);
  if (
    positioned.size !== positions.length ||
    !event.sourceNoteIds.every((id) => positioned.has(id))
  )
    return undefined;

  const note = new TabNote(
    {
      positions: positions.map(({ position }) => ({ str: position.string, fret: position.fret })),
      duration: event.duration,
      dots: event.dots,
    },
    true,
  );
  return { note, memberSourceIds };
}

export class TablatureEngine {
  render(
    container: HTMLDivElement,
    options: TablatureRenderOptions,
    identity?: LayoutIdentity,
  ): TablatureRenderResult {
    container.replaceChildren();
    const renderer = new Renderer(container, Renderer.Backends.SVG);
    const context = renderer.getContext();
    context.setFillStyle(NOTATION_LAYOUT.foreground).setStrokeStyle(NOTATION_LAYOUT.foreground);
    const drawing = this.layoutTablature(options, context, identity);
    renderer.resize(drawing.width, drawing.height);
    for (const { stave, voices } of drawing.measures) {
      stave.setContext(context).draw();
      for (const voice of voices) voice.draw(context, stave);
    }
    const selectionTargets = identity ? drawing.measures.flatMap(({ index, row, events }) =>
      events.flatMap(({ event, note, memberSourceIds }) => note instanceof TabNote && memberSourceIds
        ? memberTargets(identity, index, row, event.id, event.voiceId, memberSourceIds, note.getFretInk())
        : []),
    ) : undefined;
    const { timingLayout } = drawing.result;
    return {
      ...drawing.result,
      timingLayout: timingLayout && { ...timingLayout, interactionTargets: selectionTargets ?? [] },
      selectionTargets,
    };
  }

  layoutTablature(
    options: TablatureRenderOptions,
    context?: RenderContext,
    identity?: LayoutIdentity,
  ) {
    const { score, notes, timeSignature, tuning, maxStretch = 4, showCents = true } = options;
    const { measures, groups, diagnostics, unplayableCount } = prepareTablatureScore(
      score,
      notes,
      tuning,
      maxStretch,
    );

    const layout = NOTATION_LAYOUT;

    // Calculate tablature dimensions.
    const rowHeight = Math.max(layout.staffHeight, tuning.strings.length * 16 + 100);

    const rows = Math.ceil(measures.length / layout.measuresPerRow);

    const width =
      layout.firstMeasureWidth +
      (layout.measuresPerRow - 1) * layout.measureWidth +
      layout.padding * 2;

    const height = rows * rowHeight + layout.padding * 2;

    const hiddenFragments: (readonly string[])[] = [];
    const renderedMembers: TablatureRenderResult['renderedMembers'][number][] = [];

    const drawing = measures.map((measure) => {
      const row = Math.floor(measure.index / layout.measuresPerRow);

      const column = measure.index % layout.measuresPerRow;

      const x =
        layout.padding +
        (column === 0 ? 0 : layout.firstMeasureWidth + (column - 1) * layout.measureWidth);

      const y = layout.padding + row * rowHeight;

      const measureWidth = column === 0 ? layout.firstMeasureWidth : layout.measureWidth;

      // Create a stave with the instrument's string count.
      const stave = new TabStave(x, y, measureWidth, {
        numLines: tuning.strings.length,
      });

      // Add tablature glyph and time signature.
      if (column === 0) {
        stave.addTabGlyph();

        stave.addTimeSignature(`${timeSignature[0]}/${timeSignature[1]}`);
      }

      if (context) stave.setContext(context);
      const events: { event: ScoreEvent; note: Tickable; memberSourceIds?: readonly string[] }[] = [];

      // Convert score events into tablature voices.
      const voices = measure.voices.map(({ segments }) => {
        const voice = new Voice({
          numBeats: timeSignature[0],
          beatValue: timeSignature[1],
        }).setStave(stave);

        const tickables = segments.map(({ event, positions }) => {
          const duration = event.duration;
          const dots = event.dots;

          // Ghosts preserve the formatted interval for rests and unplayable events.
          const drawing = createTablatureMemberNote(event, positions);
          if (!drawing) {
            if (!event.isRest) hiddenFragments.push(event.sourceNoteIds);
            const note = new GhostNote({ duration, dots }).setStave(stave);
            events.push({ event, note });
            return note;
          }

          const { note: tabNote, memberSourceIds } = drawing;
          renderedMembers.push({ fragmentId: event.id, memberSourceIds });

          // Attach rhythmic dots.
          for (let index = 0; index < event.dots; index++) {
            Dot.buildAndAttach([tabNote], {
              all: true,
            });
          }

          // Display microtonal deviations.
          if (showCents && !event.tieFromPrevious) {
            event.notes.forEach((note, index) => {
              const cents = note.pitch.cents;

              if (Math.abs(cents) <= 0.5) {
                return;
              }

              const sign = cents > 0 ? '+' : '';

              tabNote.addModifier(
                new Annotation(`${sign}${cents.toFixed(1)} ct`).setFont('Arial', 10),
                index,
              );
            });
          }

          tabNote.setStave(stave);
          events.push({ event, note: tabNote, memberSourceIds });
          return tabNote;
        });

        voice.addTickables(tickables);

        return voice;
      });

      if (voices.length) {
        const formatter = new Formatter().joinVoices(voices);
        if (context) formatter.formatToStave(voices, stave);
        else
          formatter.format(
            voices,
            stave.getNoteEndX() - stave.getNoteStartX() - TabStave.defaultPadding,
          );
      }
      return { index: measure.index, row, stave, voices, events };
    });

    const timingLayout = identity
      ? createSingleStaffTimingLayout(score, drawing, identity, width, height)
      : undefined;
    return {
      measures: drawing,
      width,
      height,
      timingLayout,
      result: { groups, unplayableCount, diagnostics, renderedMembers, timingLayout,
        selectionDiagnostics: identity ? buildTablatureSelectionDiagnostics(groups, hiddenFragments) : undefined },
    };
  }

  // Remove rendered tablature.
  clear(container: HTMLElement): void {
    container.replaceChildren();
  }
}

export const tablatureEngine = new TablatureEngine();
