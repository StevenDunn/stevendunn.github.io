/**
 * Resolves an internal path or asset relative to Astro's BASE_URL so links
 * work identically at the domain root ("/") and under a project subpath.
 */
export function withBase(path: string, base: string = import.meta.env?.BASE_URL ?? '/'): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) {
    return path;
  }

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');

  if (!cleanPath) {
    return normalizedBase;
  }

  return `${normalizedBase}${cleanPath}`;
}

/**
 * Strips the configured base prefix and normalizes trailing slashes so route
 * comparisons are consistent across local dev and GitHub Pages builds.
 */
export function normalizePath(pathname: string, base: string = import.meta.env?.BASE_URL ?? '/'): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  let relative = pathname;

  if (normalizedBase !== '/' && relative.startsWith(normalizedBase)) {
    relative = `/${relative.slice(normalizedBase.length)}`;
  } else if (normalizedBase !== '/' && `${relative}/` === normalizedBase) {
    relative = '/';
  }

  if (!relative.startsWith('/')) {
    relative = `/${relative}`;
  }

  if (relative.length > 1 && relative.endsWith('/')) {
    relative = relative.slice(0, -1);
  }

  return relative;
}

/**
 * Returns true if the current route matches a top-level navigation section.
 * The root Blog link ("/") is also active on individual posts and tag archives.
 */
export function isActivePath(
  currentPathname: string,
  sectionPath: string,
  base: string = import.meta.env?.BASE_URL ?? '/',
): boolean {
  const current = normalizePath(currentPathname, base);
  const target = normalizePath(sectionPath, base);

  if (target === '/') {
    return current === '/' || current.startsWith('/blog') || current.startsWith('/tags');
  }

  return current === target || current.startsWith(`${target}/`);
}
