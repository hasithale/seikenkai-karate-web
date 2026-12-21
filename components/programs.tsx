import Link from 'next/link';
import { Action, CallToAction, Heading, Hero, Picture } from './ui';
import { classHref, classListings, classes, media, programs } from '@/lib/site';

const yogaPhone = { display: '0777778895', href: 'tel:+94777778895' };

export function ClassCards({full = false}: {full?: boolean}) {
  return <div className="grid four class-cards">{classListings.map((item, index) => <article className="card" key={item.id}>
    {item.image && <Picture src={item.image} className={item.benefits.length ? '' : 'academy-logo'}/>}
    <div className="card-body"><h3><span className="class-symbol" aria-hidden="true">{['拳','呼','力','拳','力'][index]}</span> {item.title}</h3><p>{item.description}</p>
    {full && item.benefits.length > 0 && <ul className="checks">{item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>}
    <Link className="text-link" href={classHref(item.id)}>{full?'View Program':'Explore '+item.title} <span aria-hidden="true">→</span></Link></div>
  </article>)}</div>;
}

export function Benefits({items = [['Qualified Instructors','Learn with guidance in a supportive environment.'],['Structured Training','Build skills through steady, progressive practice.'],['All Age Groups','Find a program suited to your experience.'],['Safe Learning','Train with care and respect for others.']]}: {items?: string[][]}) {
  return <div className="grid four benefits">{items.map(([title, text], index) => <article key={title}><span className="symbol" aria-hidden="true">{['✧','▤','◎','✓'][index]}</span><h3>{title}</h3><p>{text}</p></article>)}</div>;
}

export function ClassDetail({kind}: {kind: 'karate'|'yoga'}) {
  const item = classes.find(option => option.id===kind)!;
  const registration = '/registration?class='+kind;
  const info = kind==='karate'
    ? [['What is Shotokan Karate?','Traditional Japanese karate emphasises strong fundamentals and controlled practice.'],['Our Training Focus','Kihon (fundamentals), kata (forms), supervised kumite (sparring), fitness and character development.'],['Who Can Join?','Children, youth and adults at beginner through advanced levels.']]
    : [['Improve Flexibility','Develop mobility and confidence in your range of movement.'],['Find Focus','Practise breathing and mindfulness in a calm setting.'],['Build Strength & Balance','Explore steady movement and coordination through guided practice.']];
  return <>
    <Hero route={`/classes/${kind}`} subtitle={item.tagline} description={item.description} image={item.image || media.banners[2]}/>
    <section className="wrap section">
      <Heading eyebrow={'Our '+kind+' programs'} title={kind==='karate'?'Shotokan Karate Training':'Yoga Classes at Seikenkai'}>{item.description}</Heading>
      <div className="split feature"><Picture src={item.detail} alt={kind==='karate'?'Two practitioners training in a dojo':'Yoga practice inside a dojo'}/><div className="info-panel">{info.map(([title,text]) => <article key={title}><span className="symbol" aria-hidden="true">✧</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div>
      {kind === 'yoga' ? <section aria-labelledby="yoga-class-schedule">
        <h2 className="ruled" id="yoga-class-schedule">The Ultimate Spiritual Yoga</h2>
        <div className="card yoga-class-card">
          <Picture src="/images/yoga-class-poster.webp" alt="Yoga poster for instructor Nilantha Wickramagalle at Wickramagalle Sports Academy, Kandana" className="yoga-class-poster" />
          <div className="card-body">
            <dl className="yoga-class-facts">
              <div><dt>Schedule</dt><dd>Every Thursday and Friday morning at <time dateTime="08:00">8:00 AM</time></dd></div>
              <div><dt>Instructor</dt><dd>Nilantha Wickramagalle</dd></div>
              <div><dt>Organization</dt><dd><Link href={classHref('other')}>Wickramagalle Sports Academy</Link></dd></div>
              <div><dt>Location</dt><dd>Kandana</dd></div>
            </dl>
            <a className="button" href={yogaPhone.href}>Call {yogaPhone.display}</a>
          </div>
        </div>
      </section> : <>
        {kind === 'karate' && <h2 className="ruled">Training Programs</h2>}
        <div className="grid three">{programs[kind].map(([id,title,audience,description],index) => <article className="card" key={id}>
          <Picture src={index===1?item.image:item.detail} placeholder="Program image coming soon"/>
          <div className="card-body"><h3>{title}</h3><p className="small-label">{audience}</p><p>{description}</p>
          <Action href={registration+'&program='+id}>Register</Action></div>
        </article>)}</div>
      </>}
      <Benefits/>
    </section>
    <CallToAction href={kind === 'yoga' ? yogaPhone.href : registration} label={kind === 'yoga' ? `Call ${yogaPhone.display}` : undefined} title={kind==='yoga'?'Start Your Yoga Journey Today!':'Ready to Begin Your Karate Journey?'}/>
  </>;
}
