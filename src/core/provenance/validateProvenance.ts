import { QUANTIZATION_SCALES } from '@/core/composition/quantization';
import type { ProjectValidationIssue } from '@/core/project/projectValidation';

const generators = ['fibonacci', 'golden-ratio', 'golden-angle', 'spiral-intersections', 'sine', 'harmonics', 'logistic'];
const record = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const range = (v: unknown, min: number, max: number) => finite(v) && v >= min && v <= max;
const integer = (v: unknown, min: number, max: number) => range(v, min, max) && Number.isSafeInteger(v);
const identifier = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

export function validateProvenance(value: unknown, path = 'composition.provenance'): ProjectValidationIssue[] {
  const issues: ProjectValidationIssue[] = [];
  const check = (ok: boolean, field: string, message = 'Invalid provenance value') => {
    if (!ok) issues.push({ path: field, message });
  };
  if (!Array.isArray(value)) return [{ path, message: 'Provenance must be an array' }];
  const ids = new Set<string>();
  const targets = new Set<string>();
  const tracks = new Set<string>();
  const unique = (v: unknown, seen: Set<string>, field: string) => {
    if (!identifier(v) || seen.has(v)) check(false, field, 'Invalid or duplicate identifier');
    else seen.add(v);
  };
  for (const [i, r] of value.entries()) {
    const p = `${path}[${i}]`;
    if (!record(r)) { check(false, p); continue; }
    check(r.version === 1, `${p}.version`, 'Unsupported provenance version');
    unique(r.id, ids, `${p}.id`);
    unique(r.targetTrackId, tracks, `${p}.targetTrackId`);
    check(identifier(r.sourceSequenceId), `${p}.sourceSequenceId`);
    const date = r.generatedAt;
    check(typeof date === 'string' && Number.isFinite(Date.parse(date)) && new Date(date).toISOString() === date, `${p}.generatedAt`);
    check(finite(r.totalBeats) && r.totalBeats >= 0, `${p}.totalBeats`);
    check(r.transferTempo === 'keep' || r.transferTempo === 'generator', `${p}.transferTempo`);
    for (const key of ['compositionBpmBefore', 'compositionBpmAfter']) check(range(r[key], 20, 300), `${p}.${key}`);
    if (r.transferTempo === 'keep') check(r.compositionBpmBefore === r.compositionBpmAfter, `${p}.compositionBpmAfter`);
    const a = r.parameters;
    if (!record(a)) check(false, `${p}.parameters`);
    else {
      const q = `${p}.parameters`;
      check(a.algorithmVersion === 1, `${q}.algorithmVersion`);
      check(typeof a.generator === 'string' && generators.includes(a.generator), `${q}.generator`);
      check(typeof a.scale === 'string' && Object.hasOwn(QUANTIZATION_SCALES, a.scale), `${q}.scale`);
      for (const key of ['foldOctaves', 'quantize', 'rhythmEnabled']) check(typeof a[key] === 'boolean', `${q}.${key}`);
      for (const key of ['reference', 'period', 'durationBeats']) { const n = a[key]; check(finite(n) && n > 0, `${q}.${key}`); }
      check(integer(a.count, 1, 64), `${q}.count`);
      check(finite(a.logisticRate) && a.logisticRate > 0 && a.logisticRate <= 4, `${q}.logisticRate`);
      check(finite(a.logisticSeed) && a.logisticSeed > 0 && a.logisticSeed < 1, `${q}.logisticSeed`);
      check(Array.isArray(a.classicalPattern) && a.classicalPattern.length > 0 && a.classicalPattern.every(finite), `${q}.classicalPattern`);
      for (const key of ['mathematicalWeight', 'velocity']) check(range(a[key], 0, 1), `${q}.${key}`);
      check(integer(a.rhythmSteps, 1, 256), `${q}.rhythmSteps`);
      check(finite(a.rhythmSteps) && integer(a.pulses, 0, a.rhythmSteps), `${q}.pulses`);
      check(Number.isSafeInteger(a.rotation), `${q}.rotation`);
      check(range(a.bpm, 20, 300), `${q}.bpm`);
      if (r.transferTempo === 'generator') check(r.compositionBpmAfter === a.bpm, `${p}.compositionBpmAfter`);
    }
    if (!Array.isArray(r.events) || r.events.length === 0) { check(false, `${p}.events`); continue; }
    const sources = new Set<string>();
    for (const [j, e] of r.events.entries()) {
      const q = `${p}.events[${j}]`;
      if (!record(e)) { check(false, q); continue; }
      unique(e.sourceNoteId, sources, `${q}.sourceNoteId`);
      unique(e.targetNoteId, targets, `${q}.targetNoteId`);
      check(range(e.frequency, 20, 20000), `${q}.frequency`);
      check(finite(e.startBeat) && e.startBeat >= 0, `${q}.startBeat`);
      check(finite(e.durationBeats) && e.durationBeats > 0, `${q}.durationBeats`);
      check(range(e.velocity, 0, 1), `${q}.velocity`);
      check(finite(e.startBeat) && finite(e.durationBeats) && Number.isFinite(e.startBeat + e.durationBeats), q);
    }
  }
  return issues;
}
