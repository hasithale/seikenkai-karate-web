'use client';

import { useState } from 'react';
import { ArrowUpRight, Award, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { Dialog } from '@/components/interaction';
import { Picture } from '@/components/ui';

type HeadmasterCardProps = {
  name: string;
  role: string;
  affiliation: string[];
  portrait?: string;
};

const credentials = [
  { title: '7th Dan', detail: 'World Karate-do Federation · 2015', Icon: ShieldCheck },
  { title: '7th Dan', detail: 'Sri Lanka Karate-do Federation · 2015', Icon: ShieldCheck },
  { title: '5th Dan', detail: 'Nihon Shotokan Karate-Do Federation, Japan · 2011', Icon: ShieldCheck },
  { title: 'Asian Karate Referee', detail: 'Asian Karate-do Federation · 2007–present', Icon: Award },
  { title: 'World Karate Judge', detail: 'World Karate Federation · 2015–present', Icon: Award },
  { title: 'Karate Sports Commissioner', detail: 'South Asian Karate Federation', Icon: Award },
];

const career = [
  {
    period: '2024 — PRESENT',
    role: 'Operational Manager',
    organization: 'Flowco Lanka (Pvt) Ltd',
    detail: 'Revitalised fuel and sub-surface ATG infrastructure nationally.',
  },
  {
    period: '2021 — 2024',
    role: 'Assistant General Manager',
    organization: 'Sri Lanka Dutch Trails Pvt. Ltd.',
    detail: 'Led strategic initiatives, service improvements and cross-functional teams.',
  },
  {
    period: '2003 — 2015',
    role: 'Chief Coach',
    organization: 'Sri Lanka Schools Karate Team',
    detail: 'Guided athletes competing at regional and national levels.',
  },
  {
    period: '2002 — 2013',
    role: 'Unarmed Combat Instructor',
    organization: 'General Sir John Kotelawala Defence Academy',
    detail: 'Trained Sri Lanka Army, Navy and Air Force personnel in unarmed combat.',
  },
  {
    period: '1999 — 2021',
    role: 'Health Science & Physical Education Teacher',
    organization: 'De Mazenod College, Kandana',
    detail: 'Taught secondary students and supported their holistic development.',
  },
];

const honours = [
  {
    tag: 'KUMITE',
    title: 'Seven-time All Island champion',
    detail: 'Sri Lanka · 1982–1992',
  },
  {
    tag: 'KATA',
    title: 'Three-time All Island champion',
    detail: 'Sri Lanka · 1982–1984',
  },
  {
    tag: 'INTERNATIONAL',
    title: 'Gold medalist',
    detail: 'International Open Karate Championships, India · 1998 & 2011',
  },
  {
    tag: 'COACHING',
    title: 'National team legacy',
    detail: 'Led Sri Lanka to third place in Team Kata at the 2016 South Asian Karate Championship; mentored eight national team athletes.',
  },
];

function SenseiProfile({ name, portrait }: Pick<HeadmasterCardProps, 'name' | 'portrait'>) {
  return (
    <div className="sensei-profile">
      <section className="sensei-profile-hero">
        <div className="sensei-profile-photo-column">
          <Picture src={portrait} alt={`${name} in his karate uniform`} className="sensei-profile-photo"/>
        </div>
        <div className="sensei-profile-intro">
          <p className="sensei-profile-kicker"><span aria-hidden="true"/>SEIKENKAI <i>/</i> INSTRUCTOR PROFILE</p>
          <h2>{name}</h2>
          <p className="sensei-profile-role">AGM / COACH <span>•</span> 7TH DAN</p>
          <p className="sensei-profile-summary">Martial arts coach with 25+ years across karate, aikido and unarmed combat, committed to discipline, technical excellence and athlete development.</p>
          <div className="sensei-profile-stats">
            <div><strong>25+</strong><span>years in martial arts</span></div>
            <div><strong>7th Dan</strong><span>World Karate-do Federation</span></div>
            <div><strong>8</strong><span>students now on the national team</span></div>
          </div>
        </div>
      </section>

      <div className="sensei-profile-content">
        <section className="sensei-profile-section">
          <div className="sensei-section-heading">
            <span className="sensei-section-index">01</span>
            <div><p>RANKS & OFFICIATING</p><h3>Martial arts credentials</h3></div>
          </div>
          <div className="sensei-credentials">
            {credentials.map(({title, detail, Icon}) => (
              <article className="sensei-credential" key={title+detail}>
                <span className="sensei-credential-icon"><Icon size={20} aria-hidden="true"/></span>
                <div><strong>{title}</strong><p>{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <div className="sensei-profile-columns">
          <section className="sensei-profile-section">
            <div className="sensei-section-heading">
              <span className="sensei-section-index">02</span>
              <div><p>ON & OFF THE MAT</p><h3>Career highlights</h3></div>
            </div>
            <ol className="sensei-career">
              {career.map(({period, role, organization, detail}) => (
                <li key={period+role}>
                  <span className="sensei-career-period">{period}</span>
                  <h4>{role}</h4>
                  <p className="sensei-career-organization">{organization}</p>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="sensei-profile-section">
            <div className="sensei-section-heading">
              <span className="sensei-section-index">03</span>
              <div><p>COMPETITION & IMPACT</p><h3>Selected honours</h3></div>
            </div>
            <div className="sensei-honours">
              {honours.map(({tag, title, detail}, index) => (
                <article className="sensei-honour" key={tag}>
                  <span className="sensei-honour-icon">{index === 3 ? <Trophy size={18} aria-hidden="true"/> : <Medal size={18} aria-hidden="true"/>}</span>
                  <div><p>{tag}</p><h4>{title}</h4><span>{detail}</span></div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export function HeadmasterCard({name, role, affiliation, portrait}: HeadmasterCardProps) {
  const [open, setOpen] = useState(false);
  const hasProfile = name === 'Nilantha Wickramagalle';

  return (
    <article className={'card headmaster'+(hasProfile?' headmaster--interactive':'')}>
      <Picture src={portrait} alt={name} placeholder="Portrait coming soon" className="headmaster-portrait"/>
      <div className="card-body">
        <h3>{name}</h3>
        <p className="small-label">{role}</p>
        <p>{affiliation.map(line => <span key={line}>{line}</span>)}</p>
        {hasProfile && <span className="headmaster-profile-hint">View instructor profile <ArrowUpRight size={15} aria-hidden="true"/></span>}
      </div>
      {hasProfile && <>
        <button className="headmaster-card-trigger" type="button" aria-label={`Open full profile for ${name}`} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}/>
        {open && <Dialog className="sensei-dialog" title={`${name} instructor profile`} onClose={() => setOpen(false)}>
          <SenseiProfile name={name} portrait={portrait}/>
        </Dialog>}
      </>}
    </article>
  );
}
