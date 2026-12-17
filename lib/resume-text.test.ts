import { join } from 'path';
import { describe, expect, it } from 'vitest';
import { extractResume, joinLines } from '../scripts/resume-text.mjs';

// Intent: /resume shows the resume as text read from the PDF, without the
// phone number.
describe('resume text read from the PDF', () => {
  it('keeps headings, jobs and bullet lists as structure', async () => {
    const blocks = await extractResume(join(process.cwd(), 'public', 'resume.pdf'));
    const count = (type: string) => blocks.filter((b: { type: string }) => b.type === type).length;
    expect(count('h1')).toBe(1);
    expect(count('h2')).toBeGreaterThanOrEqual(3);
    expect(count('h3')).toBeGreaterThanOrEqual(3);
    expect(blocks.some((b: { type: string; items?: string[] }) => b.type === 'list' && (b.items?.length ?? 0) > 1)).toBe(true);
  });

  it('leaves out the phone number and email', async () => {
    const blocks = await extractResume(join(process.cwd(), 'public', 'resume.pdf'));
    const all = JSON.stringify(blocks);
    expect(all).not.toMatch(/\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
    expect(all).not.toContain('@');
  });

  // Intent: the README's locked content, "Experience: 10+ years everywhere".
  // The PDF is built outside this repository, so an older copy could come back.
  it('gives the locked 10+ years of experience', async () => {
    const blocks = await extractResume(join(process.cwd(), 'public', 'resume.pdf'));
    expect(JSON.stringify(blocks)).toContain('with 10+ years of experience');
  });
});

describe('joinLines', () => {
  it('joins lines a hyphen or slash split without a space, others with one', () => {
    expect(joinLines(['reducing end-', 'user effort'])).toBe('reducing end-user effort');
    expect(joinLines(['OAuth2/', 'OIDC, JWT'])).toBe('OAuth2/OIDC, JWT');
    expect(joinLines(['high-throughput batch', 'inserts, done'])).toBe('high-throughput batch inserts, done');
  });

  it('removes the space a line break leaves before a comma', () => {
    expect(joinLines(['Data Engineer', ' , TD'])).toBe('Data Engineer, TD');
  });
});
