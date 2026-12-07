---
title: "Designing a Digital Paper Tech Blog"
date: 2026-12-07
description: "Why I chose Astro 7, self-hosted serif typography, and zero client frameworks for a long-lived technical notebook."
tags: ["architecture", "web"]
draft: false
---

Most technical blogs accumulate layers of JavaScript and styling abstractions long before they accumulate ten good essays. For this site, I wanted the opposite: something that feels closer to printed paper than a SaaS dashboard, builds in under a second, and stays legible for years.

## Why Static HTML Still Wins

A personal technical blog is fundamentally a collection of Markdown documents rendered to HTML. Treating it as a static build removes an entire class of runtime failure modes—no database migrations, no stale client hydration mismatches, and no layout shift from third-party font servers.

> Good technical writing benefits from quiet typography, clear hierarchy, and generous margins.

## Guiding Constraints

To keep maintenance effortless, every design decision follows three simple guardrails:

1. **Zero client frameworks:** Only small, self-contained vanilla scripts for the color theme toggle and code-block copy buttons.
2. **Self-hosted typography:** `Newsreader` for optical-sized long-form reading and `JetBrains Mono` for code, dates, and metadata.
3. **Automated verification:** Every change ships through a pull request checked by `node:test`, `astro check`, and a full production build.

```ts
export function withBase(path: string, base = '/'): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${normalizedBase}${cleanPath}` : normalizedBase;
}
```

## Looking Ahead

With the foundation in place, adding a new essay is as simple as dropping a Markdown file into `src/content/blog/` and opening a pull request.
