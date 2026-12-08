import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { RESUME, validateResumeData, type ResumeData } from '../src/data/resume.ts';

describe('resume data', () => {
  it('contains valid experience, earlier experience, skills, certifications, education, and PDF path', () => {
    assert.deepEqual(validateResumeData(RESUME), []);
    assert.equal(RESUME.name, 'Steven A. Dunn');
    assert.equal(RESUME.pdfPath, 'resume.pdf');
    assert.equal(RESUME.experience.length, 4);
    assert.equal(RESUME.earlierExperience.length, 4);
    assert.equal(RESUME.skills.length, 4);
    assert.equal(RESUME.certifications.length, 3);
    assert.equal(RESUME.education.length, 1);
  });

  it('reports validation errors for incomplete resume data', () => {
    const broken: ResumeData = {
      name: '',
      headline: '',
      location: '',
      email: '',
      summary: '',
      pdfPath: 'resume.docx',
      skills: [],
      experience: [],
      earlierExperience: [],
      certifications: [{ name: '', date: '' }],
      education: [],
    };
    const errors = validateResumeData(broken);
    assert.equal(errors.length, 8);
  });
});
