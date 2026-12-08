import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const css = readFileSync(
  resolve(import.meta.dirname, '..', 'src', 'styles', 'global.css'),
  'utf8',
);

describe('Warm Analog design tokens and layout guards', () => {
  it('defines exact light and dark mode palette variables from GEMINI.md', () => {
    const requiredTokens = [
      '--bg: #FAF8F5;',
      '--bg-code: #F2EFE9;',
      '--text: #1C1917;',
      '--text-muted: #66605B;',
      '--border: #E6E1D8;',
      '--accent: #2D5A4C;',
      '--bg: #161514;',
      '--bg-code: #1F1D1B;',
      '--text: #E8E4DC;',
      '--text-muted: #9C958D;',
      '--border: #2B2825;',
      '--accent: #6EA896;',
    ];

    for (const token of requiredTokens) {
      assert.ok(css.includes(token), `Missing design token: ${token}`);
    }
  });

  it('prevents prose list margin bleed on article tag lists and mid-token wraps in table code cells', () => {
    assert.match(css, /article\s+\.tag-list\s+li\s*\+\s*li[\s\S]*?margin-top:\s*0;/);
    assert.match(css, /article\s+td\s+code[\s\S]*?white-space:\s*nowrap;/);
  });

  it('hides navigation, footer, and download controls under @media print', () => {
    assert.match(css, /@media\s+print\s*\{[\s\S]*?\.site-header[\s\S]*?\.site-footer[\s\S]*?\.no-print[\s\S]*?display:\s*none\s*!important;/);
  });

  it('uses refined title size and 10% reduced margin/spacing tokens', () => {
    assert.match(css, /\.site-title\s*\{[\s\S]*?font-size:\s*1\.375rem;/);
    assert.ok(css.includes('--measure: 75ch;'));
    assert.ok(css.includes('--space-header-bottom: 3.6rem;'));
    assert.ok(css.includes('--space-section: 2.7rem;'));
    assert.ok(css.includes('--space-paragraph: 1.35rem;'));
  });
});
