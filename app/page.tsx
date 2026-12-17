import type { Metadata } from 'next';
import { Rack } from '@/components/rack';
import { profile } from '@/lib/profile';
import { pageMetadata, profilePageJsonLd } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: `${profile.name} - ${profile.jobTitle}`,
  description: profile.metaDescription,
});

// Fully static: served from the CDN edge, no server round-trip on first paint.
export const dynamic = 'force-static';

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd()) }}
      />
      <Rack />
    </>
  );
}
