import Image from 'next/image';
import { Documents } from '@/components/documents';
import { SyllabusTabs } from '@/components/interaction';
import { CallToAction, Heading, Hero, pageMetadata } from '@/components/ui';
import { belts, documents, media } from '@/lib/site';

export const metadata = pageMetadata('/resources/syllabus','Explore the Shotokan Karate syllabus, belt progression and Okinawa Uechi-ryū kata reference.');

const uechiRyuKata = ['Sanchin', 'Kanshiwa', 'Kanshu', 'Sechin', 'Sesan', 'Seryu', 'Kanchin', 'Sanseryu'];

export default function Page() {
  return <>
    <Hero route="/resources/syllabus" subtitle="Training Curriculum" description="Explore Shotokan training from beginner fundamentals to advanced practice." image={media.banners[1]}/>
    <section className="wrap section"><Heading eyebrow="Our Training Syllabus" title="Shotokan Karate Syllabus">Sample curriculum and grading guidance pending association approval.</Heading>
      <div className="split syllabus-layout"><div><SyllabusTabs/><h2 className="ruled">Key Areas in the Syllabus</h2><div className="grid four">{['Kihon','Kata','Kumite','Character Development'].map(title => <div className="card compact-tile" key={title}>{title}</div>)}</div></div><Documents items={documents.slice(0,-1)}/></div>
      <section className="belt-system" aria-labelledby="belt-system">
        <h2 className="ruled" id="belt-system">Karate Belt System</h2>
        <ol className="belt-ranks" role="list">
          {belts.map(({ grade, color, background, text }) => (
            <li className="belt-rank" key={grade} style={{ backgroundColor: background, color: text }}>
              {grade} <span className="belt-color">{color} belt</span>
            </li>
          ))}
        </ol>
      </section>
      <section className="belt-system" aria-labelledby="uechi-ryu-kata">
        <h2 className="ruled" id="uechi-ryu-kata">Okinawa Uechi-ryū Karate-dō — Kata Reference</h2>
        <div className="card card-body kata-reference">
          <Image src="/images/uechi-ryu-logo.webp" alt="Uechi-ryū logo (上地流)" width={528} height={1210} sizes="96px" />
          <ol className="kata-reference-list">
            {uechiRyuKata.map(kata => <li key={kata}>{kata}</li>)}
          </ol>
        </div>
      </section>
    </section><CallToAction title="Start Your Training with Seikenkai"/>
  </>;
}
