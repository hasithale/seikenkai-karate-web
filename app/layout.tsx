import type { Metadata } from 'next';
import { Header, Footer } from '@/components/shell';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  title: {default: 'Seikenkai Karate Team', template: '%s | Seikenkai Karate Team'},
  description: site.description,
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  const organization = { '@context': 'https://schema.org', '@type': 'SportsOrganization', name: site.name, alternateName: site.japanese, ...(site.url ? {url:site.url, logo:new URL('/images/logo.webp',site.url).href} : {}) };
  return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization).replace(/</g,'\\u003c')}}/></body></html>;
}
