import Link from 'next/link';
import { CallToAction, Heading, Hero, pageMetadata, Picture } from '@/components/ui';
import { media } from '@/lib/site';

export const metadata = pageMetadata('/resources','Explore the Seikenkai Shotokan syllabus and dojo guidelines.');

export default function Page() {
  return <>
    <Hero route="/resources" subtitle="Syllabus & Rules" description="Learn about the training curriculum and dojo conduct at Seikenkai." image={media.banners[2]}/>
    <section className="wrap section"><Heading eyebrow="Training Resources" title="Syllabus & Rules">Explore the curriculum and the expectations for training together.</Heading>
      <div className="grid two">{[['Syllabus','Explore belt levels, fundamentals, forms and grading goals.',media.dojo],['Rules','Review dojo conduct, training etiquette and safety guidelines.',media.banners[4]]].map(([title,description,src]) => <Link className="resource-card" key={title} href={'/resources/'+title.toLowerCase()}><Picture src={src} className="backdrop"/><div><span className="symbol" aria-hidden="true">{title==='Syllabus'?'▤':'✓'}</span><h3>{title}</h3><p>{description}</p><span className="button">View {title} <span aria-hidden="true">→</span></span></div></Link>)}</div>
      <p><Link className="text-link" href="/resources/syllabus#uechi-ryu-kata">Okinawa Uechi-ryū Kata Reference</Link></p>
    </section>
    <section className="related"><div className="wrap split"><Picture src={media.karate} alt="Karate practitioner in the dojo"/><div><h2>Related Information</h2><p>These resources are for students, instructors and families. If you have a question about grading or expectations at your dojo, contact the association.</p><Link href="/contact" className="text-link">Contact Seikenkai →</Link></div></div></section>
    <CallToAction title="Ready to Start Your Karate Journey?"/>
  </>;
}
