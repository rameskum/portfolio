import type { Metadata } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import localFont from 'next/font/local';
import { LightSwitch } from '@/components/light-switch';
import { profile } from '@/lib/profile';
import { SITE_URL } from '@/lib/seo';
import './globals.css';

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
});

const pixel = localFont({
  src: './fonts/departure-mono.woff2',
  variable: '--font-departure',
});

// Routes declare their own complete metadata via pageMetadata (lib/seo.ts).
// The root only supplies what applies everywhere, including the 404 page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} | ${profile.jobTitle}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.metaDescription,
  // Google needs a declared icon to show one beside the result.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${pixel.variable} font-sans antialiased`}>
        <LightSwitch />
        {children}
      </body>
    </html>
  );
}
