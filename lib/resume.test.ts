import { describe, expect, it } from 'vitest';
import { resume } from './content';
import { profile } from './profile';
import { resumeBlocks, resumePage } from './resume';

// Intent: the resume summary states the years of experience given in
// content/profile.md ("10+").
describe('resume source wording', () => {
  it('states the years of experience from the profile', () => {
    expect(resume.summary).toContain(`${profile.yearsOfExperience} years of experience`);
  });
});

// Intent: the email address and any phone number are not text on /resume.
describe('resume page text', () => {
  const all = JSON.stringify(resumeBlocks(resume, profile.name, profile.headline));

  it('leaves out the phone number and email', () => {
    expect(all).not.toMatch(/\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
    expect(all).not.toContain('@');
  });
});

// Intent: a changed resume gives its page pictures new addresses, so no cache
// shows the old pictures beside the new PDF.
describe('resume page pictures', () => {
  const picture = (last: number) => {
    const png = Buffer.alloc(25);
    png.writeUInt32BE(1836, 16);
    png.writeUInt32BE(2376, 20);
    png[24] = last;
    return resumePage(1, png);
  };

  it('addresses each picture by its bytes', () => {
    expect(picture(1)).toMatchObject({ width: 1836, height: 2376 });
    expect(picture(1).src).toMatch(/^\/resume-pages\/page-1\.png\?v=[0-9a-f]{8}$/);
    expect(picture(2).src).not.toBe(picture(1).src);
  });
});
