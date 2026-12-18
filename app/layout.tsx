import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { profile } from '@/data/profile';

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time, so link previews resolve to the live domain automatically.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000';
const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  title,
  description: profile.intro,
  metadataBase: new URL(siteUrl),
  openGraph: { title, description: profile.intro, type: 'profile', images: [profile.portrait] },
  twitter: { card: 'summary_large_image', title, description: profile.intro, images: [profile.portrait] },
};

export const viewport: Viewport = { themeColor: '#fbfbfd' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header /><main>{children}</main><Footer /></body></html>;
}
