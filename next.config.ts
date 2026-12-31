import type { NextConfig } from 'next';

const BLOG_URL = 'https://blogs.rameskum.com';

// The same set the blog sends from its netlify.toml.
const SECURITY_HEADERS = [
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  // SAMEORIGIN, not DENY: /resume shows resume.pdf in a frame.
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  async redirects() {
    // Writing moved to the blog: /writing/* now lives on blogs.rameskum.com.
    // Old article slugs don't map 1:1 to blog slugs, so everything lands on the blog home.
    return [
      {
        source: '/writing',
        destination: BLOG_URL,
        permanent: true,
      },
      {
        source: '/writing/:slug*',
        destination: BLOG_URL,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
