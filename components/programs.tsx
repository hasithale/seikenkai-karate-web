import Link from 'next/link';
import { Action, CallToAction, Heading, Hero, Picture } from './ui';
import { classes, media, programs } from '@/lib/site';

export function ClassCards({full = false}: {full?: boolean}) {
  return <div className="grid three">{classes.map((item, index) => <article className="card" key={item.id}>
    <Picture src={item.image} alt={item.title} placeholder="Other classes image coming soon"/>
    <div className="card-body"><h3><span className="class-symbol" aria-hidden="true">{['拳','呼','力'][index]}</span> {item.title}</h3><p>{item.description}</p>
    {full && <ul className="checks">{item.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>}
    <Link className="text-link" href={'/classes/'+item.id}>{full?'View Program':'Explore '+item.title} <span aria-hidden="true">→</span></Link></div>
  </article>)}</div>;
}

export function Benefits({items = [['Qualified Instructors','Learn with guidance in a supportive environment.'],['Structured Training','Build skills through steady, progressive practice.'],['All Age Groups','Find a program suited to your experience.'],['Safe Learning','Train with care and respect for others.']]}: {items?: string[][]}) {
  return <div className="grid four benefits">{items.map(([title, text], index) => <article key={title}><span className="symbol" aria-hidden="true">{['✧','▤','◎','✓'][index]}</span><h3>{title}</h3><p>{text}</p></article>)}</div>;
}

export function ClassDetail({kind}: {kind: 'karate'|'yoga'|'other'}) {
  const item = classes.find(option => option.id===kind)!;
  const registration = '/registration?class='+kind;
  const info = kind==='karate'
    ? [['What is Shotokan Karate?','Traditional Japanese karate emphasises strong fundamentals and controlled practice.'],['Our Training Focus','Kihon (fundamentals), kata (forms), supervised kumite (sparring), fitness and character development.'],['Who Can Join?','Children, youth and adults at beginner through advanced levels.']]
    : [['Improve Flexibility','Develop mobility and confidence in your range of movement.'],['Find Focus','Practise breathing and mindfulness in a calm setting.'],['Build Strength & Balance','Explore steady movement and coordination through guided practice.']];
  return <>
    <Hero route={'/classes/'+kind as '/classes/karate'|'/classes/yoga'|'/classes/other'} subtitle={item.tagline} description={item.description} image={item.image || media.banners[2]}/>
    <section className="wrap section">
      <Heading eyebrow={'Our '+kind+' programs'} title={kind==='karate'?'Shotokan Karate Training':kind==='yoga'?'Yoga Classes at Seikenkai':'Additional Training Programs'}>{item.description}</Heading>
      {kind!=='other' && <div className="split feature"><Picture src={item.detail} alt={kind==='karate'?'Two practitioners training in a dojo':'Yoga practice inside a dojo'}/><div className="info-panel">{info.map(([title,text]) => <article key={title}><span className="symbol" aria-hidden="true">✧</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div>}
      {kind!=='other' && <h2 className="ruled">{kind==='yoga'?'Our Yoga Programs':'Training Programs'}</h2>}
      <div className="grid three">{programs[kind].map(([id,title,audience,description],index) => <article className="card" key={id}>
        <Picture src={kind==='other'?undefined:index===1?item.image:item.detail} placeholder="Program image coming soon"/>
        <div className="card-body"><h3>{title}</h3><p className="small-label">{audience}</p><p>{description}</p>
        {kind==='other' ? <details><summary>Learn More</summary><p>{title} is a sample program. Contact the association for schedules and availability.</p><Action href={registration+'&program='+id}>Register interest</Action></details> : <Action href={registration+'&program='+id}>Register</Action>}</div>
      </article>)}</div>
      <Benefits/>
    </section>
    <CallToAction href={registration} title={kind==='yoga'?'Start Your Yoga Journey Today!':kind==='other'?'Explore Our Training Programs!':'Ready to Begin Your Karate Journey?'}/>
  </>;
}
