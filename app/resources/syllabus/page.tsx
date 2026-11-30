import Image from 'next/image';
import { CallToAction, Heading, Hero, pageMetadata } from '@/components/ui';
import { kyuGrading } from '@/lib/kyu-grading';
import { belts, media } from '@/lib/site';

export const metadata = pageMetadata('/resources/syllabus','Explore the Shotokan Karate syllabus, belt progression and Okinawa Uechi-ryū kata reference.');

const uechiRyuKata = ['Sanchin', 'Kanshiwa', 'Kanshu', 'Sechin', 'Sesan', 'Seryu', 'Kanchin', 'Sanseryu'];

export default function Page() {
  return <>
    <Hero route="/resources/syllabus" subtitle="Training Curriculum" description="Explore Shotokan training from beginner fundamentals to advanced practice." image={media.banners[1]}/>
    <section className="wrap section">
      <Heading title="Shotokan Karate Syllabus">Kyu grading requirements for Kihon, Kata and Kumite.</Heading>
      <section className="kyu-grading" aria-labelledby="kyu-grading">
        <h2 className="ruled" id="kyu-grading">Kyu Grading Requirements</h2>
        {kyuGrading.map(({ grade, kihon, kata, kumite, examinerNote }, index) => (
          <details className="card kyu-grade" key={grade} open={index === 0}>
            <summary>{grade}</summary>
            <div className="card-body">
              <h3>Kihon</h3>
              <table aria-label={`Kihon for ${grade}`}>
                <thead><tr><th scope="col">Direction</th><th scope="col">Technique</th><th scope="col">Count</th></tr></thead>
                <tbody>{kihon.map(([direction, technique]) => (
                  <tr key={technique}><td>{direction}</td><td>{technique}</td><td>3 times</td></tr>
                ))}</tbody>
              </table>
              <h3>Kata</h3><p>{kata}</p>
              <h3>Kumite</h3><p>{kumite}</p>
              {examinerNote && <><h3>Examiner Notes</h3><p>{examinerNote}</p></>}
            </div>
          </details>
        ))}
      </section>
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
