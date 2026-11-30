import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { media, pages, site, type Route } from '@/lib/site';

export function Action({href, children, outline = false}: {href: string; children: ReactNode; outline?: boolean}) {
  return <Link className={'button'+(outline?' outline':'')} href={href}>{children}<span aria-hidden="true">→</span></Link>;
}

export function Picture({src, alt = '', placeholder = 'Image coming soon', className = '', priority = false}: {src?: string; alt?: string; placeholder?: string; className?: string; priority?: boolean}) {
  return <div className={'picture '+className}>{src
    ? <Image src={src} alt={alt} fill sizes={className.includes('backdrop') ? '100vw' : '(max-width: 700px) 100vw, 50vw'} preload={priority}/>
    : <span className="placeholder"><span aria-hidden="true">◇</span>{placeholder}</span>}</div>;
}

export function Heading({title, children, eyebrow}: {title: string; children?: ReactNode; eyebrow?: string}) {
  return <div className="section-heading">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{children && <p>{children}</p>}</div>;
}

export function Hero({route, subtitle, description, image}: {route: Exclude<Route,'/'>; subtitle: string; description: string; image: string}) {
  const parent = (route.split('/').length > 2 ? '/'+route.split('/')[1] : undefined) as Route | undefined;
  return <>
    <section className="page-hero">
      <Picture src={image} className="backdrop" priority/>
      <div className="wrap hero-copy"><p className="eyebrow" lang="ja">{site.japanese}</p><h1>{pages[route]}</h1><p className="hero-subtitle">{subtitle}</p><p>{description}</p></div>
    </section>
    <nav aria-label="Breadcrumb" className="crumb"><div className="wrap"><Link href="/">Home</Link><span aria-hidden="true">›</span>{parent && <><Link href={parent}>{pages[parent]}</Link><span aria-hidden="true">›</span></>}<span aria-current="page">{pages[route]}</span></div></nav>
  </>;
}

export function CallToAction({title = 'Start Your Karate Journey Today!', href = '/registration', image = media.banners[1], label = 'Register Now'}: {title?: string; href?: string; image?: string; label?: string}) {
  return <section className="cta"><Picture src={image} className="backdrop"/><div className="wrap cta-inner"><div><h2>{title}</h2><p>Build discipline, confidence and fitness with Seikenkai.</p></div>{href.startsWith('tel:') ? <a className="button" href={href}>{label}</a> : <Action href={href}>{label}</Action>}</div></section>;
}

export function pageMetadata(route: Route, description: string): Metadata {
  return {
    title: route === '/' ? 'Shotokan Karate in Sri Lanka' : pages[route],
    description,
    alternates: site.url ? { canonical: new URL(route, site.url) } : undefined,
    openGraph: {title: pages[route]+' | Seikenkai', description, images: site.url ? [new URL(media.poster, site.url)] : undefined},
  };
}
