import { compareGeneration } from '@/core/provenance/compareGeneration';
import { validateProjectComposition } from '@/core/project/projectValidation';
import { createProjectDocument, parseProjectDocument, serializeProjectDocument } from '@/core/project/projectDocument';
import { createCompositionStorage } from '@/engines/storage/compositionStorage';
import { expect, it } from 'vitest';
import { createGenerationRecord, type GenerationRecordInput } from '@/core/provenance/generationRecord';
import { createNoteSequence } from '@/core/composition/sequence';
import { createComposition } from '@/core/composition/composition';

function fixture(): GenerationRecordInput {
  const sourceNotes = createNoteSequence([355.967478, 447.000001], { durationBeats: 1 / 3 });
  return {
    id: 'record-1', sourceSequenceId: 'sequence-1', generatedAt: '2026-11-29T12:00:00.000Z',
    parameters: {
      generator: 'golden-ratio', algorithmVersion: 1, reference: 220, count: 2,
      foldOctaves: true, period: 8, logisticRate: 3.9, logisticSeed: 0.37,
      classicalPattern: [0, 3, 7], mathematicalWeight: 0.5, quantize: false,
      scale: 'minor', rhythmEnabled: false, rhythmSteps: 16, pulses: 5, rotation: 0,
      durationBeats: 1 / 3, velocity: 0.7, bpm: 89,
    },
    totalBeats: 2 / 3, targetTrackId: 'target', transferTempo: 'keep',
    compositionBpmBefore: 120, compositionBpmAfter: 120,
    sourceNotes,
    targetNotes: sourceNotes.map((note, i) => ({ ...note, id: `target-${i}`, trackId: 'target' })),
  };
}

it('preserves exact original event values and both identifiers', () => {
  const input = fixture();
  const record = createGenerationRecord(input);
  expect(record.events[0]).toEqual({ sourceNoteId: input.sourceNotes[0]!.id, targetNoteId: 'target-0',
    frequency: 355.967478, startBeat: 0, durationBeats: 1 / 3, velocity: 0.7 });
  expect(record.version).toBe(1);
  expect(record.parameters).toEqual(input.parameters);
});

it('keeps a detached snapshot after edits', () => {
  const input = fixture();
  const record = createGenerationRecord(input);
  input.sourceNotes[0]!.pitch.frequency = 440;
  input.targetNotes[0]!.durationBeats = 2;
  expect(record.events[0]!.frequency).toBe(355.967478);
  expect(record.events[0]!.durationBeats).toBe(1 / 3);
  expect(record.parameters.classicalPattern).not.toBe(input.parameters.classicalPattern);
});

it('round trips as JSON without losing numerical values', () => {
  const record = createGenerationRecord(fixture());
  expect(JSON.parse(JSON.stringify(record))).toEqual(record);
});

it('does not require provenance for existing compositions', () => {
  expect(createComposition().provenance).toBeUndefined();
});

it('rejects incomplete mappings', () => {
  expect(() => createGenerationRecord({ ...fixture(), targetNotes: [] })).toThrow(RangeError);
});

it('rejects changed target timing', () => {
  const input = fixture();
  input.targetNotes[0]!.startBeat = 1;
  expect(() => createGenerationRecord(input)).toThrow(RangeError);
});

it('rejects duplicate target identifiers', () => {
  const input = fixture();
  input.targetNotes[1]!.id = input.targetNotes[0]!.id;
  expect(() => createGenerationRecord(input)).toThrow(RangeError);
});

it('rejects incorrect target ownership', () => {
  const input = fixture();
  input.targetNotes[0]!.trackId = 'other';
  expect(() => createGenerationRecord(input)).toThrow(RangeError);
});


it('round trips provenance with deleted historical targets in a v1 project', () => {
  const composition = { ...createComposition(), provenance: [createGenerationRecord(fixture())] };
  const document = createProjectDocument(composition, { referenceFrequency: 440, masterVolume: 0.75 });
  expect(parseProjectDocument(serializeProjectDocument(document))).toEqual({ valid: true, document });
});

it.each(['fibonacci', 'golden-ratio', 'golden-angle', 'spiral-intersections', 'sine', 'harmonics', 'logistic'] as const)('accepts generator %s', generator => {
  const input = fixture();
  const record = createGenerationRecord({ ...input, parameters: { ...input.parameters, generator } });
  expect(validateProjectComposition({ ...createComposition(), provenance: [record] }).valid).toBe(true);
});

it.each([
  ['version', 2], ['id', ''], ['generatedAt', 'invalid'], ['totalBeats', -1],
  ['transferTempo', 'unknown'], ['compositionBpmAfter', 89], ['events', []], ['parameters', null],
])('rejects invalid record field %s', (key, value) => {
  const record = { ...createGenerationRecord(fixture()), [key as string]: value };
  expect(validateProjectComposition({ ...createComposition(), provenance: [record] }).valid).toBe(false);
});

it.each([
  ['algorithmVersion', 2], ['generator', 'unknown'], ['scale', 'constructor'], ['reference', 0],
  ['count', 65], ['period', 0], ['logisticRate', 5], ['logisticSeed', 1], ['classicalPattern', []],
  ['mathematicalWeight', 2], ['quantize', 'true'], ['rhythmSteps', 0], ['pulses', 17],
  ['rotation', 0.5], ['durationBeats', 0], ['velocity', -1], ['bpm', 0],
])('rejects invalid parameter %s', (key, value) => {
  const record = createGenerationRecord(fixture());
  expect(validateProjectComposition({ ...createComposition(), provenance: [{ ...record, parameters: { ...record.parameters, [key as string]: value } }] }).valid).toBe(false);
});

it.each([['frequency', 0], ['startBeat', -1], ['durationBeats', 0], ['velocity', 2], ['sourceNoteId', '']])('rejects invalid event %s', (key, value) => {
  const record = createGenerationRecord(fixture());
  expect(validateProjectComposition({ ...createComposition(), provenance: [{ ...record, events: [{ ...record.events[0], [key as string]: value }] }] }).valid).toBe(false);
});

it('rejects duplicate records', () => {
  const record = createGenerationRecord(fixture());
  expect(validateProjectComposition({ ...createComposition(), provenance: [record, record] }).valid).toBe(false);
});

it('restores valid provenance and backs up invalid provenance verbatim', () => {
  const record = createGenerationRecord(fixture());
  const composition = { ...createComposition(), provenance: [record] };
  const value = { version: 1, state: { composition, selectedTrackId: composition.tracks[0]!.id } };
  const key = 'music-lab-composition-v1';
  const data = new Map([[key, JSON.stringify(value)]]);
  const adapter = createCompositionStorage(() => ({ getItem: name => data.get(name) ?? null, setItem: (name, raw) => { data.set(name, raw); }, removeItem: name => { data.delete(name); } }));
  expect(adapter.getItem(key)).toEqual(value);
  const invalid = JSON.stringify({ ...value, state: { ...value.state, composition: { ...composition, provenance: [{ ...record, version: 2 }] } } });
  data.set(key, invalid);
  expect(adapter.getItem(key)).toBeNull();
  expect(data.get(`${key}-recovery`)).toBe(invalid);
  expect(data.get(key)).toBe(invalid);
});


it('compares original events exactly and ignores tempo changes', () => {
  const input = fixture();
  const record = createGenerationRecord(input);
  const composition = createComposition();
  composition.tracks[0]!.id = input.targetTrackId;
  composition.tracks[0]!.notes = [...input.targetNotes];
  composition.bpm = 150;
  expect(compareGeneration(record, composition).unchanged).toBe(2);
});

it.each(['frequency', 'startBeat', 'durationBeats', 'velocity'] as const)('detects a change in %s', field => {
  const input = fixture();
  const record = createGenerationRecord(input);
  const composition = createComposition();
  composition.tracks[0]!.id = input.targetTrackId;
  composition.tracks[0]!.notes = [...input.targetNotes];
  const note = composition.tracks[0]!.notes[0]!;
  if (field === 'frequency') note.pitch.frequency += 0.000001;
  else note[field] += 0.000001;
  expect(compareGeneration(record, composition).modified).toBe(1);
  expect(compareGeneration(record, composition).unchanged).toBe(1);
});

it('counts deleted and added notes without changing the original record', () => {
  const input = fixture();
  const record = createGenerationRecord(input);
  const composition = createComposition();
  composition.tracks[0]!.id = input.targetTrackId;
  composition.tracks[0]!.notes = [{ ...input.targetNotes[1]!, id: 'new' }, input.targetNotes[1]!];
  const before = JSON.stringify(record);
  expect(compareGeneration(record, composition)).toMatchObject({ deleted: 1, added: 1, unchanged: 1 });
  expect(JSON.stringify(record)).toBe(before);
});

it('retains original events when the target track is deleted', () => {
  const record = createGenerationRecord(fixture());
  expect(compareGeneration(record, createComposition())).toMatchObject({ trackName: null, deleted: 2, added: 0 });
});
