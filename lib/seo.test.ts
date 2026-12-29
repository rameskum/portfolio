import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, expect, it } from 'vitest';
import { contentHash } from './hash';
import { OG_IMAGE_PATH, pageMetadata, profilePageJsonLd, SITE_URL } from './seo';
import { profile } from './profile';

const ogImageUrl = `${OG_IMAGE_PATH}?v=${contentHash(readFileSync(join(process.cwd(), 'public', 'og-image.png')))}`;

describe('pageMetadata', () => {
  const meta = pageMetadata({ path: '/resume', title: 'Resume | Ada', description: 'About Ada' });

  it('sets the canonical path and an absolute document title', () => {
    expect(meta.alternates?.canonical).toBe('/resume');
    expect(meta.title).toEqual({ absolute: 'Resume | Ada' });
    expect(meta.description).toBe('About Ada');
  });

  it('declares a complete Open Graph block that matches the document title', () => {
    expect(meta.openGraph).toMatchObject({
      type: 'website',
      siteName: profile.name,
      title: 'Resume | Ada',
      description: 'About Ada',
      url: '/resume',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Resume | Ada' }],
    });
  });

  it('addresses the image by a version that changes with its bytes', () => {
    expect(contentHash(Buffer.from('card v1'))).not.toBe(contentHash(Buffer.from('card v2')));
    expect(contentHash(Buffer.from('card v1'))).toMatch(/^[0-9a-f]{8}$/);
    expect(ogImageUrl).toMatch(/^\/og-image\.png\?v=[0-9a-f]{8}$/);
  });

  it('declares a complete Twitter block', () => {
    expect(meta.twitter).toMatchObject({
      card: 'summary_large_image',
      title: 'Resume | Ada',
      description: 'About Ada',
      images: [ogImageUrl],
    });
  });
});

describe('site identity', () => {

  it('has a site URL without a trailing slash', () => {
    expect(SITE_URL).toMatch(/^https:\/\/[^/]+$/);
  });

  it('builds a ProfilePage whose main entity is the Person, linked to GitHub, LinkedIn and the blog', () => {
    expect(profilePageJsonLd()).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: profile.name,
        url: SITE_URL,
        jobTitle: profile.jobTitle,
        description: expect.stringContaining(
          'Senior Backend & Data Engineer | Java, Data Platforms & Cloud Modernization.',
        ),
        sameAs: [
          'https://github.com/rameskum',
          'https://linkedin.com/in/rameskum',
          'https://blogs.rameskum.com',
        ],
      },
    });
  });
});
