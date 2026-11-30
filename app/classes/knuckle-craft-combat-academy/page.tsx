import { Action, Hero, pageMetadata, Picture } from '@/components/ui';
import { classes, media } from '@/lib/site';

const route = '/classes/knuckle-craft-combat-academy';
const academy = classes.find(item => item.id === 'knuckle-craft-combat-academy')!;

export const metadata = pageMetadata(route, academy.description);

export default function Page() {
  return <>
    <Hero route={route} subtitle={academy.tagline} description="" image={media.banners[2]} />
    <section className="wrap section grid two" aria-label="Academy details">
      <Picture src={academy.image} className="academy-logo academy-page-logo square" />
      <div className="academy-director">
        <h2>Director</h2>
        <p>Priyan Miditha Wickramagalle</p>
      </div>
      <article className="card card-body academy-enquiries">
        <h2>Class Enquiries</h2>
        <p>Get in touch for class times and availability.</p>
        <Action href="/contact">Contact Us</Action>
      </article>
    </section>
  </>;
}
