'use client';

import Link from 'next/link';
import { ChevronDown, Menu, Play, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode, type KeyboardEvent } from 'react';
import { classes, gallery, media, pages, site, syllabus, videos, type Route } from '@/lib/site';
import { Picture } from './ui';

const menus: {title: string; href: Route; links?: Route[]}[] = [
  {title: 'Home', href: '/'}, {
    title: 'Classes',
    href: '/classes',
    links: [
      '/classes/karate',
      '/classes/yoga',
      // '/classes/wickramagalle-sports-academy',
      // '/classes/knuckle-craft-combat-academy',
      // '/classes/bodycombat-hiit',
    ],
  },
  {title: 'Resources', href: '/resources', links: ['/resources/syllabus','/resources/rules']}, {title: 'Contact Us', href: '/contact'},
];

export function Navigation() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState('');
  const [mobile, setMobile] = useState(false);
  const nav = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) {
        setExpanded('');
        setMobile(false);
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  useEffect(() => {
    if (!mobile) return;
    const query = matchMedia('(max-width: 900px)');
    const update = () => { if (!query.matches) setMobile(false); };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    query.addEventListener('change', update);
    return () => { document.body.style.overflow = previous; query.removeEventListener('change', update); };
  }, [mobile]);

  function close() { setExpanded(''); setMobile(false); }
  return <div ref={nav} onKeyDown={event => {
    if (event.key !== 'Escape') return;
    if (expanded) {
      document.getElementById('toggle'+expanded)?.focus();
      setExpanded('');
    } else if (mobile) {
      toggle.current?.focus();
      close();
    }
  }}>
    <button ref={toggle} className="mobile-toggle" type="button" aria-label={mobile?'Close navigation':'Open navigation'} aria-controls="navigation" aria-expanded={mobile} onClick={() => mobile ? close() : setMobile(true)}>{mobile?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}</button>
    <nav id="navigation" aria-label="Main navigation" className={'navigation '+(mobile?'is-open':'')}>
      {menus.map(item => <div className="nav-group" key={item.href}>
        <div className={'nav-item '+(pathname === item.href || pathname.startsWith(item.href+'/') ? 'active':'')}>
          <Link href={item.href} onClick={close} aria-current={pathname === item.href ? 'page' : undefined}>{item.title}</Link>
          {item.links && <button id={'toggle'+item.href} aria-label={'Toggle '+item.title+' links'} aria-expanded={expanded===item.href} aria-controls={'menu'+item.href} onClick={() => setExpanded(expanded===item.href?'':item.href)}><ChevronDown size={16} aria-hidden="true"/></button>}
        </div>
        {item.links && <div className="dropdown" id={'menu'+item.href} hidden={expanded!==item.href}>{item.links.map(link => <Link key={link} href={link} onClick={close} aria-current={pathname===link?'page':undefined}>{pages[link]}</Link>)}</div>}
      </div>)}
      <Link className="button" href="/registration" onClick={close} aria-current={pathname==='/registration'?'page':undefined}>Join Now <span aria-hidden="true">→</span></Link>
    </nav>
  </div>;
}

export function Dialog({title, children, onClose, onKeyDown, className}: {title: string; children: ReactNode; onClose: () => void; onKeyDown?: (event: KeyboardEvent) => void; className?: string}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const origin = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => { dialog?.close(); origin?.focus(); };
  }, []);
  return <dialog className={className} aria-label={title} ref={ref} onCancel={event => {event.preventDefault(); onClose();}} onKeyDown={event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    onKeyDown?.(event);
  }} onClick={event => {if (event.target === event.currentTarget) onClose();}}>
    <div className="dialog-inner"><div className="dialog-heading"><h2>{title}</h2><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={21} aria-hidden="true"/></button></div>{children}</div>
  </dialog>;
}

export function WhatsApp() {
  const [open, setOpen] = useState(false);
  const number = site.whatsapp.replace(/\D/g,'');
  const href = 'https://wa.me/'+number+'?text='+encodeURIComponent('Hello Seikenkai Karate Team! I would like to know more about your classes.');
  return <>{/^\d{8,15}$/.test(number)
    ? <a className="whatsapp" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"/>
    : <button className="whatsapp" type="button" aria-label="Chat on WhatsApp" onClick={() => setOpen(true)}/>}
    {open && <Dialog title="Chat on WhatsApp" onClose={() => setOpen(false)}><p>The association’s WhatsApp number will be listed here when available.</p><Link className="text-link" href="/contact" onClick={() => setOpen(false)}>Open the contact page →</Link></Dialog>}</>;
}

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (video.current) {
      video.current.defaultPlaybackRate = 0.75;
      video.current.playbackRate = 0.75;
    }
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (query.matches) video.current?.pause();
      else void video.current?.play().catch(() => {});
    };
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  if (!site.heroVideo || failed) return null;
  return <video ref={video} src={site.heroVideo} poster={media.poster} muted playsInline loop preload="none" aria-hidden="true" onError={() => setFailed(true)}/>;
}

const achievementPhotos = [
  { src: '/images/gallery/achievement-1.webp', title: 'Representing Sri Lanka', description: 'Sri Lankan karate athletes line up in their competition uniforms.', alt: 'Sri Lankan karate athletes wearing white uniforms and blue belts' },
  { src: '/images/gallery/achievement-2.webp', title: 'South Asian Karate Championship', description: 'Medals and certificates from the 2016 championship in New Delhi, India.', alt: 'Three karate athletes holding medals and certificates' },
  { src: '/images/gallery/achievement-3.webp', title: 'Championship Medalists', description: 'Athletes with their medals at the South Asian Karate Championship.', alt: 'Three medalists in navy jackets and blue belts' },
  { src: '/images/gallery/national-karate-championship-team-kata.webp', title: 'National Karate Championship — Team Kata', description: 'The Team Kata athletes with their medals and certificates.', alt: 'Three karate athletes in white uniforms holding medals and certificates', portrait: true },
];

export function AchievementsSlider() {
  const [active, setActive] = useState(0);
  const count = achievementPhotos.length;
  const move = (step: number) => setActive(index => (index + step + count) % count);
  const photo = achievementPhotos[active];

  return <div className="achievements-slider" role="group" aria-label="Achievement photos" onKeyDown={event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }}>
    <div className="achievements-stage">
      <div className="achievement-slide" key={photo.src}>
        <div className="achievement-copy" aria-live="polite">
          <p className="eyebrow">Achievements</p>
          <h2>{photo.title}</h2>
          <p>{photo.description}</p>
        </div>
        <Picture src={photo.src} alt={photo.alt} className={photo.portrait ? 'achievement-photo achievement-portrait' : 'achievement-photo'} />
      </div>
      <button type="button" className="achievement-arrow achievement-previous" aria-label="Previous achievement photo" onClick={() => move(-1)}><ChevronDown aria-hidden="true" /></button>
      <button type="button" className="achievement-arrow achievement-next" aria-label="Next achievement photo" onClick={() => move(1)}><ChevronDown aria-hidden="true" /></button>
      <div className="achievement-dots">
        {achievementPhotos.map(({src, title}, index) => <button type="button" key={src} aria-label={`Show slide ${index + 1}: ${title}`} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)} />)}
      </div>
    </div>
  </div>;
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const move = (step: number) => setActive(index => index === null ? null : (index+step+gallery.length)%gallery.length);
  const item = active === null ? undefined : gallery[active];
  return <><div className="gallery-grid">{gallery.map((photo, index) => <button className="media-button" key={photo.title} onClick={() => setActive(index)}><Picture src={photo.src} alt={photo.title} placeholder="Gallery photo coming soon" className={photo.contain ? 'gallery-contained' : ''}/><strong>{photo.title}</strong></button>)}</div>
    {item && <Dialog title={item.title} onClose={() => setActive(null)} onKeyDown={event => {
      if (event.key==='ArrowLeft' || event.key==='ArrowRight') {event.preventDefault(); move(event.key==='ArrowLeft'?-1:1);}
    }}><Picture src={item.src} alt={item.title} placeholder="Gallery photo coming soon" className="gallery-full-image"/><div className="dialog-actions"><button className="button" onClick={() => move(-1)}>Previous</button><span aria-live="polite">{(active ?? 0)+1} / {gallery.length}</span><button className="button" onClick={() => move(1)}>Next</button></div></Dialog>}</>;
}

export function Videos() {
  const [active, setActive] = useState<(typeof videos)[number]>();
  const [failed, setFailed] = useState(false);
  return <><div className="grid three">{videos.map(video => <button className="media-button video-card" key={video.title} onClick={() => {setFailed(false); setActive(video);}}><Picture src={video.thumbnail} placeholder="Training clip coming soon"/><strong><Play size={15} aria-hidden="true"/> {video.title}{video.duration && ' · '+video.duration}</strong></button>)}</div>
    {active && <Dialog title={active.title} onClose={() => setActive(undefined)}>{active.src && !failed
      ? <video className="player" src={active.src} controls playsInline onError={() => setFailed(true)}/>
      : active.embed && /^https:\/\/(www\.youtube-nocookie\.com\/embed\/|player\.vimeo\.com\/video\/)[\w-]+\/?$/.test(active.embed)
        ? <iframe className="player" src={active.embed} title={active.title} allowFullScreen/>
        : <p>Training video clip coming soon.</p>}</Dialog>}</>;
}

export function SyllabusTabs() {
  const [active, setActive] = useState(0);
  return <>
    <div className="tabs" role="tablist" aria-label="Syllabus topics">{syllabus.map(([title],index) => <button role="tab" id={'topic-'+index} aria-controls={'lesson-'+index} aria-selected={active===index} tabIndex={active===index?0:-1} key={title} onClick={() => setActive(index)} onKeyDown={event => {
      const targets: Record<string,number> = {ArrowLeft: (index+syllabus.length-1)%syllabus.length, ArrowRight:(index+1)%syllabus.length, Home:0, End:syllabus.length-1};
      const next = targets[event.key];
      if (next === undefined) return;
      event.preventDefault(); setActive(next); document.getElementById('topic-'+next)?.focus();
    }}>{title}</button>)}</div>
    {syllabus.map(([title, text],index) => <section className="lesson" key={title} role="tabpanel" id={'lesson-'+index} aria-labelledby={'topic-'+index} hidden={active!==index} tabIndex={0}><h2>{title==='Overview'?'Syllabus Overview':title}</h2><p>{text}</p><Picture src={classes[0].detail} alt="Shotokan karate practice in a dojo"/></section>)}
  </>;
}
