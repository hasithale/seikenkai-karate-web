import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { cacheLife } from 'next/cache';
import { media, site } from '@/lib/site';
import { Navigation, WhatsApp } from './interaction';

function Brand() {
  return <Link className="brand" href="/"><Image src={media.logo} alt="" width={64} height={56}/><span><strong lang="ja">{site.japanese}</strong><small>{site.name}</small></span></Link>;
}

export function Header() {
  return <header className="site-header"><div className="wrap header-inner"><Brand/><Navigation/></div></header>;
}

async function CopyrightYear() {
  'use cache';
  cacheLife('days');
  return new Intl.DateTimeFormat('en', {year:'numeric', timeZone:'Asia/Colombo'}).format(new Date());
}

const footerLinks = [
  ['Home', '/'],
  ['Classes', '/classes'],
  ['Resources', '/resources'],
  ['Registration', '/registration'],
  ['Contact Us', '/contact'],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-intro">
          <Brand/>
          <p>Traditional Shotokan Karate and wellness training for the Seikenkai community in Sri Lanka.</p>
          <Link className="footer-join" href="/registration">Join Seikenkai <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Quick Links</h2>
          <ul className="footer-links">
            {footerLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div className="footer-contact">
          <h2>Contact Us</h2>
          <p><MapPin size={17} aria-hidden="true"/>{site.location}</p>
          {site.phone && <a href={'tel:'+site.phone}>{site.phone}</a>}
          {site.email && <a href={'mailto:'+site.email}>{site.email}</a>}
          {site.social.map(item => <a key={item.name} href={item.url}>{item.name}</a>)}
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>© <CopyrightYear/> {site.name}. All rights reserved.</span>
        <span className="footer-credit">Web Solution Designed &amp; Developed by <a href="https://pixelcreativesolutions.tech/" target="_blank" rel="noopener noreferrer">Pixel Creative Solutions</a></span>
      </div>
      <WhatsApp/>
    </footer>
  );
}
