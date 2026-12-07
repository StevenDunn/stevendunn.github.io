---
title: "Editorial Style Guide & Kitchen Sink"
date: 2026-12-07
description: "Draft visual audit page exercising typography, prose elements, dual-theme Shiki code blocks, tables, and nested lists."
tags: ["devops", "python", "architecture"]
draft: true
---

This draft document exercises every typographic and prose element defined in `GEMINI.md` so the entire design system can be visually audited in both light and dark modes during `npm run dev`. It is marked `draft: true` and must never appear in production builds or `/rss.xml`.

## Heading Two: Typography & Links

Body copy is set in Newsreader at `1.125rem` with a relaxed `1.7` line height inside a centered `68ch` reading column. Inline links such as [the About page](/about/) and [the Resume page](/resume/) use the `--accent` color with a subtle `1px` underline offset by `3px`, shifting gently on hover without background boxes.

### Heading Three: Blockquotes & Inline Code

When quoting reference material or highlighting a design principle, blockquotes render in italic Newsreader with a `2px solid var(--accent)` left border:

> Simplicity is a prerequisite for reliability. Every line of CSS and JavaScript you omit is one less surface to debug two years from now.

Inline technical identifiers like `import.meta.env.BASE_URL`, `data-theme="dark"`, and `everforest-light` sit on `--bg-code` with a `1px` hairline border and `4px` radius.

## Python Code Block (Dual-Theme Shiki)

Code blocks should render with `everforest-light` in light mode and `everforest-dark` in dark mode, include a copy-to-clipboard button, and scroll horizontally on long lines without breaking mobile viewport width:

```python
from dataclasses import dataclass
from datetime import date
from typing import Iterable


@dataclass(frozen=True)
class BlogPost:
    slug: str
    title: str
    published: date
    draft: bool = False


def select_published_posts(posts: Iterable[BlogPost], *, include_drafts: bool = False) -> list[BlogPost]:
    """Return posts ordered newest-first, filtering out drafts unless running in local development."""
    visible = [post for post in posts if include_drafts or not post.draft]
    return sorted(visible, key=lambda post: (post.published, post.slug), reverse=True)
```

## Tables & Horizontal Scroll

Tables span `100%` of the reading width with subtle `1px solid var(--border)` bottom borders only and left-aligned monospace headers:

| Token | Light Mode | Dark Mode | Usage |
| --- | --- | --- | --- |
| `--bg` | `#FAF8F5` | `#161514` | Primary paper / charcoal background |
| `--bg-code` | `#F2EFE9` | `#1F1D1B` | Inline code and fenced block surface |
| `--text` | `#1C1917` | `#E8E4DC` | Primary serif body and headings |
| `--text-muted` | `#66605B` | `#9C958D` | Dates, metadata, and captions |
| `--accent` | `#2D5A4C` | `#6EA896` | Links, active nav underline, and tags |

## Nested Lists

### Unordered Hierarchy

- Design guardrails
  - Minimal Editorial and Warm Analog aesthetic
  - Flat UI with `1px` hairline dividers
    - No drop shadows or glowing hovers
    - No emojis in headings, nav, or footers
- Performance targets
  - Zero client-side UI frameworks
  - Self-hosted variable fonts via `@fontsource`

### Ordered Checklist

1. Run `npm test` to verify pure utilities and schemas.
2. Run `npx astro check` for strict TypeScript diagnostics.
3. Run `npm run build && npm run test:build` to verify static routes and internal links.
   1. Confirm `_style-guide` is absent from `dist/`.
   2. Confirm `/rss.xml` excludes drafts.
