import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, expect, it } from 'vitest';
import { parseResume, resumeBlocks } from './resume';
import { profile } from './profile';

const raw = JSON.parse(readFileSync(join(process.cwd(), 'content', 'resume.json'), 'utf8'));
const resume = parseResume(raw);

// Intent (PORT-19): the resume says "10+ years" everywhere, never "nearly 10".
describe('resume source wording', () => {
  it('says 10+ years of experience in the summary', () => {
    expect(resume.summary).toContain('10+ years of experience');
    expect(resume.summary).not.toMatch(/nearly 10|7\+/);
  });
});

// Intent (PORT-19): the phone number stays in the PDF but is not text on /resume.
describe('resume page text', () => {
  const all = JSON.stringify(resumeBlocks(resume, profile.name, profile.headline));

  it('leaves out the phone number and email', () => {
    expect(all).not.toContain(resume.phone.slice(-10));
    expect(all).not.toMatch(/\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
    expect(all).not.toContain('@');
  });

  it('keeps each skill group as a labelled line', () => {
    expect(all).toContain('"label":"Backend & APIs:"');
    expect(all).toContain('OAuth2/OIDC, JWT');
  });
});
