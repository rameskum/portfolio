import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

export interface ResumePage {
  src: string;
  width: number;
  height: number;
}

// Server-only. The pictures come from scripts/render-resume.mjs, which the
// `build` and `dev` scripts run first.
export function resumePages(): ResumePage[] {
  const dir = join(process.cwd(), 'public', 'resume-pages');
  const files = readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  if (files.length === 0) throw new Error('public/resume-pages is empty');
  return files.map((file) => {
    // A PNG stores its width and height at bytes 16 and 20.
    const png = readFileSync(join(dir, file));
    return {
      src: `/resume-pages/${file}`,
      width: png.readUInt32BE(16),
      height: png.readUInt32BE(20),
    };
  });
}
