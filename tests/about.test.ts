import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_PARAGRAPHS,
  CURRENT_PROJECTS,
  FOCUS_AREAS,
  validateAboutContent,
} from '../src/data/about.ts';

describe('about data', () => {
  it('provides valid background paragraphs, technical focus areas, and current projects', () => {
    assert.deepEqual(
      validateAboutContent(ABOUT_PARAGRAPHS, FOCUS_AREAS, CURRENT_PROJECTS),
      [],
    );
    assert.ok(ABOUT_PARAGRAPHS.length >= 2);
    assert.ok(FOCUS_AREAS.length >= 2);
    assert.ok(CURRENT_PROJECTS.length >= 1);
  });

  it('reports validation errors for empty sections and invalid project links', () => {
    const errors = validateAboutContent(
      [''],
      [{ title: '', summary: '' }],
      [{ name: 'Bad', status: '', description: '', href: 'javascript:alert(1)' }],
    );
    assert.ok(errors.length >= 5);
  });
});
