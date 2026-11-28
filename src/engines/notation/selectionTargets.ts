import type { NoteEvent } from '@/core/types/music.types';
import type { TablatureGroup } from '@/core/notation/tablature';
import { matchesLayout, type LayoutIdentity, type NoteInteractionTarget } from './scoreGeometry';

type Ink = { getX(): number; getY(): number; getW(): number; getH(): number };

export function memberTargets(
  identity: LayoutIdentity, measureIndex: number, systemIndex: number,
  fragmentId: string, voiceId: number, ids: readonly string[], ink: readonly Ink[],
): NoteInteractionTarget[] {
  if (ids.length !== ink.length) return [];
  return ink.flatMap((box, i) => {
    const left = box.getX(), top = box.getY();
    const width = box.getW(), height = box.getH();
    if (![left, top, width, height].every(Number.isFinite) || width <= 0 || height <= 0) return [];
    const id = ids[i]!;
    return [{ identity, measureIndex, systemIndex, fragmentId, voiceId, sourceIds: [id],
      bounds: { left, top, right: left + width, bottom: top + height },
      label: `Source note ${id}`,
    }];
  });
}

export function sourceHits(targets: readonly NoteInteractionTarget[], x: number, y: number) {
  const ids = new Set<string>();
  for (const { bounds, sourceIds } of targets) {
    if (bounds.left <= x && x <= bounds.right && bounds.top <= y && y <= bounds.bottom) {
      for (const id of sourceIds) ids.add(id);
    }
  }
  return [...ids];
}

export function isSelectionKey(key: string) {
  return key === 'Enter' || key === ' ';
}

export interface SelectionAssociation {
  readonly identity: LayoutIdentity;
  readonly association: string;
  readonly sourceIds: readonly string[];
}

export interface TablatureSelectionDiagnostic {
  readonly sourceIds: readonly string[];
  readonly unplayableIds: readonly string[];
}

export function buildTablatureSelectionDiagnostics(
  groups: readonly TablatureGroup[], hiddenFragments: readonly (readonly string[])[],
): TablatureSelectionDiagnostic[] {
  const missingByGroup = groups.map(group => group.notes.flatMap(({ note, position }) => position ? [] : [note.id]));
  const missing = new Set(missingByGroup.flat());
  const unique = new Map<string, TablatureSelectionDiagnostic>();
  for (const ids of [...missingByGroup, ...hiddenFragments]) {
    const sourceIds = [...new Set(ids)];
    if (!sourceIds.length) continue;
    const key = JSON.stringify([...sourceIds].sort());
    if (!unique.has(key)) unique.set(key, { sourceIds, unplayableIds: sourceIds.filter(id => missing.has(id)) });
  }
  return [...unique.values()];
}

export function resolveSelectionCandidates(
  target: SelectionAssociation,
  current: SelectionAssociation | undefined,
  track: { id: string; notes: readonly NoteEvent[] } | undefined,
) {
  if (!current || !track || !matchesLayout(target.identity, current.identity) ||
    target.identity.trackId !== track.id || target.association !== current.association ||
    !target.sourceIds.length || target.sourceIds.length !== current.sourceIds.length) return null;

  const known = new Set(track.notes.map(note => note.id));
  return target.sourceIds.every((id, i) => id === current.sourceIds[i] && known.has(id))
    ? target.sourceIds : null;
}
