import {
  createRepresentationLayoutView,
  type LayoutIdentity,
  type RepresentationLayout,
} from '@/engines/notation/scoreGeometry';

export function createPassiveCursorProjection(
  layout: RepresentationLayout,
  current: LayoutIdentity,
) {
  return createRepresentationLayoutView(layout, current)?.locate ?? null;
}
