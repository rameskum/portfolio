import { createHash } from 'crypto';
import { readFileSync } from 'fs';
import { join } from 'path';
import type { Metadata } from 'next';
import { socials } from './content';
import { profile } from './profile';

// Shared SEO building blocks. Next.js merges metadata shallowly at the
// `openGraph`/`twitter` keys, so every page must declare a complete block
// (including images and card type). `pageMetadata` does that, so a page
// cannot ship a partial one.
//
// Server-only: this imports the profile, which reads from disk.

export const SITE_URL = 'https://rameskum.com';
export const SITE_NAME = profile.name;

// Link previews (LinkedIn, Slack, Cloudflare) cache the image by its address,
// so the address carries a short hash of the file's bytes: a new image gets a
// new address and the old cached card is no longer used. The plain path keeps
// serving the same file.
export const OG_IMAGE_PATH = '/og-image.png';

export function ogImageHash(file: Buffer): string {
  return createHash('sha256').update(file).digest('hex').slice(0, 8);
}

const OG_IMAGE_HASH = ogImageHash(readFileSync(join(process.cwd(), 'public', 'og-image.png')));

const OG_IMAGE = {
  url: `${OG_IMAGE_PATH}?v=${OG_IMAGE_HASH}`,
  width: 1200,
  height: 630,
} as const;

const OG_BASE = {
  type: 'website' as const,
  locale: 'en_US',
  siteName: SITE_NAME,
};

const TWITTER_CARD = {
  card: 'summary_large_image' as const,
  images: [OG_IMAGE.url],
};

// Complete metadata for one route. `path` is relative to the site root
// (e.g. '/resume'); `title` is the full document title.
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      ...OG_BASE,
      title,
      description,
      url: path,
      images: [{ ...OG_IMAGE, alt: title }],
    },
    twitter: {
      ...TWITTER_CARD,
      title,
      description,
    },
  };
}

// Profiles that separate this person from others with the same name.
const SAME_AS_IDS = ['github', 'linkedin', 'blog'];

export function personJsonLd() {
  return {
    '@type': 'Person',
    name: profile.name,
    url: SITE_URL,
    jobTitle: profile.jobTitle,
    description: `${profile.headline}. ${profile.metaDescription}`,
    sameAs: socials.filter((link) => SAME_AS_IDS.includes(link.id)).map((link) => link.href),
    knowsAbout: [
      'Java',
      'Spring Boot',
      'Microservices',
      'REST APIs',
      'Docker',
      'Kubernetes',
      'Apache Iceberg',
      'Data Engineering',
    ],
  };
}

// The homepage is the person's profile page; Google reads the Person as its
// main entity.
export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL,
    mainEntity: personJsonLd(),
  };
}
