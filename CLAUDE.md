# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio for Ramesh Kumar (rameskum.com): Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 3, deployed on Netlify.

## Commands

Package manager is pnpm (pinned `9.11.0`); Node 24 (`.nvmrc`, `engines` is `>=24 <25`).

```bash
pnpm install
pnpm dev          # render resume pages, then dev server
pnpm build        # render resume pages, then production build; CI runs type-check, test and build (.github/workflows/build.yml)
pnpm type-check   # tsc --noEmit
pnpm test         # vitest run
pnpm start        # serve the production build
```

- `pnpm test` runs vitest over `lib/**/*.test.ts` and `components/**/*.test.tsx` (there are no component tests today). There is no ESLint config. `pnpm lint` runs `next lint`, which Next 16 removed (it fails with "Invalid project directory ... /lint"); rely on `pnpm type-check`, `pnpm test` and `pnpm build`.
- `pnpm build` is the real validation: content is Zod-validated at module load, so a malformed JSON/profile file fails the build.
- `scripts/render-resume.mjs` runs before `dev` and `build` and writes `public/resume.pdf` and `public/resume-pages/` (both gitignored) from `content/resume.json`.

## Architecture

Single-screen site. `app/page.tsx` is `force-static` and renders `components/rack.tsx`: a drawn homelab rack with units for About, the resume, each project and the dog. From 1100px wide a closed page also shows a window and the sleeping dog beside the rack, and the root font size grows with the screen. The only other route is `app/resume` (the resume as static text, then a download and, from 1100px wide, a PDF viewer for the generated `public/resume.pdf`). The homepage works without client JavaScript: each unit is a `<details>` sharing `name="rack"`, and each panel's `id` sits inside its `<details>` so the browser opens it from a fragment such as `/#tallynest`. Avoid `'use client'` and client-side hooks there. The one inline script, in `components/light-switch.tsx`, remembers the light switch; the switch itself is CSS.

The open panel and its `[x]` close control are absolutely placed against `.rk-page` (`app/globals.css`; on short screens wider than 720px they are fixed to the screen instead), so no element between it and them may be positioned or transformed. The `[x]` is part of the `<summary>`, which is why it closes without script.

### Content is data, not JSX

Copy lives in `content/` and is validated by Zod schemas in `lib/schemas.ts`:

- `lib/content.ts` parses `content/{site,socials,projects,about,dog,resume}.json` at module load and exports `site`, `socials`, `projects`, `about`, `dog` and `resume`. Components read content only through these exports. Parsing lives in `buildContent(raw)` so tests can feed it fixtures.
- Every socials and projects item carries `id`, `enabled`, `order`. `enabled` is the visibility switch for those; exports are already enabled-and-sorted. The resume lists have no switch (and the PDF's contact links ignore it): removing a job from the resume means deleting it from `content/resume.json`. A project's `id` is also its address on the homepage.
- `drawing` must be a key from `lib/drawings.ts`; `components/rack-drawings.tsx` draws every key (an exhaustive `Record`, so a missing drawing is a type error). The dog is drawn in `components/dog-drawings.tsx`.
- `lib/profile.ts` parses the flat `key: value` frontmatter of `content/profile.md` with a strict parser and `fs`; the markdown body is not read. It is server-only, so never import it from a client component.
- Adding a field means updating the Zod schema and the JSON together.

### Resume

`content/resume.json` is the only place the resume is written; name, headline, email and links come from `content/profile.md` and `content/socials.json`. `scripts/render-resume.mjs` (run before `dev` and `build`) compiles `scripts/resume.typ` with the Typst npm compiler (fonts and icons in `assets/`) into `public/resume.pdf`, which is gitignored, then turns its pages into pictures (256-colour PNGs, addressed by a hash of their bytes) for phones, which do not display an embedded PDF. `lib/content.ts` validates the JSON with `ResumeSchema` and exports `resume`, and `lib/resume.ts`'s `resumeText()` builds the HTML blocks for `/resume` straight from it, leaving out the email address (the PDF keeps it as a link and carries no phone number; `lib/resume.test.ts` guards this and the summary stating the years in `profile.md`).

`/writing` and `/writing/*` are 301-redirected to the blog in `next.config.ts`.

### SEO

Next.js merges `openGraph`/`twitter` metadata shallowly, so a route that declares only part of the block loses the rest. Every route therefore builds its metadata with `pageMetadata({ path, title, description })` from `lib/seo.ts`, which always returns the complete canonical, Open Graph, and Twitter blocks. The root layout only sets `metadataBase`, the title default/template, the description and the icons. `SITE_URL` and the homepage's ProfilePage JSON-LD (`profilePageJsonLd()`, wrapping the Person from `personJsonLd()` with `sameAs` from the GitHub, LinkedIn and blog socials) also live in `lib/seo.ts`; the name and job title come from `profile`. `app/sitemap.ts` lists only `/` and `/resume`.

### Deployment

Netlify (`netlify.toml`, `@netlify/plugin-nextjs`): `www` to apex 301 redirect and explicit cache headers for static assets. Fingerprinted `/_next/static/*` is immutable; `public/` images and icons are revalidated. `resume.pdf` is never cached, so a deploy replaces it at once; a low `max-age` would not do that, because Cloudflare in front of the site raises it to 4 hours. Dependabot (`.github/dependabot.yml`) opens weekly npm and GitHub Actions update PRs: react packages are grouped, other minor and patch bumps are grouped, and `@types/node` majors are ignored so it does not jump ahead of the Node runtime. The `automerge` job in `build.yml` squash-merges a Dependabot PR once CI passes, unless it contains a major bump (those need a manual review).

## Locked content rules (from README)

Do not change these without being asked:

- Headline: "Senior Backend & Data Engineer | Java, Data Platforms & Cloud Modernization" (in the Person JSON-LD and the resume PDF)
- Location, wherever shown, is "TORONTO · CA" only (never "Open to opportunities")
- Metrics, wherever shown: 20→2 min · weeks→days · −25% overhead
- Experience is "10+ years" everywhere (never "7+")

## Conventions

- Import alias `@/*` maps to the repo root (e.g. `@/lib/content`, `@/components/ui/button`).
- `components/ui/` holds the shadcn-style Button used by `/resume`.
- Colours are tokens in `app/globals.css` (Tailwind 4 `@theme`, dark by default and overridden while the light switch is on), and the two fonts (Schibsted Grotesk, Departure Mono) are set up in `app/layout.tsx`.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `rameskum/portfolio` (via the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.
