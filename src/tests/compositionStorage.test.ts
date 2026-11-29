import { describe, expect, it } from 'vitest';
import { createComposition } from '@/core/composition/composition';
import { createCompositionStorage } from '@/engines/storage/compositionStorage';

const key = 'music-lab-composition-v1';
function fixture(raw?: string) {
  const data = new Map<string, string>();
  if (raw !== undefined) data.set(key, raw);
  const storage = {
    getItem: (name: string) => data.get(name) ?? null,
    setItem: (name: string, value: string) => { data.set(name, value); },
    removeItem: (name: string) => { data.delete(name); },
  };
  return { data, storage, adapter: createCompositionStorage(() => storage) };
}
function valid() {
  const composition = createComposition();
  return { version: 1, state: { composition, selectedTrackId: composition.tracks[0]?.id ?? null } };
}
describe('Composition storage recovery', () => {
  it('restores existing v1 data exactly', () => {
    const value = valid();
    const { adapter } = fixture(JSON.stringify(value));
    expect(adapter.getItem(key)).toEqual(value);
    expect(adapter.getRecoveryStatus()).toBe('restored');
  });
  it('repairs only transient track selection', () => {
    const value = valid();
    const { adapter } = fixture(JSON.stringify({ ...value, state: { ...value.state, selectedTrackId: 'missing' } }));
    expect(adapter.getItem(key)).toEqual(value);
  });
  it.each(['{broken', '{}', JSON.stringify({ ...valid(), version: 99 })])('backs up invalid data verbatim: %s', raw => {
    const { adapter, data } = fixture(raw);
    expect(adapter.getItem(key)).toBeNull();
    expect(data.get(key)).toBe(raw);
    expect(data.get(`${key}-recovery`)).toBe(raw);
    adapter.setItem(key, valid());
    expect(data.get(`${key}-recovery`)).toBe(raw);
  });
  it('blocks writes and deletion when backup fails', () => {
    const { storage, data } = fixture('broken');
    const adapter = createCompositionStorage(() => ({ ...storage, setItem: () => { throw new Error('quota'); } }));
    expect(adapter.getItem(key)).toBeNull();
    adapter.setItem(key, valid());
    adapter.removeItem(key);
    expect(data.get(key)).toBe('broken');
    expect(adapter.getRecoveryStatus()).toBe('blocked');
  });
  it('does not overwrite an existing different backup', () => {
    const { adapter, data } = fixture('broken');
    data.set(`${key}-recovery`, 'older');
    adapter.getItem(key);
    adapter.setItem(key, valid());
    expect(data.get(key)).toBe('broken');
    expect(data.get(`${key}-recovery`)).toBe('older');
  });
  it('handles unavailable storage', () => {
    const adapter = createCompositionStorage(() => { throw new Error('denied'); });
    expect(adapter.getItem(key)).toBeNull();
    expect(() => adapter.setItem(key, valid())).not.toThrow();
    expect(adapter.getRecoveryStatus()).toBe('unavailable');
  });
});
