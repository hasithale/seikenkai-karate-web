import { Action, Hero, pageMetadata, Picture } from '@/components/ui';
import { classes, media } from '@/lib/site';

const academy = classes.find(item => item.id === 'other')!;

export const metadata = pageMetadata('/classes/wickramagalle-sports-academy', academy.description);

export default function Page() {
  return <>
    <Hero route="/classes/wickramagalle-sports-academy" subtitle={academy.tagline} description="" image={media.banners[2]} />
    <section className="wrap section grid two" aria-label="Academy classes and enquiries">
      <Picture src={academy.image} className="academy-logo academy-page-logo" />
      <div className="academy-director">
        <h2>Director</h2>
        <p>Rusiru Thanuka Wuckramagalle</p>
      </div>
      <article className="card card-body">
        <h2>Yoga Classes</h2>
        <p>Join Nilantha Wickramagalle for guided yoga practice at the academy in Kandana.</p>
        <Action href="/classes/yoga">View Yoga Schedule</Action>
      </article>
      <article className="card card-body">
        <h2>BODYCOMBAT HIIT</h2>
        <p>High-Intensity Combat-Inspired Training with Thanuka Wickramaglle.</p>
        <Action href="/classes/bodycombat-hiit">View BODYCOMBAT HIIT</Action>
      </article>
      <article className="card card-body">
        <h2>Class Enquiries</h2>
        <p>Get in touch for class availability and registration details.</p>
        <Action href="/contact">Contact Us</Action>
      </article>
    </section>
  </>;
}
