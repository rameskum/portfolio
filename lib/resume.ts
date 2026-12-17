import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { profile } from './profile';
import { resume as resumeData } from './content';
import type { Resume } from './schemas';

export interface ResumePage {
  src: string;
  width: number;
  height: number;
}

// Server-only. The pictures come from scripts/render-resume.mjs, which the
// `build` and `dev` scripts run first.
export function resumePages(): ResumePage[] {
  const dir = join(process.cwd(), 'public', 'resume-pages');
  const count = readdirSync(dir).length;
  if (count === 0) throw new Error('public/resume-pages is empty');
  // Each name is rebuilt from its number, so no text read from disk reaches the
  // page's markup.
  return Array.from({ length: count }, (_, i) => {
    const file = `page-${i + 1}.png`;
    // A PNG stores its width and height at bytes 16 and 20.
    const png = readFileSync(join(dir, file));
    return {
      src: `/resume-pages/${file}`,
      width: png.readUInt32BE(16),
      height: png.readUInt32BE(20),
    };
  });
}

export type ResumeBlock =
  | { type: 'h1' | 'h2' | 'h3'; text: string }
  | { type: 'p'; label?: string; text: string }
  | { type: 'list'; items: string[] };

// The public page leaves out the phone number and email on purpose: only the
// PDF carries them (as links), so a page scraper does not find them as text.
export function resumeBlocks(resume: Resume, name: string, headline: string): ResumeBlock[] {
  return [
    { type: 'h1', text: name },
    { type: 'p', text: headline },
    { type: 'h2', text: 'Summary' },
    { type: 'p', text: resume.summary },
    { type: 'h2', text: 'Skills' },
    ...resume.skills.map((s): ResumeBlock => ({ type: 'p', label: `${s.label}:`, text: s.details })),
    { type: 'h2', text: 'Experience' },
    ...resume.experience.flatMap((e): ResumeBlock[] => [
      { type: 'h3', text: `${e.title}, ${e.org} – ${e.place}` },
      { type: 'p', text: e.dates },
      { type: 'list', items: e.points },
    ]),
    { type: 'h2', text: 'Infrastructure and Personal Projects' },
    ...resume.projects.flatMap((p): ResumeBlock[] => [
      { type: 'h3', text: p.title },
      { type: 'p', text: p.dates },
      { type: 'p', text: p.stack },
      { type: 'list', items: p.points },
    ]),
    { type: 'h2', text: 'Education' },
    ...resume.education.flatMap((s): ResumeBlock[] => [
      { type: 'h3', text: `${s.school}, ${s.degree} – ${s.place}` },
      { type: 'p', text: s.dates },
    ]),
  ];
}

// Server-only. content/resume.json is the one place the resume is written; the
// PDF and the homepage pictures are drawn from it by scripts/render-resume.mjs.
export function resumeText(): ResumeBlock[] {
  return resumeBlocks(resumeData, profile.name, profile.headline);
}
