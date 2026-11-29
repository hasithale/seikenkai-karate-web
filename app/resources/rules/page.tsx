import { Documents } from '@/components/documents';
import { CallToAction, Heading, Hero, pageMetadata } from '@/components/ui';
import { documents, media, rules } from '@/lib/site';

export const metadata = pageMetadata('/resources/rules','Read the sample Seikenkai dojo rules, conduct and training principles.');

export default function Page() {
  return <>
    <Hero route="/resources/rules" subtitle="Dojo Rules & Guidelines" description="Explore the expectations that support safe, respectful training." image={media.banners[2]}/>
    <section className="wrap section"><Heading eyebrow="Our Dojo Conduct" title="Seikenkai Rules & Guidelines">Sample guidelines pending association approval.</Heading>
      <div className="grid three">{rules.map(([title,description],index) => <article className="card rule" key={title}><span className="symbol" aria-hidden="true">{['礼','衣','◷','心','✓','◌','道','葉','誠'][index]}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      <div className="principles"><h2>Key Principles</h2>{[['礼','Rei','Respect'],['誠','Makoto','Sincerity'],['忍','Nin','Perseverance'],['修','Shū','Self-Improvement']].map(([ja,romaji,meaning]) => <div key={ja}><strong lang="ja">{ja}</strong><b>{romaji}</b><span>{meaning}</span></div>)}</div>
      <div className="split"><div><h2 className="ruled">Conduct in the Dojo</h2><p>Listen to your instructor, give other students room to practise and ask for clarification when you are unsure. Tell an instructor if you need a break or see unsafe conditions.</p></div><Documents items={documents.slice(-1)}/></div>
    </section><CallToAction title="Join Seikenkai Today!"/>
  </>;
}
