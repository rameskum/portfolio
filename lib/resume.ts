import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { z } from 'zod';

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

const textBlock = z.discriminatedUnion('type', [
  z.object({ type: z.enum(['h1', 'h2', 'h3']), text: z.string().min(1) }),
  z.object({ type: z.literal('p'), label: z.string().optional(), text: z.string().min(1) }),
  z.object({ type: z.literal('list'), items: z.array(z.string().min(1)).min(1) }),
]);
export type ResumeBlock = z.infer<typeof textBlock>;

// Server-only. The text comes from the same PDF and the same script as the
// pictures, so the resume is still written in one place.
export function resumeText(): ResumeBlock[] {
  const file = join(process.cwd(), 'lib', 'generated', 'resume.json');
  return z.array(textBlock).min(1).parse(JSON.parse(readFileSync(file, 'utf8')));
}
