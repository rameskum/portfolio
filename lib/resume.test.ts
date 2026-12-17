import { describe, expect, it } from 'vitest';
import { resume } from './content';
import { profile } from './profile';
import { resumeBlocks } from './resume';

// Intent: the resume summary states the years of experience given in
// content/profile.md ("10+").
describe('resume source wording', () => {
  it('states the years of experience from the profile', () => {
    expect(resume.summary).toContain(`${profile.yearsOfExperience} years of experience`);
  });
});

// Intent: the phone number and email are not text on /resume.
describe('resume page text', () => {
  const all = JSON.stringify(resumeBlocks(resume, profile.name, profile.headline));

  it('leaves out the phone number and email', () => {
    expect(all).not.toContain(resume.phone.slice(-10));
    expect(all).not.toMatch(/\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
    expect(all).not.toContain('@');
  });
});
