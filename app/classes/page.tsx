import { Benefits, ClassCards } from '@/components/programs';
import { Action, CallToAction, Heading, Hero, pageMetadata, Picture } from '@/components/ui';
import { classHref, classes, media } from '@/lib/site';

export const metadata = pageMetadata('/classes','Explore Shotokan karate, yoga and complementary training programs at Seikenkai.');

export default function Page() {
  return <>
    <Hero route="/classes" subtitle="Traditional martial arts and wellness training" description="Train your body and mind with guidance at every level." image={media.banners[1]}/>
    <section className="wrap section"><Heading eyebrow="Our Training Programs" title="Authentic Martial Arts & Wellness Training">Find a class suited to your goals, age and experience.</Heading><ClassCards full/></section>
    <section className="wrap section compact"><Heading title="Detailed Programs">Explore training focus, audiences and class options.</Heading>
      <div className="program-list">{classes.map(item => <article className={item.detail ? 'card program-row' : 'card'} key={item.id}>{item.detail && <Picture src={item.detail} className={item.benefits.length ? '' : 'academy-logo'}/>}<div className="card-body"><h3>{item.title}</h3><p>{item.description}</p>{item.benefits.length > 0 && <ul className="checks">{item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>}<Action href={classHref(item.id)}>{item.benefits.length ? 'View Program' : 'View Academy'}</Action></div></article>)}</div>
    </section>
    <section className="wrap section compact"><Heading title="Why Train With Us">Structured training in a supportive community.</Heading><Benefits/></section><CallToAction title="Join a Class Today!"/>
  </>;
}
