import { describe, expect, it } from 'vitest';
import { MUSIC_XML_MAX_BYTES, validateMusicXmlText, readMusicXml } from '@/core/musicxml/musicXmlReader';

const valid = '<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>A &amp; B</part-name></score-part></part-list><part id="P1"><measure number="1"/></part></score-partwise>';

describe('MusicXML text safety', () => {
  it.each(['', ' ', '\n\t'])('rejects empty input %j', text => {
    expect(() => validateMusicXmlText(text)).toThrow(RangeError);
  });
  it.each(['<!DOCTYPE score-partwise>', '<!DOCTYPE score-partwise SYSTEM "https://example.com/a.dtd">', '<!DOCTYPE x [<!ENTITY a "b">]>', '<!ENTITY a "b">'])('rejects declarations %s', text => {
    expect(() => validateMusicXmlText(text + valid)).toThrow(RangeError);
  });
  it('accepts escaped entities and Unicode', () => {
    expect(() => validateMusicXmlText(valid + '<!-- Україна -->')).not.toThrow();
  });
  it('rejects oversized ASCII input', () => {
    expect(() => validateMusicXmlText('a'.repeat(MUSIC_XML_MAX_BYTES + 1))).toThrow(RangeError);
  });
  it('checks UTF-8 bytes rather than only UTF-16 length', () => {
    expect(() => validateMusicXmlText('я'.repeat(MUSIC_XML_MAX_BYTES / 2 + 1))).toThrow(RangeError);
  });
  it('accepts input at the byte limit', () => {
    expect(() => validateMusicXmlText('a'.repeat(MUSIC_XML_MAX_BYTES))).not.toThrow();
  });
  it('rejects unsafe input before accessing the parser', () => {
    expect(() => readMusicXml('<!DOCTYPE x>' + valid)).toThrow(RangeError);
  });
});

describe.skipIf(typeof DOMParser === 'undefined')('MusicXML browser reader', () => {
  it('reads parts and decodes names', () => {
    const result = readMusicXml(valid);
    expect(result.version).toBe('4.0');
    expect(result.parts[0]?.name).toBe('A & B');
    expect(result.parts[0]?.measures).toHaveLength(1);
  });
  it.each(['<broken>', '<score-timewise/>', valid.replace('part id="P1"', 'part id="P2"'), valid.replace('<measure number="1"/>', '')])('rejects invalid structure %s', text => {
    expect(() => readMusicXml(text)).toThrow(RangeError);
  });
});
