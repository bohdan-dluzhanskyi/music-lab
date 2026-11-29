import { applyMusicXmlImport, musicXmlFileName, summarizeMusicXmlExport } from '@/features/musicxml/musicXmlExchangeActions';
import { exportMusicXml } from '@/core/musicxml/musicXmlExport';
import { applyMidiImport, summarizeMidiExport, midiFileName } from "@/features/midi/midiExchangeActions";
import { exportMidi } from "@/core/midi/midiExport";

import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

vi.hoisted(() => {
  const data = new Map<string, string>();

  const storage = {
    getItem: (key: string) => data.get(key) ?? null,

    setItem: (key: string, value: string) => {
      data.set(key, value);
    },

    removeItem: (key: string) => {
      data.delete(key);
    },
  };

  vi.stubGlobal('localStorage', storage);
});

vi.mock('@/engines/audio/Sequencer', () => ({
  sequencer: {
    stop: vi.fn(),
    setVolume: vi.fn(),
  },
}));

import {
  createComposition,
  createCompositionNote,
} from '@/core/composition/composition';

import {
  createProjectDocument,
  serializeProjectDocument,
} from '@/core/project/projectDocument';

import {
  captureCurrentProject,
  getProjectSnapshot,
  hasProjectChanges,
  replaceCurrentProject,
  createNewProject,
  openProjectFromText,
} from '@/features/project/projectLifecycle';

import { useCompositionStore } from '@/stores/composition.store';
import { useProjectStore } from '@/stores/project.store';
import { useSequencerStore } from '@/stores/sequencer.store';
import { compositionEditGate } from '@/stores/compositionEditGate';

function createFixture() {
  const composition = createComposition();

  composition.name = 'Microtonal experiment';
  composition.bpm = 89;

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

  return createProjectDocument(composition, {
    referenceFrequency: 432,
    masterVolume: 0.6,
  });
}

beforeEach(() => {
  useSequencerStore.getState().stop();

  const composition = createComposition();

  useCompositionStore.setState({
    composition,
    selectedTrackId: composition.tracks[0]?.id ?? null,
    selectedNoteId: null,
    past: [],
    future: [],
  });

  useProjectStore.getState().setReferenceFrequency(440);
  useProjectStore.getState().setVolume(0.75);
});

describe('Project lifecycle', () => {
  it('captures the current project', () => {
    const document = captureCurrentProject();

    expect(document.composition).toEqual(
      useCompositionStore.getState().composition,
    );

    expect(document.settings).toEqual({
      referenceFrequency: 440,
      masterVolume: 0.75,
    });
  });

  it('captures an independent document', () => {
    const document = captureCurrentProject();

    document.composition.name = 'Changed copy';

    expect(
      useCompositionStore.getState().composition.name,
    ).not.toBe('Changed copy');
  });

  it('detects unchanged projects', () => {
    const snapshot = getProjectSnapshot();

    expect(hasProjectChanges(snapshot)).toBe(false);
  });

  it('detects composition changes', () => {
    const snapshot = getProjectSnapshot();

    useCompositionStore.getState().setName('Changed');

    expect(hasProjectChanges(snapshot)).toBe(true);
  });

  it('detects reference frequency changes', () => {
    const snapshot = getProjectSnapshot();

    useProjectStore.getState().setReferenceFrequency(432);

    expect(hasProjectChanges(snapshot)).toBe(true);
  });

  it('detects master volume changes', () => {
    const snapshot = getProjectSnapshot();

    useProjectStore.getState().setVolume(0.5);

    expect(hasProjectChanges(snapshot)).toBe(true);
  });

  it('ignores transient selection changes', () => {
    const snapshot = getProjectSnapshot();

    useCompositionStore.setState({
      selectedTrackId: null,
      selectedNoteId: null,
    });

    expect(hasProjectChanges(snapshot)).toBe(false);
  });

  it('opens a project preserving exact musical values', () => {
    const document = createFixture();

    const result = openProjectFromText(
      serializeProjectDocument(document),
      getProjectSnapshot(),
    );

    expect(result).toEqual({ status: 'applied' });

    expect(captureCurrentProject()).toEqual(document);
  });

  it('clears history and selection on replacement', () => {
    const previous =
      useCompositionStore.getState().composition;

    useCompositionStore.setState({
      past: [previous],
      future: [previous],
      selectedNoteId: 'previous-note',
    });

    const document = createFixture();

    const result = replaceCurrentProject(
      document,
      getProjectSnapshot(),
    );

    expect(result.status).toBe('applied');

    const state = useCompositionStore.getState();

    expect(state.past).toEqual([]);
    expect(state.future).toEqual([]);
    expect(state.selectedNoteId).toBeNull();

    expect(state.selectedTrackId).toBe(
      document.composition.tracks[0]!.id,
    );
  });

  it('resets transport position and loop', () => {
    useSequencerStore.getState().seek(4);

    useSequencerStore.setState({
      loop: true,
    });

    replaceCurrentProject(
      createFixture(),
      getProjectSnapshot(),
    );

    const transport = useSequencerStore.getState();

    expect(transport.position).toBe(0);
    expect(transport.status).toBe('stopped');
    expect(transport.loop).toBe(false);
  });

  it('does not retain references to the input document', () => {
    const document = createFixture();

    replaceCurrentProject(
      document,
      getProjectSnapshot(),
    );

    document.composition.name = 'External mutation';

    expect(
      useCompositionStore.getState().composition.name,
    ).toBe('Microtonal experiment');
  });

  it('rejects invalid JSON without replacing the project', () => {
    const snapshot = getProjectSnapshot();

    const result = openProjectFromText(
      '{invalid json',
      snapshot,
    );

    expect(result.status).toBe('invalid');
    expect(getProjectSnapshot()).toBe(snapshot);
  });

  it('rejects invalid project settings', () => {
    const snapshot = getProjectSnapshot();

    const document = createFixture();

    document.settings.masterVolume = 2;

    const result = replaceCurrentProject(
      document,
      snapshot,
    );

    expect(result.status).toBe('invalid');
    expect(getProjectSnapshot()).toBe(snapshot);
  });

  it('rejects stale replacement requests', () => {
    const snapshot = getProjectSnapshot();

    useCompositionStore.getState().setName('New edit');

    const current = getProjectSnapshot();

    const result = replaceCurrentProject(
      createFixture(),
      snapshot,
    );

    expect(result.status).toBe('stale');
    expect(getProjectSnapshot()).toBe(current);
  });

  it('rejects replacement while editing is locked', () => {
    const snapshot = getProjectSnapshot();

    const lock = compositionEditGate.acquire();

    expect(lock).toBeDefined();

    try {
      const result = replaceCurrentProject(
        createFixture(),
        snapshot,
      );

      expect(result.status).toBe('locked');
      expect(getProjectSnapshot()).toBe(snapshot);
    } finally {
      if (lock) {
        compositionEditGate.release(lock);
      }
    }
  });

  it('creates a new project with default settings', () => {
    replaceCurrentProject(
      createFixture(),
      getProjectSnapshot(),
    );

    const previous =
      useCompositionStore.getState().composition.id;

    const result = createNewProject(
      getProjectSnapshot(),
    );

    expect(result.status).toBe('applied');

    const document = captureCurrentProject();

    expect(document.composition.id).not.toBe(previous);
    expect(document.composition.bpm).toBe(120);
    expect(document.composition.tracks).toHaveLength(1);

    expect(
      document.composition.tracks[0]!.notes,
    ).toEqual([]);

    expect(document.settings).toEqual({
      referenceFrequency: 440,
      masterVolume: 0.75,
    });
  });

  it('accepts a project without tracks', () => {
    const document = createFixture();

    document.composition.tracks = [];

    const result = replaceCurrentProject(
      document,
      getProjectSnapshot(),
    );

    expect(result.status).toBe('applied');

    expect(
      useCompositionStore.getState().selectedTrackId,
    ).toBeNull();
  });
});

describe('MIDI exchange integration', () => {
  it('replaces score data but retains project identity and settings', () => {
    const before = captureCurrentProject();
    const incoming = createFixture().composition;
    const result = applyMidiImport({ composition: incoming, report: { format: 1, ppq: 960, noteCount: 1, warnings: [] } }, getProjectSnapshot());
    expect(result.status).toBe('applied');
    expect(captureCurrentProject().composition).toEqual({ ...incoming, id: before.composition.id });
    expect(captureCurrentProject().settings).toEqual(before.settings);
  });

  it('rejects a stale MIDI preview', () => {
    const snapshot = getProjectSnapshot();
    useCompositionStore.getState().setName('Later edit');
    const result = applyMidiImport({ composition: createFixture().composition, report: { format: 1, ppq: 960, noteCount: 1, warnings: [] } }, snapshot);
    expect(result.status).toBe('stale');
    expect(captureCurrentProject().composition.name).toBe('Later edit');
  });

  it('summarizes the actual export report without mutating the score', () => {
    const composition = createFixture().composition;
    const before = structuredClone(composition);
    const result = exportMidi(composition);
    const summary = summarizeMidiExport(result.report);
    expect(summary.exported).toBe(1);
    expect(summary.omitted).toBe(0);
    expect(summary.pitch).toBe(Math.abs(result.report.notes[0]!.pitch.errorCents));
    expect(composition).toEqual(before);
  });

  it('normalizes MIDI file names', () => {
    expect(midiFileName('Test: A.MIDI')).toBe('Test_ A.mid');
    expect(midiFileName('')).toBe('Composition.mid');
  });
});


describe('MusicXML exchange integration', () => {
  it('retains project identity and settings', () => {
    const before = captureCurrentProject();
    const incoming = createFixture().composition;
    expect(applyMusicXmlImport({ composition: incoming, report: { version: '4.0', noteCount: 1, warnings: [] } }, getProjectSnapshot()).status).toBe('applied');
    expect(captureCurrentProject().composition).toEqual({ ...incoming, id: before.composition.id });
    expect(captureCurrentProject().settings).toEqual(before.settings);
  });
  it('rejects stale import', () => {
    const snapshot = getProjectSnapshot();
    useCompositionStore.getState().setName('Later edit');
    expect(applyMusicXmlImport({ composition: createFixture().composition, report: { version: '4.0', noteCount: 1, warnings: [] } }, snapshot).status).toBe('stale');
    expect(captureCurrentProject().composition.name).toBe('Later edit');
  });
  it('summarizes export without mutation', () => {
    const composition = createFixture().composition;
    const before = structuredClone(composition);
    const { report } = exportMusicXml(composition);
    expect(summarizeMusicXmlExport(report)).toEqual({ exported: 1, pitch: Math.abs(report.notes[0]!.errorCents), onset: Math.abs(report.notes[0]!.onsetErrorBeats), duration: Math.abs(report.notes[0]!.durationErrorBeats) });
    expect(composition).toEqual(before);
  });
  it('normalizes file names', () => {
    expect(musicXmlFileName('Test: A.XML')).toBe('Test_ A.musicxml');
    expect(musicXmlFileName('')).toBe('Composition.musicxml');
  });
});
