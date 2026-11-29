import { describe, expect, it } from 'vitest';

import {
  validateProjectEnvelope,
  validateProjectComposition,
  validateProjectDocument,
} from '@/core/project/projectValidation';

import {
  createProjectDocument,
  parseProjectDocument,
  serializeProjectDocument,
} from '@/core/project/projectDocument';

import {
  createComposition,
  createCompositionNote,
  createTrack,
} from '@/core/composition/composition';

function createFixture() {
  return createProjectDocument(
    createComposition(),
    {
      referenceFrequency: 440,
      masterVolume: 0.75,
    },
  );
}

function createCompositionFixture() {
  const composition = createComposition();
  const track = composition.tracks[0]!;

  track.notes.push(
    createCompositionNote(
      track.id,
      447.000001,
      0.1375,
      1 / 3,
      0.63,
    ),
  );

  return composition;
}

function expectInvalidPath(
  value: unknown,
  path: string,
): void {
  const result =
    validateProjectComposition(value);

  expect(result.valid).toBe(false);

  if (!result.valid) {
    expect(
      result.issues.some(
        (issue) => issue.path === path,
      ),
    ).toBe(true);
  }
}

describe('Project envelope validation', () => {
  it('accepts a valid project envelope', () => {
    expect(
      validateProjectEnvelope(createFixture()),
    ).toEqual({ valid: true });
  });

  it.each([null, undefined, [], 42, 'project'])(
    'rejects invalid root: %s',
    (value) => {
      expect(
        validateProjectEnvelope(value).valid,
      ).toBe(false);
    },
  );

  it('rejects an unknown format', () => {
    expect(
      validateProjectEnvelope({
        ...createFixture(),
        format: 'unknown',
      }).valid,
    ).toBe(false);
  });

  it('rejects an unsupported version', () => {
    expect(
      validateProjectEnvelope({
        ...createFixture(),
        version: 999,
      }).valid,
    ).toBe(false);
  });

  it('rejects missing composition', () => {
    expect(
      validateProjectEnvelope({
        ...createFixture(),
        composition: undefined,
      }).valid,
    ).toBe(false);
  });

  it('rejects missing settings', () => {
    expect(
      validateProjectEnvelope({
        ...createFixture(),
        settings: undefined,
      }).valid,
    ).toBe(false);
  });

  it('reports multiple invalid fields', () => {
    const result = validateProjectEnvelope({});

    expect(result).toEqual({
      valid: false,
      issues: [
        {
          path: 'format',
          message: 'Invalid Music Lab project format',
        },
        {
          path: 'version',
          message: 'Unsupported project format version',
        },
        {
          path: 'composition',
          message: 'Composition must be an object',
        },
        {
          path: 'settings',
          message: 'Settings must be an object',
        },
      ],
    });
  });
});

describe('Project composition validation', () => {
  it('accepts a default composition', () => {
    expect(
      validateProjectComposition(
        createComposition(),
      ),
    ).toEqual({ valid: true });
  });

  it('accepts exact microtonal and fractional values', () => {
    expect(
      validateProjectComposition(
        createCompositionFixture(),
      ),
    ).toEqual({ valid: true });
  });

  it('does not mutate the composition', () => {
    const composition =
      createCompositionFixture();

    const original =
      structuredClone(composition);

    validateProjectComposition(composition);

    expect(composition).toEqual(original);
  });

  it('accepts an empty track list', () => {
    const composition = createComposition();

    composition.tracks = [];

    expect(
      validateProjectComposition(composition),
    ).toEqual({ valid: true });
  });

  it('rejects an invalid composition identifier', () => {
    const composition = createComposition();

    composition.id = '';

    expectInvalidPath(
      composition,
      'composition.id',
    );
  });

  it('rejects an unsupported composition version', () => {
    expectInvalidPath(
      {
        ...createComposition(),
        version: 2,
      },
      'composition.version',
    );
  });

  it.each([19, 301, NaN, Infinity])(
    'rejects invalid BPM: %s',
    (bpm) => {
      expectInvalidPath(
        {
          ...createComposition(),
          bpm,
        },
        'composition.bpm',
      );
    },
  );

  it.each([
    [0, 4],
    [4, 0],
    [4.5, 4],
    [4],
    [4, 4, 4],
  ])(
    'rejects an invalid time signature',
    (...values) => {
      expectInvalidPath(
        {
          ...createComposition(),
          timeSignature: values,
        },
        'composition.timeSignature',
      );
    },
  );

  it.each([-1, NaN, Infinity])(
    'rejects invalid composition length: %s',
    (lengthBeats) => {
      expectInvalidPath(
        {
          ...createComposition(),
          lengthBeats,
        },
        'composition.lengthBeats',
      );
    },
  );

  it('rejects invalid tracks', () => {
    expectInvalidPath(
      {
        ...createComposition(),
        tracks: null,
      },
      'composition.tracks',
    );
  });

  it('rejects duplicate track identifiers', () => {
    const composition = createComposition();

    const track = createTrack();

    track.id = composition.tracks[0]!.id;

    composition.tracks.push(track);

    expectInvalidPath(
      composition,
      'composition.tracks[1].id',
    );
  });

  it('rejects duplicate note identifiers', () => {
    const composition =
      createCompositionFixture();

    const track = composition.tracks[0]!;

    track.notes.push(
      structuredClone(track.notes[0]!),
    );

    expectInvalidPath(
      composition,
      'composition.tracks[0].notes[1].id',
    );
  });

  it('rejects duplicate note IDs across tracks', () => {
    const composition =
      createCompositionFixture();

    const source =
      composition.tracks[0]!.notes[0]!;

    const track = createTrack();

    track.notes.push({
      ...structuredClone(source),
      trackId: track.id,
    });

    composition.tracks.push(track);

    expectInvalidPath(
      composition,
      'composition.tracks[1].notes[0].id',
    );
  });

  it('rejects incorrect note ownership', () => {
    const composition =
      createCompositionFixture();

    composition.tracks[0]!.notes[0]!.trackId =
      'another-track';

    expectInvalidPath(
      composition,
      'composition.tracks[0].notes[0].trackId',
    );
  });

  it.each([19, 20001, NaN, Infinity])(
    'rejects invalid frequency: %s',
    (frequency) => {
      const composition =
        createCompositionFixture();

      composition.tracks[0]!.notes[0]!.pitch.frequency =
        frequency;

      expectInvalidPath(
        composition,
        'composition.tracks[0].notes[0].pitch.frequency',
      );
    },
  );

  it.each([-1, NaN, Infinity])(
    'rejects invalid onset: %s',
    (startBeat) => {
      const composition =
        createCompositionFixture();

      composition.tracks[0]!.notes[0]!.startBeat =
        startBeat;

      expectInvalidPath(
        composition,
        'composition.tracks[0].notes[0].startBeat',
      );
    },
  );

  it.each([0, -1, NaN, Infinity])(
    'rejects invalid duration: %s',
    (durationBeats) => {
      const composition =
        createCompositionFixture();

      composition.tracks[0]!.notes[0]!.durationBeats =
        durationBeats;

      expectInvalidPath(
        composition,
        'composition.tracks[0].notes[0].durationBeats',
      );
    },
  );

  it.each([-0.1, 1.1, NaN, Infinity])(
    'rejects invalid velocity: %s',
    (velocity) => {
      const composition =
        createCompositionFixture();

      composition.tracks[0]!.notes[0]!.velocity =
        velocity;

      expectInvalidPath(
        composition,
        'composition.tracks[0].notes[0].velocity',
      );
    },
  );

  it('rejects a non-finite event end', () => {
    const composition =
      createCompositionFixture();

    const note =
      composition.tracks[0]!.notes[0]!;

    note.startBeat = Number.MAX_VALUE;
    note.durationBeats = Number.MAX_VALUE;

    expectInvalidPath(
      composition,
      'composition.tracks[0].notes[0]',
    );
  });

  it.each([-0.1, 1.1, NaN, Infinity])(
    'rejects invalid track volume: %s',
    (volume) => {
      const composition =
        createCompositionFixture();

      composition.tracks[0]!.volume = volume;

      expectInvalidPath(
        composition,
        'composition.tracks[0].volume',
      );
    },
  );

  it('accepts notes beyond the base composition length', () => {
    const composition =
      createCompositionFixture();

    composition.tracks[0]!.notes[0]!.startBeat =
      composition.lengthBeats + 4;

    expect(
      validateProjectComposition(composition),
    ).toEqual({ valid: true });
  });
});

describe('Complete project validation', () => {
  it.each(['midi', 'note', 'octave', 'cents'] as const)('rejects inconsistent pitch %s', key => {
    const composition = createCompositionFixture();
    const note = composition.tracks[0]!.notes[0]!;
    const pitch = { ...note.pitch, [key]: null };
    expectInvalidPath({ ...composition, tracks: [{ ...composition.tracks[0], notes: [{ ...note, pitch }] }] }, `composition.tracks[0].notes[0].pitch.${key}`);
  });
  it.each([
    ['waveform', 'noise'], ['mode', 'unknown'], ['harmonicCount', 0], ['harmonicCount', 33], ['harmonicCount', 1.5], ['envelope', null],
  ])('rejects invalid synth field %s', (key, value) => {
    const composition = createCompositionFixture();
    const track = composition.tracks[0]!;
    expectInvalidPath({ ...composition, tracks: [{ ...track, synth: { ...track.synth, [String(key)]: value } }] }, `composition.tracks[0].synth.${key}`);
  });
  it.each(['attack', 'decay', 'release', 'sustain'] as const)('rejects negative envelope %s', key => {
    const composition = createCompositionFixture();
    composition.tracks[0]!.synth.envelope[key] = -1;
    expectInvalidPath(composition, `composition.tracks[0].synth.envelope.${key}`);
  });
  it('rejects unsupported meter', () => {
    expectInvalidPath({ ...createComposition(), timeSignature: [4, 3] }, 'composition.timeSignature');
  });
  it.each([0, -1, Infinity, NaN])('rejects invalid reference %s', referenceFrequency => {
    const document = createFixture();
    document.settings.referenceFrequency = referenceFrequency;
    expect(validateProjectDocument(document).valid).toBe(false);
  });
  it.each([-1, 2, Infinity, NaN])('rejects invalid master volume %s', masterVolume => {
    const document = createFixture();
    document.settings.masterVolume = masterVolume;
    expect(validateProjectDocument(document).valid).toBe(false);
  });
  it('round trips exact project data', () => {
    const document = createProjectDocument(createCompositionFixture(), { referenceFrequency: 432, masterVolume: 0.75 });
    expect(parseProjectDocument(serializeProjectDocument(document))).toEqual({ valid: true, document });
  });
  it.each(['{', 'null', '[]', '{}'])('rejects invalid document %s', text => {
    expect(parseProjectDocument(text).valid).toBe(false);
  });
  it('rejects future versions', () => {
    expect(parseProjectDocument(JSON.stringify({ ...createFixture(), version: 2 })).valid).toBe(false);
  });
  it('rejects malformed nested data', () => {
    const document = createFixture();
    expect(parseProjectDocument(JSON.stringify({ ...document, composition: { ...document.composition, tracks: [null] } })).valid).toBe(false);
  });
});
