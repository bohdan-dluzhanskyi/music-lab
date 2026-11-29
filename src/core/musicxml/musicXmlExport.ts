import type { Composition } from '@/core/types/composition.types';
import type { Diagnostic, PreparationClass } from '@/core/types/notation.types';
import type { MusicXmlPitchConversion } from '@/core/types/musicXml.types';
import { validateProjectComposition } from '@/core/project/projectValidation';
import { prepareScoreResult } from '@/core/notation/score';
import { frequencyToMusicXmlPitch, notationDurationToMusicXmlType, MUSIC_XML_DEFAULT_DIVISIONS } from './musicXmlConversion';

export interface MusicXmlExportReport {
  divisions: number;
  sourceLengthBeats: number;
  writtenLengthBeats: number;
  tracks: { trackId: string; classification: PreparationClass; diagnostics: readonly Diagnostic[] }[];
  notes: (MusicXmlPitchConversion & { sourceNoteId: string; onsetErrorBeats: number; durationErrorBeats: number })[];
  warnings: string[];
}

export interface MusicXmlExportResult {
  xml: string;
  report: MusicXmlExportReport;
}

function escapeXml(value: string): string {
  for (const char of value) {
    const code = char.codePointAt(0)!;
    if (!(code === 9 || code === 10 || code === 13 || (code >= 32 && code <= 0xd7ff) || (code >= 0xe000 && code <= 0xfffd) || (code >= 0x10000 && code <= 0x10ffff))) {
      throw new RangeError('Invalid XML character');
    }
  }
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export function exportMusicXml(composition: Composition): MusicXmlExportResult {
  const validation = validateProjectComposition(composition);
  if (!validation.valid) throw new RangeError('Invalid composition for MusicXML export');
  if (!composition.tracks.length) throw new RangeError('MusicXML requires at least one part');
  let length = composition.lengthBeats;
  for (const track of composition.tracks) {
    for (const note of track.notes) length = Math.max(length, note.startBeat + note.durationBeats);
  }
  const report: MusicXmlExportReport = {
    divisions: MUSIC_XML_DEFAULT_DIVISIONS,
    sourceLengthBeats: length,
    writtenLengthBeats: 0,
    tracks: [],
    notes: [],
    warnings: ['Velocity, mixer, instrument and synthesizer settings are not encoded. All tracks are exported regardless of mute or solo. IDs are not preserved. Clefs are assigned for display. Final measures may include padding rests.'],
  };
  const [beats, beatType] = composition.timeSignature;
  const parts: string[] = [];
  const names: string[] = [];
  for (const [index, track] of composition.tracks.entries()) {
    const partId = `P${index + 1}`;
    names.push(`<score-part id="${partId}"><part-name>${escapeXml(track.name)}</part-name></score-part>`);
    const pitches = new Map(track.notes.map(note => {
      try { return [note.id, frequencyToMusicXmlPitch(note.pitch.frequency)] as const; }
      catch { throw new RangeError(`Unsupported MusicXML pitch for note ${note.id}`); }
    }));
    const score = prepareScoreResult(track.notes, length, composition.timeSignature);
    if (score.classification === 'partial') throw new RangeError(`Partial notation for track ${track.id}`);
    report.tracks.push({ trackId: track.id, classification: score.classification, diagnostics: score.diagnostics });
    const incoming = new Set(score.continuities.map(edge => JSON.stringify([edge.sourceNoteId, edge.fragmentEndpoints[1]])));
    const outgoing = new Set(score.continuities.map(edge => JSON.stringify([edge.sourceNoteId, edge.fragmentEndpoints[0]])));
    const timing = new Map<string, { start: number; duration: number; end: number }>();
    const measures: string[] = [];
    for (const measure of score.measures) {
      const width = measure.writtenRange[1] - measure.writtenRange[0];
      report.writtenLengthBeats = Math.max(report.writtenLengthBeats, measure.writtenRange[1] / report.divisions);
      const content: string[] = [];
      if (measure.index === 0) {
        content.push(`<attributes><divisions>${report.divisions}</divisions><time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>`);
        content.push(`<direction><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${composition.bpm}</per-minute></metronome></direction-type><sound tempo="${composition.bpm}"/></direction>`);
      }
      for (const [voiceIndex, voice] of measure.voices.entries()) {
        if (voiceIndex > 0) content.push(`<backup><duration>${width}</duration></backup>`);
        let cursor = measure.writtenRange[0];
        for (const event of voice.segments) {
          if (event.startTick !== cursor || event.durationTicks <= 0) throw new RangeError('Invalid prepared voice timing');
          cursor += event.durationTicks;
          const tail = `<voice>${voice.id + 1}</voice><type>${notationDurationToMusicXmlType(event.baseDuration)}</type>${'<dot/>'.repeat(event.dots)}`;
          const duration = `<duration>${event.durationTicks}</duration>`;
          if (event.isRest) {
            content.push(`<note><rest/>${duration}${tail}</note>`);
            continue;
          }
          for (const [member, note] of event.notes.entries()) {
            const pitch = pitches.get(note.id)!.pitch;
            const key = JSON.stringify([note.id, event.id]);
            const ties = [...(incoming.has(key) ? ['stop'] : []), ...(outgoing.has(key) ? ['start'] : [])];
            const previous = timing.get(note.id);
            if (previous && previous.end !== event.startTick) throw new RangeError(`Discontinuous note ${note.id}`);
            timing.set(note.id, { start: previous?.start ?? event.startTick, duration: (previous?.duration ?? 0) + event.durationTicks, end: cursor });
            const alter = pitch.alter.toFixed(9).replace(/\.?0+$/, '');
            content.push(`<note>${member ? '<chord/>' : ''}<pitch><step>${pitch.step}</step><alter>${alter}</alter><octave>${pitch.octave}</octave></pitch>${duration}${ties.map(type => `<tie type="${type}"/>`).join('')}${tail}${ties.length ? `<notations>${ties.map(type => `<tied type="${type}"/>`).join('')}</notations>` : ''}</note>`);
          }
        }
        if (cursor !== measure.writtenRange[1]) throw new RangeError('Incomplete prepared voice');
      }
      measures.push(`<measure number="${measure.index + 1}">${content.join('')}</measure>`);
    }
    for (const note of track.notes) {
      const written = timing.get(note.id);
      if (!written) throw new RangeError(`Missing written note ${note.id}`);
      report.notes.push({ ...pitches.get(note.id)!, sourceNoteId: note.id, onsetErrorBeats: written.start / report.divisions - note.startBeat, durationErrorBeats: written.duration / report.divisions - note.durationBeats });
    }
    parts.push(`<part id="${partId}">${measures.join('\n')}</part>`);
  }
  return { xml: `<?xml version="1.0" encoding="UTF-8"?>\n<score-partwise version="4.0"><work><work-title>${escapeXml(composition.name)}</work-title></work><part-list>${names.join('')}</part-list>\n${parts.join('\n')}\n</score-partwise>`, report };
}
