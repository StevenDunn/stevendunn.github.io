export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface RootElementLike {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
  removeAttribute(name: string): void;
}

export interface ToggleButtonLike {
  setAttribute(name: string, value: string): void;
}

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function readStoredTheme(storage: StorageLike | null | undefined): Theme | null {
  try {
    const value = storage?.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function resolveInitialTheme(
  storedTheme: Theme | null,
  prefersDark: boolean,
): Theme {
  if (storedTheme) {
    return storedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: Theme): Theme {
  return current === 'dark' ? 'light' : 'dark';
}

export function applyTheme(
  root: RootElementLike,
  theme: Theme,
  button?: ToggleButtonLike | null,
): void {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }

  if (button) {
    const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', nextLabel);
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.setAttribute('title', nextLabel);
  }
}

export function getActiveTheme(root: RootElementLike): Theme {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

export function toggleTheme(
  root: RootElementLike,
  storage?: StorageLike | null,
  button?: ToggleButtonLike | null,
): Theme {
  const next = getNextTheme(getActiveTheme(root));
  applyTheme(root, next, button);

  try {
    storage?.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions)
  }

  return next;
}
