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
    assert.equal(FOCUS_AREAS.length, 4);
    assert.deepEqual(
      FOCUS_AREAS.map((area) => area.title),
      [
        'Build Infrastructure & Release Engineering',
        'Cloud Infrastructure & IaC',
        'Developer Tooling & Bottleneck Removal',
        'Python Automation & AI-Assisted Workflows',
      ],
    );
    assert.deepEqual(
      CURRENT_PROJECTS.map((project) => project.name),
      ['stevendunn.github.io'],
    );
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
