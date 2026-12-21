import Image from 'next/image';
import Link from 'next/link';
import { Award, BookOpen, CalendarDays, Dumbbell, Scale, Trophy } from 'lucide-react';
import { AchievementsSlider, Gallery, Videos } from '@/components/interaction';
import { ClassCards } from '@/components/programs';
import { Action, CallToAction, Heading, pageMetadata, Picture } from '@/components/ui';
import { branches, headmasters, media, site } from '@/lib/site';

export const metadata = pageMetadata('/', site.description);

const heroLinks = [
  { title: 'Karate Training', href: '/classes/karate', Icon: Dumbbell },
  { title: 'Grading System', href: '/resources/rules', Icon: Award },
  { title: 'Karate Syllabus', href: '/resources/syllabus', Icon: BookOpen },
  { title: 'Rules & Regulations', href: '/resources/rules', Icon: Scale },
  { title: 'Classes & Schedule', href: '/classes', Icon: CalendarDays },
  { title: 'Events & Achievements', href: '#achievements', Icon: Trophy },
];

export default function Home() {
  return <>
    <section className="home-hero">
      <picture className="picture backdrop home-hero-backdrop">
        <source media="(max-width: 700px)" srcSet="/images/hero-mobile.webp"/>
        <Image src="/images/hero-desktop.webp" alt="" fill sizes="100vw" preload/>
      </picture>
      <div className="wrap home-copy">
        <p className="hero-kanji" aria-hidden="true">松濤館空手道</p>
        <div className="home-hero-text">
          <p className="hero-kicker">Japan Shotokan Karate do</p>
          <h1>SEIKENKAI</h1>
          <p className="hero-region">SRI LANKA</p>
          <p className="hero-values"><span>TRADITION</span><span>DISCIPLINE</span><span>DEVELOPMENT</span></p>
          <p className="hero-description">The official Sri Lankan branch of Japan Shotokan Karate do Seikenkai, dedicated to the authentic practice and development of Shotokan Karate-Do.</p>
          <div className="hero-actions"><Action href="/classes">Explore Classes</Action><Action href="/registration" outline>Join Now</Action></div>
        </div>
      </div>
      <nav className="hero-quick-links" aria-label="Explore Seikenkai">
        {heroLinks.map(({title, href, Icon}) => <Link href={href} key={title}><Icon size={27} strokeWidth={1.7} aria-hidden="true"/><span>{title}</span></Link>)}
      </nav>
    </section>
    <section className="about" id="about"><div className="wrap about-grid"><div><p className="eyebrow">About Seikenkai</p><h2>A Leading Shotokan Karate Association in Sri Lanka</h2><p>Seikenkai brings traditional Japanese Shotokan Karate to students across Sri Lanka. We teach with an emphasis on discipline, respect and steady improvement, helping students build confidence in and beyond the dojo.</p><Action href="/resources/syllabus" outline>Explore Our Training</Action></div><div className="values"><div><span aria-hidden="true">◎</span><p><strong>Traditional Shotokan</strong><br/>Guided, progressive instruction</p></div><div><span aria-hidden="true">◇</span><p><strong>Training for All Ages</strong><br/>Children, youth and adults</p></div><div><span aria-hidden="true">✧</span><p><strong>Character & Fitness</strong><br/>Respect, focus and confidence</p></div></div></div></section>
    <section className="wrap section home-section"><Heading title="Our Classes">Holistic training for the body, mind and character.</Heading><ClassCards/></section>
    <section id="branches" className="branch-section"><div className="wrap section home-section"><Heading title="Our Branches & Headmasters">Meet our association leadership and explore our branches.</Heading>
      <div className="grid two headmasters">
        {headmasters.map(({name, role, affiliation, portrait}) => (
          <article key={name} className="card headmaster">
            <Picture src={portrait} alt={name} placeholder="Portrait coming soon" className="headmaster-portrait"/>
            <div className="card-body">
              <h3>{name}</h3>
              <p className="small-label">{role}</p>
              <p>{affiliation.map(line => <span key={line}>{line}</span>)}</p>
            </div>
          </article>
        ))}
      </div>
      <h3 className="ruled">Branch Profiles</h3>
      <div className="grid four">{branches.map(branch => <article className="card branch" key={branch.id}>
        <Picture src={branch.image} alt={branch.name} placeholder="Branch image coming soon"/><h3>{branch.name}</h3><div className="card-body"><div className="branch-profile"><Picture src={branch.portrait} alt={branch.headmaster} placeholder="Photo pending"/><div><span className="small-label">Headmaster</span><strong>{branch.headmaster}</strong></div></div>
        {branch.rank && <p>{branch.rank}</p>}<p>{branch.location}</p><details><summary>View Branch</summary><p>{branch.schedule || "Training schedule coming soon."}</p>{branch.phone ? <a className="text-link" href={'tel:'+branch.phone}>{branch.phone}</a> : <p>Contact number coming soon.</p>}<Link className="text-link" href={'/registration?branch='+branch.id}>Register interest →</Link></details></div>
      </article>)}</div>
    </div></section>
    <section id="achievements" className="wrap section" aria-label="Achievements"><AchievementsSlider/></section>
    <section className="wrap section home-section"><Heading title="Image Gallery">Karate and yoga training, competitions and association events.</Heading><Gallery/></section>
    <section className="wrap section home-section"><Heading title="Video Clips">Training highlights, competitions and demonstrations.</Heading><Videos/></section>
    <CallToAction image={media.poster}/>
  </>;
}
