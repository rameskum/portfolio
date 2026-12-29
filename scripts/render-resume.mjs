// Draws the resume PDF from content/resume.json (layout in scripts/resume.typ),
// then one picture per page for the homepage. Phones do not display a PDF
// embedded in a page. content/resume.json stays the only place the resume is
// written; public/resume.pdf is a build output and not tracked in Git.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { NodeCompiler } from '@myriaddreamin/typst-ts-node-compiler';
import { pdf } from 'pdf-to-img';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = fileURLToPath(new URL('../public/resume.pdf', import.meta.url));
const out = new URL('../public/resume-pages/', import.meta.url);

const compiler = NodeCompiler.create({ workspace: root, fontArgs: [{ fontPaths: ['assets/fonts'] }] });
await writeFile(source, compiler.pdf({ mainFilePath: 'scripts/resume.typ' }));

// A shorter PDF must not leave an old last page behind.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

let page = 0;
// Scale 3 keeps the small print sharp on a high-density screen.
for await (const image of await pdf(source, { scale: 3 })) {
  page += 1;
  // A page is text and a few flat colours, so 256 colours look the same at
  // well under half the size.
  const small = await sharp(image).png({ palette: true, compressionLevel: 9 }).toBuffer();
  await writeFile(new URL(`page-${page}.png`, out), small);
}
console.log(`resume: drew the PDF and ${page} page picture(s)`);
