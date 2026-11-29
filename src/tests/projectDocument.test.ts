import { describe, expect, it } from 'vitest';

import {
  createComposition,
  createCompositionNote,
  getScheduledNotes,
} from '@/core/composition/composition';

import {
  createProjectDocument,
  serializeProjectDocument,
} from '@/core/project/projectDocument';

import {
  PROJECT_FORMAT,
  PROJECT_FORMAT_VERSION,
  PROJECT_FILE_EXTENSION,
  type ProjectSettings,
} from '@/core/types/project.types';

const settings: ProjectSettings = {
  referenceFrequency: 440,
  masterVolume: 0.75,
};

function createFixture() {
  const composition = createComposition();

  composition.name = 'Mathematical Experiment';
  composition.bpm = 89;
  composition.timeSignature = [7, 8];

  const track = composition.tracks[0]!;

  track.notes = [
    createCompositionNote(
      track.id,
      355.967478,
      0.1375,
      1 / 3,
      0.63,
    ),
    createCompositionNote(
      track.id,
      447.000001,
      2.125,
      0.875,
      0.81,
    ),
  ];

  return composition;
}

describe('Project document', () => {
  it('creates a versioned Music Lab document', () => {
    const composition = createFixture();

    const document = createProjectDocument(
      composition,
      settings,
    );

    expect(document.format).toBe(PROJECT_FORMAT);

    expect(document.version).toBe(
      PROJECT_FORMAT_VERSION,
    );

    expect(PROJECT_FILE_EXTENSION).toBe('.musiclab');

    expect(document.composition).toEqual(composition);

    expect(document.settings).toEqual(settings);
  });

  it('preserves exact musical values', () => {
    const composition = createFixture();

    const document = createProjectDocument(
      composition,
      settings,
    );

    const json = serializeProjectDocument(document);
    const restored = JSON.parse(json);

    expect(restored).toEqual(document);

    const notes = restored.composition.tracks[0].notes;

    expect(notes[0].pitch.frequency).toBe(355.967478);

    expect(notes[0].startBeat).toBe(0.1375);

    expect(notes[0].durationBeats).toBe(1 / 3);

    expect(notes[0].velocity).toBe(0.63);

    expect(notes[1].pitch.frequency).toBe(447.000001);
  });

  it('preserves composition, track and note identifiers', () => {
    const composition = createFixture();

    const document = createProjectDocument(
      composition,
      settings,
    );

    const restored = JSON.parse(
      serializeProjectDocument(document),
    );

    expect(restored.composition.id).toBe(
      composition.id,
    );

    expect(restored.composition.tracks[0].id).toBe(
      composition.tracks[0]!.id,
    );

    expect(
      restored.composition.tracks[0].notes.map(
        (note: { id: string }) => note.id,
      ),
    ).toEqual(
      composition.tracks[0]!.notes.map(
        (note) => note.id,
      ),
    );
  });

  it('creates an independent composition snapshot', () => {
    const composition = createFixture();

    const document = createProjectDocument(
      composition,
      settings,
    );

    const originalName = composition.name;

    const originalFrequency =
      composition.tracks[0]!.notes[0]!.pitch.frequency;

    composition.name = 'Changed Composition';

    composition.tracks[0]!.notes[0]!.pitch.frequency =
      880;

    expect(document.composition.name).toBe(
      originalName,
    );

    expect(
      document.composition.tracks[0]!.notes[0]!.pitch
        .frequency,
    ).toBe(originalFrequency);
  });

  it('creates an independent settings snapshot', () => {
    const composition = createFixture();

    const sourceSettings = {
      referenceFrequency: 432,
      masterVolume: 0.5,
    };

    const document = createProjectDocument(
      composition,
      sourceSettings,
    );

    sourceSettings.referenceFrequency = 440;
    sourceSettings.masterVolume = 1;

    expect(document.settings.referenceFrequency).toBe(
      432,
    );

    expect(document.settings.masterVolume).toBe(0.5);
  });

  it('does not change the audio schedule', () => {
    const composition = createFixture();

    const originalSchedule =
      getScheduledNotes(composition);

    const document = createProjectDocument(
      composition,
      settings,
    );

    const restored = JSON.parse(
      serializeProjectDocument(document),
    );

    expect(
      getScheduledNotes(restored.composition),
    ).toEqual(originalSchedule);
  });

  it('preserves track synthesis settings', () => {
    const composition = createFixture();

    const track = composition.tracks[0]!;

    track.synth.waveform = 'triangle';
    track.synth.mode = 'additive';
    track.synth.harmonicCount = 12;

    track.synth.envelope = {
      attack: 0.05,
      decay: 0.3,
      sustain: 0.7,
      release: 0.8,
    };

    const document = createProjectDocument(
      composition,
      settings,
    );

    const restored = JSON.parse(
      serializeProjectDocument(document),
    );

    expect(
      restored.composition.tracks[0].synth,
    ).toEqual(track.synth);
  });

  it('does not include transient application state', () => {
    const document = createProjectDocument(
      createFixture(),
      settings,
    );

    expect(Object.keys(document)).toEqual([
      'format',
      'version',
      'composition',
      'settings',
    ]);

    expect(document).not.toHaveProperty('past');
    expect(document).not.toHaveProperty('future');

    expect(document).not.toHaveProperty(
      'selectedNoteId',
    );

    expect(document).not.toHaveProperty(
      'playbackStatus',
    );
  });

  it.each([NaN, Infinity, -Infinity])(
    'rejects non-finite musical values: %s',
    (frequency) => {
      const composition = createFixture();

      composition.tracks[0]!.notes[0]!.pitch.frequency =
        frequency;

      const document = createProjectDocument(
        composition,
        settings,
      );

      expect(() =>
        serializeProjectDocument(document),
      ).toThrow(RangeError);
    },
  );
});