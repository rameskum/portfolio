// Turns public/resume.pdf into one picture per page for the homepage. Phones do
// not display a PDF embedded in a page, and the PDF stays the only place the
// resume is written.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pdf } from 'pdf-to-img';

const out = new URL('../public/resume-pages/', import.meta.url);
const source = new URL('../public/resume.pdf', import.meta.url);

// A shorter PDF must not leave an old last page behind.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

let page = 0;
// Scale 2 keeps the small print sharp on a high-density screen.
for await (const image of await pdf(fileURLToPath(source), { scale: 2 })) {
  page += 1;
  await writeFile(new URL(`page-${page}.png`, out), image);
}
console.log(`resume: rendered ${page} page(s)`);
