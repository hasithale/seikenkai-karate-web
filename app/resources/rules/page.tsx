import { Documents } from '@/components/documents';
import { CallToAction, Heading, Hero, pageMetadata } from '@/components/ui';
import { documents, media, rules } from '@/lib/site';

export const metadata = pageMetadata('/resources/rules','View the 2026 WKF Kata and Kumite competition rules and read the Seikenkai dojo guidelines.');

const competitionRules = [
  { title: 'Kata Competition Rules', href: '/documents/wkf-kata-competition-rules-2026.pdf' },
  { title: 'Kumite Competition Rules', href: '/documents/wkf-kumite-competition-rules-2026.pdf' },
];

export default function Page() {
  return <>
    <Hero route="/resources/rules" subtitle="Dojo Rules & Guidelines" description="Explore the expectations that support safe, respectful training." image={media.banners[2]}/>
    <section className="wrap section" aria-label="WKF Competition Rules">
      <Heading title="WKF Competition Rules 2026" />
      <div className="grid two">
        {competitionRules.map(({ title, href }) => (
          <article className="card" key={href}>
            <div className="card-body">
              <h3>{title}</h3>
              <div className="competition-pdf-links">
                <a href={href} target="_blank" rel="noopener" aria-label={`Open PDF for ${title} (new tab)`}>Open PDF</a>
                <a href={href} download aria-label={`Download PDF for ${title}`}>Download PDF</a>
              </div>
            </div>
            <iframe className="competition-pdf-viewer" title={`${title} PDF viewer`} src={href} loading="lazy" />
          </article>
        ))}
      </div>
    </section>
    <section className="wrap section"><Heading eyebrow="Our Dojo Conduct" title="Seikenkai Rules & Guidelines">Sample guidelines pending association approval.</Heading>
      <div className="grid three">{rules.map(([title,description],index) => <article className="card rule" key={title}><span className="symbol" aria-hidden="true">{['礼','衣','◷','心','✓','◌','道','葉','誠'][index]}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      <div className="principles"><h2>Key Principles</h2>{[['礼','Rei','Respect'],['誠','Makoto','Sincerity'],['忍','Nin','Perseverance'],['修','Shū','Self-Improvement']].map(([ja,romaji,meaning]) => <div key={ja}><strong lang="ja">{ja}</strong><b>{romaji}</b><span>{meaning}</span></div>)}</div>
      <div className="split"><div><h2 className="ruled">Conduct in the Dojo</h2><p>Listen to your instructor, give other students room to practise and ask for clarification when you are unsure. Tell an instructor if you need a break or see unsafe conditions.</p></div><Documents items={documents.slice(-1)}/></div>
    </section><CallToAction title="Join Seikenkai Today!"/>
  </>;
}
