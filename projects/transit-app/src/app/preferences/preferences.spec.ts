import { TestBed } from '@angular/core/testing';

import { Preferences, PREFERENCES_STORAGE } from './preferences';

class MemoryStorage implements Pick<Storage, 'getItem' | 'setItem'> {
  data = new Map<string, string>();
  getItem(k: string) {
    return this.data.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
}

const blocked: Pick<Storage, 'getItem' | 'setItem'> = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  },
};

describe('Preferences', () => {
  const create = (storage: Pick<Storage, 'getItem' | 'setItem'> | null) => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [{ provide: PREFERENCES_STORAGE, useValue: storage }] });
    return TestBed.inject(Preferences);
  };

  it('starts empty on a first visit', () => {
    const prefs = create(new MemoryStorage());
    expect(prefs.myLines()).toEqual([]);
    expect(prefs.stepFree()).toBe(false);
    expect(prefs.hasPicked()).toBe(false);
  });

  it('adds and removes lines, kept in network order', () => {
    const prefs = create(new MemoryStorage());
    prefs.toggleLine('2', true);
    prefs.toggleLine('1', true);
    expect(prefs.myLines()).toEqual(['1', '2']);
    prefs.toggleLine('2', false);
    expect(prefs.myLines()).toEqual(['1']);
    expect(prefs.has('1')).toBe(true);
  });

  it('remembers across visits', () => {
    const storage = new MemoryStorage();
    const first = create(storage);
    first.toggleLine('4', true);
    first.setStepFree(true);
    const second = create(storage);
    expect(second.myLines()).toEqual(['4']);
    expect(second.stepFree()).toBe(true);
  });

  it('ignores a damaged saved value', () => {
    const storage = new MemoryStorage();
    storage.setItem('transit.preferences', '{not json');
    expect(create(storage).myLines()).toEqual([]);
  });

  it('still works when storage is blocked — it just forgets on reload', () => {
    const prefs = create(blocked);
    prefs.toggleLine('1', true);
    expect(prefs.myLines()).toEqual(['1']);
  });
});
