import { useLayoutEffect, useRef, useState } from 'react';
import type { NoteEvent, NoteName } from '@/core/types/music.types';
import type { InstrumentTuning } from '@/core/types/notation.types';
import { NOTE_NAMES } from '@/core/music/constants';
import { frequencyToPitch, noteToFrequency } from '@/core/music/notes';
import { midiToFrequency, transposeFrequency } from '@/core/music/frequency';
import { scoreNumber, scoreTiming, validateScoreValues, type ScoreValues } from '@/core/composition/scoreEdit';
import { scoreFretMidi } from '@/core/notation/tablature';
import type { ScoreEditResult } from '@/stores/composition.store';

type PitchMode = 'hz' | 'relative' | 'absolute' | 'fret' | 'fingering';
export type FretDraft = { string: number; fret: number; equivalent: boolean };

export default function ScoreNoteInspector({
  note, beat, tuning, current, apply, cancel, audition,
}: {
  note?: NoteEvent;
  beat: number;
  tuning?: InstrumentTuning;
  current: boolean;
  apply: (values: ScoreValues, pair: FretDraft | undefined, remove: boolean) => ScoreEditResult | string;
  cancel: () => void;
  audition?: (frequency: number) => void;
}) {
  const original = note?.pitch.frequency ?? 440;
  const [mode, setMode] = useState<PitchMode>('hz');
  const [frequency, setFrequency] = useState(String(original));
  const [semitones, setSemitones] = useState('0');
  const [name, setName] = useState<NoteName>(note?.pitch.note ?? 'A');
  const [octave, setOctave] = useState(String(note?.pitch.octave ?? 4));
  const [string, setString] = useState('1');
  const [fret, setFret] = useState('0');
  const [start, setStart] = useState(String(note?.startBeat ?? beat));
  const [duration, setDuration] = useState(String(note?.durationBeats ?? 0.5));
  const [velocity, setVelocity] = useState(String(note?.velocity ?? 0.7));
  const [touched, setTouched] = useState({ onset: !note, duration: !note });
  const [snap, setSnap] = useState(false);
  const [grid, setGrid] = useState('0.25');
  const [remove, setRemove] = useState(false);
  const [result, setResult] = useState('');
  const focus = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    focus.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    focus.current?.focus({ preventScroll: true });
  }, []);

  const stringValue = scoreNumber(string) ?? NaN;
  const fretValue = scoreNumber(fret) ?? NaN;
  const midi = tuning ? scoreFretMidi(tuning, stringValue, fretValue) : undefined;
  const pair = mode === 'fret' || mode === 'fingering'
    ? { string: stringValue, fret: fretValue, equivalent: mode === 'fingering' } : undefined;
  const interval = scoreNumber(semitones);
  const octaveValue = scoreNumber(octave);
  let hz = scoreNumber(frequency) ?? NaN;
  if (mode === 'relative') hz = interval === undefined ? NaN : transposeFrequency(original, interval);
  if (mode === 'absolute') hz = Number.isInteger(octaveValue) ? noteToFrequency(name, octaveValue!) : NaN;
  if (mode === 'fret') hz = midi === undefined ? NaN : midiToFrequency(midi);
  if (mode === 'fingering') hz = original;
  const gridValue = snap ? scoreNumber(grid) ?? NaN : undefined;
  const values = {
    frequency: hz,
    startBeat: touched.onset ? scoreTiming(scoreNumber(start) ?? NaN, gridValue) ?? NaN : note!.startBeat,
    durationBeats: touched.duration ? scoreTiming(scoreNumber(duration) ?? NaN, gridValue) ?? NaN : note!.durationBeats,
    velocity: scoreNumber(velocity) ?? NaN,
  };
  const pitch = hz >= 20 && hz <= 20000 ? frequencyToPitch(hz) : undefined;
  const error = !current ? 'This draft is stale. Cancel and reopen it.' : remove ? undefined :
    (pair && midi === undefined ? 'Choose a valid string and fret for this tuning.' : validateScoreValues(values));

  const submit = () => {
    if (error) return;
    const status = apply(values, pair, remove);
    setResult(status === 'unchanged' ? 'No canonical values changed.' :
      status === 'stale' ? 'This draft is stale. Cancel and reopen it.' :
      status === 'locked' ? 'Stop or pause playback to edit.' :
      status === 'invalid' ? 'The edit contains invalid values.' : status === 'applied' ? '' : status);
  };
  return (
    <section className="notation-page__toolbar score-note-inspector" aria-labelledby="score-inspector-title">
      <h2 id="score-inspector-title" ref={focus} tabIndex={-1}>{note ? 'Edit score note' : 'Insert score note'}</h2>
      {note && <p>Original: {original} Hz, beat {note.startBeat}, duration {note.durationBeats} beats, velocity {note.velocity}</p>}
      {!remove && <>
        <label>Pitch operation
          <select value={mode} onChange={event => { setMode(event.target.value as PitchMode); setResult(''); }}>
            <option value="hz">Exact Hz</option>
            <option value="relative">Relative transposition</option>
            <option value="absolute">Absolute note (A4 = 440 Hz)</option>
            {tuning && <option value="fret">Assign pitch by string and fret</option>}
            {tuning && note && <option value="fingering">Preview equivalent fingering</option>}
          </select>
        </label>
        {mode === 'hz' && <label>Frequency (Hz)<input inputMode="decimal" value={frequency} onChange={event => setFrequency(event.target.value)} /></label>}
        {mode === 'relative' && <label>Semitones<input inputMode="decimal" value={semitones} onChange={event => setSemitones(event.target.value)} /></label>}
        {mode === 'absolute' && <>
          <label>Note<select value={name} onChange={event => setName(event.target.value as NoteName)}>
            {NOTE_NAMES.map(value => <option key={value}>{value}</option>)}
          </select></label>
          <label>Octave<input inputMode="numeric" value={octave} onChange={event => setOctave(event.target.value)} /></label>
        </>}
        {pair && <>
          <label>String<input inputMode="numeric" value={string} onChange={event => setString(event.target.value)} /></label>
          <label>Fret<input inputMode="numeric" value={fret} onChange={event => setFret(event.target.value)} /></label>
        </>}
        <label>Onset (beats)<input inputMode="decimal" value={start} onChange={event => {
          setTouched({ ...touched, onset: true }); setStart(event.target.value);
        }} /></label>
        <label>Duration (beats)<input inputMode="decimal" value={duration} onChange={event => {
          setTouched({ ...touched, duration: true }); setDuration(event.target.value);
        }} /></label>
        <label>Velocity<input inputMode="decimal" value={velocity} onChange={event => setVelocity(event.target.value)} /></label>
        <label><input type="checkbox" checked={snap} onChange={event => setSnap(event.target.checked)} />Use timing grid</label>
        {snap && <label>Grid interval (beats)<input inputMode="decimal" value={grid} onChange={event => setGrid(event.target.value)} /></label>}
        {pitch && <output>Proposed {pitch.note}{pitch.octave}, {hz} Hz, {pitch.cents.toFixed(6)} cents.
          {note && ` Offset change ${(pitch.cents - note.pitch.cents).toFixed(6)} cents.`}
          {mode === 'relative' && ' Displayed cents use the nearest note; transposition keeps the offset from the transposed reference.'}
          {Number.isFinite(values.startBeat) && Number.isFinite(values.durationBeats) &&
            ` Start ${values.startBeat}, duration ${values.durationBeats} beats.`}
        </output>}
      </>}
      {note && <label><input type="checkbox" checked={remove} onChange={event => setRemove(event.target.checked)} />Delete this source note</label>}
      <p role="status" aria-live="polite">{error || result}</p>
      <button type="button" disabled={Boolean(error)} onClick={submit}>{pair?.equivalent && !remove ? 'Preview fingering' : 'Apply'}</button>
      {audition && !remove && <button type="button" disabled={Boolean(error) || !pitch} onClick={() => audition(hz)}>Audition</button>}
      <button type="button" onClick={cancel}>Cancel</button>
    </section>
  );
}
