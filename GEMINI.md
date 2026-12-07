# GEMINI.md — Personal Tech Blog (GitHub Pages)

## Project Overview
A fast, minimal, Markdown-driven personal technical blog and professional profile site hosted on GitHub Pages. The aesthetic blends **Minimal Editorial** and **Warm Analog** ("digital paper" with classic literary typography).

## Site Map & Core Pages
1. **Home / Blog (`/`, `/blog/[slug]/`, `/tags/[tag]/`)**
   - Header with site title on the left and clean nav links (`Blog`, `About`, `Resume`, `Contact`) plus a minimal light/dark mode toggle icon on the right.
   - Short 2–3 sentence personal intro at the top of the home page.
   - Chronological list of posts with monospace date, reading time, Newsreader serif title, 1-line summary, and Forest Green tags, separated by subtle `1px` hairlines.
   - Tag filtering / archive view.
   - Individual post pages: centered single-column reading flow, table of contents (for longer posts), syntax-highlighted code blocks with a copy-to-clipboard button, previous/next post navigation, and an RSS feed (`/rss.xml`).
2. **About (`/about/`)**
   - Personal background, technical focus areas, and current projects.
3. **Resume (`/resume/`)**
   - Clean, web-formatted version of the resume, structured for readability and print-friendliness (`@media print` rules that hide navigation, footer, and the download button).
   - Prominent download button linking to a static PDF (`/resume.pdf`) in `public/` so a separately compiled PDF can be dropped in and updated anytime.
4. **Contact (`/contact/`)**
   - Direct links to social profiles (GitHub, LinkedIn, etc.) and preferred contact method.
   - Static and privacy-friendly; no backend or third-party form widgets.

## Tech Stack & Deployment
- **Static Site Generator:** Astro 7 (latest `7.x`) using Content Collections (`src/content.config.ts`) and TypeScript (strict mode).
- **Styling:** Vanilla CSS using CSS Custom Properties (`:root` and `[data-theme="dark"]`) in a modular stylesheet (`src/styles/global.css`). Do not add Tailwind or external CSS frameworks.
- **Fonts:** Self-hosted via `@fontsource` (zero external Google Fonts requests):
  - `@fontsource-variable/newsreader` (headings and body copy)
  - `@fontsource-variable/jetbrains-mono` (code blocks, dates, tags, metadata)
- **Syntax Highlighting:** Astro's built-in Shiki configured with dual light/dark warm themes (`everforest-light` and `everforest-dark`).
- **Hosting:** GitHub Pages (`<username>.github.io` or project repo; configure `site` and `base` in `astro.config.mjs` accordingly).
- **CI/CD:**
  - **PR Checks (`.github/workflows/ci.yml`):** Run GitHub Actions on every pull request (tests, `npx astro check`, and `npm run build`). Configure branch protection / rulesets on `main` so merges are permitted only when all checks succeed.
  - **Deployment (`.github/workflows/deploy.yml`):** Automated GitHub Pages deployment using `actions/checkout@v7`, `withastro/action@v6`, and `actions/deploy-pages@v5` triggered on push to `main`.

## Content & Frontmatter Schema
Store Markdown posts in `src/content/blog/*.md` and validate frontmatter in `src/content.config.ts` using Zod:
```yaml
---
title: "Post Title"
date: 2026-12-07
description: "One-sentence summary for post lists and meta tags."
tags: ["devops", "python", "architecture"]
draft: false
---
```
- Posts with `draft: true` must be excluded from production builds and RSS feeds, but visible during `npm run dev`.

## Design System & Visual Direction
- **Aesthetic:** Minimal Editorial / Warm Analog — typography-first, generous whitespace, flat UI, subtle `1px` hairline dividers.
- **Color Palette (CSS Custom Properties):**
  - **Light Mode (Default):**
    - `--bg`: `#FAF8F5` (warm paper)
    - `--bg-code`: `#F2EFE9` (subtle warm code block surface)
    - `--text`: `#1C1917` (deep ink)
    - `--text-muted`: `#66605B` (muted stone metadata)
    - `--border`: `#E6E1D8` (hairline dividers)
    - `--accent`: `#2D5A4C` (Forest Green — links, active nav underline, tags)
  - **Dark Mode (`[data-theme="dark"]`):**
    - `--bg`: `#161514` (warm charcoal/espresso)
    - `--bg-code`: `#1F1D1B` (subtle dark code block surface)
    - `--text`: `#E8E4DC` (soft parchment)
    - `--text-muted`: `#9C958D` (warm gray metadata)
    - `--border`: `#2B2825` (subtle dividers)
    - `--accent`: `#6EA896` (Muted Sage — links, active nav underline, tags)
- **Theme Behavior:**
  - Respect `prefers-color-scheme` on first visit, allow manual toggle persisted in `localStorage`, and inline a tiny blocking `<script is:inline>` in `<head>` to prevent flash of wrong theme (FOWT).
- **Typography (Pure Essayist):**
  - **Headings & Body:** `'Newsreader', Georgia, serif` (optical sizing enabled).
  - **Metadata, Dates, Tags, Code:** `'JetBrains Mono', ui-monospace, monospace` (tabular numerals for dates).
- **Layout:**
  - Single-column centered container (`max-width: 68ch`), generous vertical rhythm, mobile-first padding.

## Design Guardrails & Concrete Specs

### Negative Constraints (What NOT to Do)
- **No SaaS Clichés:** No drop shadows, glowing hover effects, gradient buttons, floating card containers around blog posts, or entrance/slide animations.
- **No Unrequested Icons or Emojis:** Never add emojis to headings, nav links, tags, or footers. Keep iconography strictly to the theme toggle (sun/moon) and optional minimal monochrome SVGs on the Contact page.
- **No Layout Bloat:** No hero banners, newsletter signup boxes, reading-progress bars, or sticky/fixed headers.

### Type Scale & Vertical Rhythm
- **Font Sizes & Line Heights:**
  - `h1`: `2.25rem` (`line-height: 1.2`, tight letter-spacing `-0.02em`)
  - `h2`: `1.5rem` (`line-height: 1.3`, `margin-top: 2.5rem`)
  - `h3`: `1.25rem` (`line-height: 1.35`, `margin-top: 2rem`)
  - `body`: `1.125rem` (`line-height: 1.7`)
  - `meta / code / tags`: `0.875rem` (`JetBrains Mono`, tabular numerals for dates)
- **Spacing Tokens:**
  - Header bottom margin: `4rem`
  - Major section gap: `3rem`
  - Paragraph gap: `1.5rem`
- **Links:** `--accent` text with a `1px` underline (`text-underline-offset: 3px`); subtle opacity or darkening shift on hover. No sudden color-box backgrounds.

### Markdown Prose Elements (`article`)
- **Blockquotes:** `2px solid var(--accent)` left border, `1rem` left padding, italic Newsreader, `--text-muted` color.
- **Inline Code & Code Blocks:** `--bg-code` background, `1px solid var(--border)` frame, `4px` border radius, horizontal scroll (`overflow-x: auto`) on long lines.
- **Tables:** Full-width (`100%`), `1px solid var(--border)` bottom borders only (no heavy vertical grids), left-aligned headers.
- **Images & Figures:** Full content width (`max-width: 100%`), subtle `1px solid var(--border)` if light-on-light, with centered `--text-muted` monospace `<figcaption>`.

### Page-Specific Layouts
- **Resume (`/resume/`):** Single-column layout matching the `68ch` reading width. Prominent `Download PDF` link at the top right (pointing to `/resume.pdf`). Chronological entries with Role + Company on the left and monospace dates right-aligned (stacking cleanly on mobile). Include `@media print` rules that hide `<header>`, `<footer>`, and the download button.
- **Contact (`/contact/`):** 1–2 sentence intro followed by a clean vertical list of links (GitHub, LinkedIn, Email) with monospace labels and subtle hairline dividers. No contact forms.

### Visual Verification Workflow
- Include a single draft "kitchen sink" post (`src/content/blog/_style-guide.md`, `draft: true`) containing `h1`–`h3`, paragraphs, links, a blockquote, a Python code block, a Markdown table, and nested lists so the entire design system can be visually audited in both light and dark modes during `npm run dev`.

## Engineering & Quality Standards
- **Zero JS by Default:** Ship no client-side frameworks. Use minimal vanilla JS only for the light/dark theme toggle and code-block copy buttons.
- **Accessibility:** Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), visible keyboard focus rings, and WCAG AA contrast.
- **SEO & Feeds:** Dynamic `<title>`, meta descriptions, OpenGraph tags, canonical URLs, `@astrojs/sitemap`, and `@astrojs/rss`.
- **Responsiveness:** Code blocks and tables must scroll horizontally (`overflow-x: auto`) without breaking mobile viewport width.
- **Testing:** Write automated tests for all code to the extent possible using Node's built-in test runner (`node:test`) with zero external test frameworks (e.g., utilities, content/frontmatter validation, RSS/build outputs, and interactive client scripts).

## Agent Instructions & Guardrails
- **Small, Incremental Slices:** Make changes in small, focused, reviewable slices rather than large monolithic edits.
- **Branch-Based Workflow:** Make every change on a dedicated branch and merge via Pull Request (never commit directly to `main`). PRs must pass all GitHub Actions checks before merging.
- **Dependency Discipline:** Limit external dependencies as much as possible. Prefer built-in platform, browser, and Node.js APIs (such as `node:test`), and do not add UI libraries or extra npm packages without explaining why and getting approval first.
- **Content Protection:** Never overwrite or delete existing Markdown posts or user-provided assets in `public/` (such as `public/resume.pdf`) unless explicitly instructed.
- **Verification:** Before finishing any task, run the test suite, `npx astro check`, and `npm run build` and confirm there are zero errors, broken internal links, or TypeScript issues.
- **GitHub Pages Compatibility:** Ensure all internal links and static asset paths respect `import.meta.env.BASE_URL` so the site works identically locally and on GitHub Pages.