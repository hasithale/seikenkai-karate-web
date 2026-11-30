import Image from 'next/image';
import Link from 'next/link';
import { Hero, pageMetadata } from '@/components/ui';
import { classes, media } from '@/lib/site';

const route = '/classes/bodycombat-hiit';
const program = classes.find(item => item.id === 'bodycombat-hiit')!;

export const metadata = pageMetadata(route, program.description);

export default function Page() {
  return <>
    <Hero route={route} subtitle={program.tagline} description="" image={media.banners[2]} />
    <section className="wrap section split bodycombat-details" aria-label="BODYCOMBAT HIIT class details">
      <Image className="card bodycombat-poster" src={program.image} alt="BODYCOMBAT HIIT class poster featuring coach Thanuka Wickramaglle" width={1199} height={1312} sizes="(max-width: 620px) 100vw, 50vw" />
      <div className="card card-body">
        <h2><Link href="/classes/wickramagalle-sports-academy">Wickramagalle Sports Academy (WSA)</Link></h2>
        <p>Fitness | Martial Arts | Performance</p>
        <h3 className="ruled">Training Benefits</h3>
        <ul className="checks">{program.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
        <dl className="bodycombat-facts">
          <div><dt>Coach</dt><dd>Thanuka Wickramaglle</dd></div>
          <div><dt>Location</dt><dd>Church Road, Kandana</dd></div>
        </dl>
        <p><strong>Limited coaching slots available</strong></p>
        <a className="button" href="tel:+94720280755">Book your spot · Call 0720 280 755</a>
      </div>
    </section>
  </>;
}
