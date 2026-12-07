import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  applyTheme,
  getActiveTheme,
  getNextTheme,
  isTheme,
  readStoredTheme,
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  toggleTheme,
  type RootElementLike,
  type StorageLike,
  type ToggleButtonLike,
} from '../src/utils/theme.ts';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Record<string, string> } {
  const data: Record<string, string> = { ...initial };
  return {
    data,
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = value;
    },
  };
}

function createMockRoot(initialTheme?: string): RootElementLike & { attrs: Record<string, string> } {
  const attrs: Record<string, string> = initialTheme ? { 'data-theme': initialTheme } : {};
  return {
    attrs,
    getAttribute(name) {
      return Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null;
    },
    setAttribute(name, value) {
      attrs[name] = value;
    },
    removeAttribute(name) {
      delete attrs[name];
    },
  };
}

function createMockButton(): ToggleButtonLike & { attrs: Record<string, string> } {
  const attrs: Record<string, string> = {};
  return {
    attrs,
    setAttribute(name, value) {
      attrs[name] = value;
    },
  };
}

describe('theme utilities', () => {
  it('validates theme strings strictly', () => {
    assert.equal(isTheme('light'), true);
    assert.equal(isTheme('dark'), true);
    assert.equal(isTheme('sepia'), false);
    assert.equal(isTheme(null), false);
  });

  it('prefers explicit stored theme over system preference', () => {
    assert.equal(resolveInitialTheme('light', true), 'light');
    assert.equal(resolveInitialTheme('dark', false), 'dark');
    assert.equal(resolveInitialTheme(null, true), 'dark');
    assert.equal(resolveInitialTheme(null, false), 'light');
  });

  it('reads stored theme safely even when storage throws', () => {
    const storage = createMemoryStorage({ [THEME_STORAGE_KEY]: 'dark' });
    assert.equal(readStoredTheme(storage), 'dark');

    const invalid = createMemoryStorage({ [THEME_STORAGE_KEY]: 'unknown' });
    assert.equal(readStoredTheme(invalid), null);

    const broken: StorageLike = {
      getItem() {
        throw new Error('SecurityError');
      },
      setItem() {
        throw new Error('SecurityError');
      },
    };
    assert.equal(readStoredTheme(broken), null);
  });

  it('applies theme attributes to document root and toggle button', () => {
    const root = createMockRoot();
    const button = createMockButton();

    applyTheme(root, 'dark', button);
    assert.equal(root.getAttribute('data-theme'), 'dark');
    assert.equal(button.attrs['aria-pressed'], 'true');
    assert.equal(button.attrs['aria-label'], 'Switch to light mode');

    applyTheme(root, 'light', button);
    assert.equal(root.getAttribute('data-theme'), null);
    assert.equal(button.attrs['aria-pressed'], 'false');
    assert.equal(button.attrs['aria-label'], 'Switch to dark mode');
  });

  it('toggles theme and persists the choice in storage', () => {
    const root = createMockRoot();
    const storage = createMemoryStorage();
    const button = createMockButton();

    assert.equal(getActiveTheme(root), 'light');
    assert.equal(getNextTheme('light'), 'dark');

    const first = toggleTheme(root, storage, button);
    assert.equal(first, 'dark');
    assert.equal(storage.data[THEME_STORAGE_KEY], 'dark');
    assert.equal(root.getAttribute('data-theme'), 'dark');

    const second = toggleTheme(root, storage, button);
    assert.equal(second, 'light');
    assert.equal(storage.data[THEME_STORAGE_KEY], 'light');
    assert.equal(root.getAttribute('data-theme'), null);
  });
});
