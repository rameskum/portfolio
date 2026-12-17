// Turns public/resume.pdf into one picture per page for the homepage, and into
// text for /resume. Phones do not display a PDF embedded in a page, and the PDF
// stays the only place the resume is written.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pdf } from 'pdf-to-img';
import { extractResume } from './resume-text.mjs';

const out = new URL('../public/resume-pages/', import.meta.url);
const source = new URL('../public/resume.pdf', import.meta.url);

// A shorter PDF must not leave an old last page behind.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

let page = 0;
// Scale 3 keeps the small print sharp on a high-density screen.
for await (const image of await pdf(fileURLToPath(source), { scale: 3 })) {
  page += 1;
  await writeFile(new URL(`page-${page}.png`, out), image);
}
// The same PDF also gives the text that /resume shows as HTML. It sits outside
// public/ so it is read at build time, not served as a second copy.
const text = new URL('../lib/generated/resume.json', import.meta.url);
await mkdir(new URL('../lib/generated/', import.meta.url), { recursive: true });
await writeFile(text, JSON.stringify(await extractResume(fileURLToPath(source))));
console.log(`resume: rendered ${page} page(s)`);
