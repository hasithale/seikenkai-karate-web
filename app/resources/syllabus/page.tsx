import { Documents } from '@/components/documents';
import { SyllabusTabs } from '@/components/interaction';
import { CallToAction, Heading, Hero, pageMetadata } from '@/components/ui';
import { belts, documents, media } from '@/lib/site';

export const metadata = pageMetadata('/resources/syllabus','Explore the sample Shotokan Karate training syllabus and belt progression.');

export default function Page() {
  return <>
    <Hero route="/resources/syllabus" subtitle="Training Curriculum" description="Explore Shotokan training from beginner fundamentals to advanced practice." image={media.banners[1]}/>
    <section className="wrap section"><Heading eyebrow="Our Training Syllabus" title="Shotokan Karate Syllabus">Sample curriculum and grading guidance pending association approval.</Heading>
      <div className="split syllabus-layout"><div><SyllabusTabs/><h2 className="ruled">Key Areas in the Syllabus</h2><div className="grid four">{['Kihon','Kata','Kumite','Character Development'].map(title => <div className="card compact-tile" key={title}>{title}</div>)}</div></div><Documents items={documents.slice(0,-1)}/></div>
      <h2 className="ruled">Belt Progression & Curriculum</h2><div className="belt-grid">{belts.map(([title,color,desc]) => <article key={title}><div className="belt" style={{backgroundColor:color}} aria-hidden="true"/><h3>{title} Belt</h3><p>{desc}</p></article>)}</div>
    </section><CallToAction title="Start Your Training with Seikenkai"/>
  </>;
}
