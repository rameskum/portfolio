# Ramesh Kumar — Portfolio

Personal portfolio site for Ramesh Kumar, senior backend & data engineer. Live at [rameskum.com](https://rameskum.com).

A one-screen homepage drawn as a room with a homelab rack and a sleeping dog: each unit opens a page about me, a project, the resume or the dog. A `/resume` page shows the resume as text, generated from the PDF, with the PDF viewer and a download.

## Tech Stack

- **Next.js 16** (App Router) with TypeScript and **React 19**
- **Tailwind CSS 4**, with the rack drawn in plain CSS and inline SVG
- **Zod 4** for build-time validation of the content files
- **pdf-to-img**, a build-only dependency that pictures the resume pages; its pdfjs also reads the resume text

## Design

- Dark by default, with a light switch in the corner that remembers the choice; green accent (`#1f7a4f`)
- Departure Mono for the rack's labels and headings, Schibsted Grotesk for the rest, both served from the site
- The whole homepage grows with a large screen; narrower screens drop the window and put the dog on the rack
- The homepage's only script of its own remembers the light switch: units are native `<details>` elements sharing one name, and each has an address such as `/#tallynest`

## Content

Edit files, not React:

- `content/profile.md` — name, job title, headline and SEO descriptions
- `content/projects.json` — one entry per project unit, with `enabled` and `order`
- `content/about.json`, `content/dog.json` — the About and dog units
- `content/socials.json` — the links under the name
- `content/site.json` — the hint, labels and resume path
- `public/resume.pdf` — the resume. It is written only here: replace the file and the next build redraws the pages on the homepage and rewrites the text on `/resume`

## Routes

- `/` — the rack
- `/resume` — the resume as text read from the PDF, a PDF viewer and a download
- `/writing`, `/writing/*` — 301 redirect to `blogs.rameskum.com`

## Development

```bash
pnpm install
pnpm dev          # Render the resume pages, then start the dev server
pnpm build        # Render the resume pages, then build for production
pnpm type-check   # tsc --noEmit
pnpm test         # vitest run
```

## Deployment

Netlify (`netlify.toml`): builds with `pnpm build`, publishes `.next`. `www.rameskum.com` 301-redirects to the apex domain.

## Locked content

- Headline: "Senior Backend & Data Engineer | Java, Data Platforms & Cloud Modernization"
- Location, wherever shown: "TORONTO · CA" only (never "Open to opportunities")
- Metrics, wherever shown: 20→2 min · weeks→days · −25% overhead
- Experience: 10+ years everywhere (never 7+)

## Version history

- **v4** — Homelab rack: About, projects, resume and the dog
- v3 — Editorial engineer (Next.js App Router full rewrite; was CRA + Sass)
- v2 — dark + teal (rejected)
- v1 — sky theme CRA
