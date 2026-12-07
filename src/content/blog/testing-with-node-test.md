---
title: "Zero-Dependency Testing with Node's Built-In Test Runner"
date: 2026-12-05
description: "Using node:test and node:assert/strict to keep static site tooling fast, predictable, and dependency-light."
tags: ["devops", "architecture"]
draft: false
---

When a project only needs unit tests for pure utilities and post-build checks over generated HTML, pulling in a large test framework often costs more in maintenance than it saves in boilerplate. Modern Node.js ships with `node:test`, `node:assert/strict`, and native TypeScript type-stripping out of the box.

## Testing Pure Functions Directly

Keeping business logic—like draft filtering, reading-time estimation, and path resolution—in plain TypeScript modules makes tests fast and completely decoupled from the build framework.

```ts
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('reading time', () => {
  it('always returns at least one minute', () => {
    assert.equal(Math.max(1, Math.ceil(40 / 220)), 1);
  });
});
```

## Verifying the Built Output

Unit tests alone cannot catch a broken internal link or a draft post accidentally leaking into production output. Pairing unit tests with a second lightweight suite that inspects `dist/` after `npm run build` catches routing, metadata, and RSS regressions before anything deploys to GitHub Pages.
