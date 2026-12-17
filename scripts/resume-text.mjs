// Reads the resume's text out of public/resume.pdf as headings, paragraphs and
// lists, so /resume can show it as HTML. The PDF is tagged, so its structure
// tree already says which text is a heading, a list item or a job's title line.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

// pdfjs-dist is not a direct dependency: pdf-to-img brings it, and pnpm hides
// it from the project's own root, so it is found from pdf-to-img.
async function loadPdfjs() {
  const fromHere = createRequire(import.meta.url);
  const fromPdfToImg = createRequire(fromHere.resolve('pdf-to-img'));
  const file = fromPdfToImg.resolve('pdfjs-dist/legacy/build/pdf.mjs');
  return import(pathToFileURL(file).href);
}

// A line that ends in a hyphen or slash continues on the next line without a
// space ("end-" "user", "OAuth2/" "OIDC").
export function joinLines(lines) {
  let out = '';
  for (const raw of lines) {
    const line = raw.replace(/\s+/g, ' ').trim();
    if (!line) continue;
    out += out && !/[-/]$/.test(out) ? ` ${line}` : line;
  }
  return out.replace(/ ([,.;:])/g, '$1');
}

// Text of each marked-content id on a page, one string per line break.
async function pageText(page) {
  const { items } = await page.getTextContent({ includeMarkedContent: true });
  const byId = new Map();
  const open = [];
  for (const item of items) {
    if (item.type === 'beginMarkedContentProps' || item.type === 'beginMarkedContent') {
      open.push(item.id);
    } else if (item.type === 'endMarkedContent') {
      open.pop();
    } else {
      const id = [...open].reverse().find(Boolean);
      if (!id) continue;
      const lines = byId.get(id) ?? [''];
      lines[lines.length - 1] += item.str;
      if (item.hasEOL) lines.push('');
      byId.set(id, lines);
    }
  }
  return byId;
}

function textOf(node, byId, skip = () => false) {
  if (node.type === 'content') return byId.get(node.id) ?? [];
  if (skip(node)) return [];
  return (node.children ?? []).flatMap((child) => textOf(child, byId, skip));
}

const hasRole = (node, role) =>
  node.role === role || (node.children ?? []).some((child) => hasRole(child, role));

function blocksOf(node, byId, out) {
  const text = (n, skip) => joinLines(textOf(n, byId, skip));
  switch (node.role) {
    case 'H1':
      out.push({ type: 'h1', text: text(node) });
      return;
    case 'H2':
      out.push({ type: 'h2', text: text(node) });
      return;
    case 'L':
      out.push({
        type: 'list',
        items: (node.children ?? []).map((li) =>
          text(li, (n) => n.role === 'Lbl'),
        ),
      });
      return;
    case 'P':
    case 'Span': {
      // The contact line, the linked paragraph before the first section, holds
      // the phone number and email; the page leaves it out.
      if (hasRole(node, 'Link') && !out.some((block) => block.type === 'h2')) return;
      const [first, ...rest] = node.children ?? [];
      // "Label: value" lines open with a Span holding the label.
      if (node.role === 'P' && first?.role === 'Span' && rest.length > 0) {
        out.push({
          type: 'p',
          label: text(first),
          text: joinLines(rest.flatMap((child) => textOf(child, byId))),
        });
        return;
      }
      const value = text(node);
      if (value) out.push({ type: 'p', text: value });
      return;
    }
    case 'Div': {
      const kids = node.children ?? [];
      // A job or school: one Div holds the title line, another the dates.
      if (kids.length > 0 && kids.every((kid) => kid.role === 'Div')) {
        out.push({ type: 'h3', text: text(kids[0]) });
        if (kids[1]) out.push({ type: 'p', text: text(kids[1]) });
        return;
      }
      for (const kid of kids) blocksOf(kid, byId, out);
      return;
    }
    default:
      for (const kid of node.children ?? []) blocksOf(kid, byId, out);
  }
}

// Phone numbers have no place in public page text.
const PHONE = /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;

export async function extractResume(pdfPath) {
  const pdfjs = await loadPdfjs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(readFileSync(pdfPath)) }).promise;
  const blocks = [];
  for (let n = 1; n <= doc.numPages; n += 1) {
    const page = await doc.getPage(n);
    blocksOf(await page.getStructTree(), await pageText(page), blocks);
  }
  // A list can run onto the next page.
  const merged = [];
  for (const block of blocks) {
    const last = merged[merged.length - 1];
    if (block.type === 'list' && last?.type === 'list') last.items.push(...block.items);
    else merged.push(block);
  }
  if (merged.length === 0) throw new Error('resume: no text found in the PDF');
  const leaked = JSON.stringify(merged).match(PHONE);
  if (leaked) throw new Error('resume: a phone number reached the page text');
  return merged;
}
