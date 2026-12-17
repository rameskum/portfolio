import { join } from 'path';
import { describe, expect, it } from 'vitest';
import { extractResume } from '../scripts/resume-text.mjs';

// Intent: /resume shows the resume as text read from the PDF, without the
// phone number (PORT-11).
const blocks: { type: string; text?: string; items?: string[] }[] = await extractResume(
  join(process.cwd(), 'public', 'resume.pdf'),
);
const all = JSON.stringify(blocks);

describe('resume text read from the PDF', () => {
  it('keeps the section headings, jobs and bullet lists', () => {
    const headings = blocks.filter((b) => b.type === 'h2').map((b) => b.text);
    expect(headings).toEqual(expect.arrayContaining(['Summary', 'Skills', 'Experience', 'Education']));
    expect(blocks.filter((b) => b.type === 'h3').length).toBeGreaterThanOrEqual(5);
    expect(blocks.some((b) => b.type === 'list' && (b.items?.length ?? 0) >= 4)).toBe(true);
    expect(all).toContain('TD Securities');
    expect(all).toContain('Apache Iceberg');
  });

  it('leaves out the phone number and contact line', () => {
    expect(all).not.toMatch(/\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
    expect(all).not.toContain('outlook.com');
  });

  it('joins words a line break split', () => {
    expect(all).toContain('end-user effort');
    expect(all).not.toContain(' ,');
  });
});
