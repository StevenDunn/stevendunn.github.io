import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { RESUME, validateResumeData, type ResumeData } from '../src/data/resume.ts';

describe('resume data', () => {
  it('contains valid experience, skills, education, and PDF path', () => {
    assert.deepEqual(validateResumeData(RESUME), []);
    assert.equal(RESUME.pdfPath, 'resume.pdf');
    assert.ok(RESUME.experience.length >= 2);
    assert.ok(RESUME.skills.length >= 2);
    assert.ok(RESUME.education.length >= 1);
  });

  it('reports validation errors for incomplete resume data', () => {
    const broken: ResumeData = {
      name: '',
      headline: '',
      location: '',
      summary: '',
      pdfPath: 'resume.docx',
      experience: [],
      skills: [],
      education: [],
    };
    const errors = validateResumeData(broken);
    assert.equal(errors.length, 6);
  });
});
