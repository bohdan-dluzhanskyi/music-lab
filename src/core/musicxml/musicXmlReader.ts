export const MUSIC_XML_MAX_BYTES = 8 * 1024 * 1024;
export const MUSIC_XML_MAX_ELEMENTS = 200_000;
export const MUSIC_XML_MAX_DEPTH = 64;

export interface MusicXmlRawPart {
  id: string;
  name: string;
  measures: Element[];
}

export interface MusicXmlRawScore {
  version: string;
  title: string;
  parts: MusicXmlRawPart[];
}

export function validateMusicXmlText(text: string): void {
  if (!text.trim()) throw new RangeError('Empty MusicXML document');
  if (text.length > MUSIC_XML_MAX_BYTES || new TextEncoder().encode(text).length > MUSIC_XML_MAX_BYTES) {
    throw new RangeError('MusicXML size limit exceeded');
  }
  // Conservative policy: reject declarations even inside comments or CDATA.
  if (/<!\s*(?:DOCTYPE|ENTITY)\b/i.test(text)) {
    throw new RangeError('MusicXML DTD and entity declarations are not supported');
  }
}

export function musicXmlChildren(element: Element, name: string): Element[] {
  return Array.from(element.children).filter(child => child.localName === name);
}

export function musicXmlChild(element: Element, name: string): Element | undefined {
  const children = musicXmlChildren(element, name);
  if (children.length > 1) throw new RangeError(`Duplicate MusicXML ${name}`);
  return children[0];
}

export function readMusicXml(text: string): MusicXmlRawScore {
  validateMusicXmlText(text);
  if (typeof DOMParser === 'undefined') throw new Error('MusicXML reader requires browser DOMParser');
  const document = new DOMParser().parseFromString(text, 'application/xml');
  if (document.getElementsByTagNameNS('*', 'parsererror').length || document.doctype) {
    throw new RangeError('Invalid MusicXML document');
  }
  const root = document.documentElement;
  if (root.localName !== 'score-partwise' || root.namespaceURI !== null) {
    throw new RangeError('Only unnamespaced MusicXML score-partwise is supported');
  }
  let count = 0;
  const stack: { element: Element; depth: number }[] = [{ element: root, depth: 1 }];
  while (stack.length) {
    const { element, depth } = stack.pop()!;
    if (++count > MUSIC_XML_MAX_ELEMENTS || depth > MUSIC_XML_MAX_DEPTH) {
      throw new RangeError('MusicXML structure limit exceeded');
    }
    if (element.namespaceURI !== null) throw new RangeError('Unsupported MusicXML namespace');
    for (const child of Array.from(element.children)) stack.push({ element: child, depth: depth + 1 });
  }
  const version = root.getAttribute('version') ?? '1.0';
  if (!['1.0', '1.1', '2.0', '3.0', '3.1', '4.0'].includes(version)) {
    throw new RangeError('Unsupported MusicXML version');
  }
  const list = musicXmlChild(root, 'part-list');
  if (!list) throw new RangeError('Missing MusicXML part-list');
  const names = new Map<string, string>();
  for (const part of musicXmlChildren(list, 'score-part')) {
    const id = part.getAttribute('id');
    if (!id?.trim() || names.has(id)) throw new RangeError('Invalid MusicXML part ID');
    const name = musicXmlChild(part, 'part-name');
    if (!name) throw new RangeError('Missing MusicXML part-name');
    names.set(id, name.textContent ?? '');
  }
  const seen = new Set<string>();
  const parts = musicXmlChildren(root, 'part').map(part => {
    const id = part.getAttribute('id');
    if (!id || !names.has(id) || seen.has(id)) throw new RangeError('Invalid MusicXML part reference');
    seen.add(id);
    const measures = musicXmlChildren(part, 'measure');
    if (!measures.length) throw new RangeError('Missing MusicXML measures');
    return { id, name: names.get(id)!, measures };
  });
  if (!parts.length || seen.size !== names.size) throw new RangeError('MusicXML part-list mismatch');
  const work = musicXmlChild(root, 'work');
  const title = (work && musicXmlChild(work, 'work-title')?.textContent) || musicXmlChild(root, 'movement-title')?.textContent || 'Imported MusicXML';
  return { version, title, parts };
}
