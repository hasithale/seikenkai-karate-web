import { InquiryForm } from '@/components/forms';
import { CallToAction, Heading, Hero, pageMetadata, Picture } from '@/components/ui';
import { media, site } from '@/lib/site';

export const metadata = pageMetadata('/contact','Contact Seikenkai about classes, registration and branch information.');

export default function Page() {
  return <>
    <Hero route="/contact" subtitle="Get in Touch with Seikenkai" description="Ask about classes, registration or branch information." image={media.banners[0]}/>
    <section className="wrap section"><Heading eyebrow="Get In Touch" title="Contact Seikenkai">Reach out with questions about classes, registration or your nearest dojo.</Heading>
      <div className="grid three contact-cards">
        <article className="card rule"><span className="symbol" aria-hidden="true">☎</span><div><h3>Call Us</h3>{site.phone?<a href={'tel:'+site.phone}>{site.phone}</a>:<p>Phone number coming soon</p>}</div></article>
        <article className="card rule"><span className="symbol" aria-hidden="true">✉</span><div><h3>Email Us</h3>{site.email?<a href={'mailto:'+site.email}>{site.email}</a>:<p>Email address coming soon</p>}</div></article>
        <article className="card rule"><span className="symbol" aria-hidden="true">◎</span><div><h3>Our Location</h3><p>{site.location}</p><small>Sample location · office hours pending</small></div></article>
      </div>
      <div className="split form-layout"><InquiryForm kind="contact"/><aside className="form-aside"><Picture src={media.dojo} alt="Karate practitioners inside a dojo"/><div className="card card-body"><h2>Find Us on the Map</h2>{site.mapEmbed ? <iframe className="player" src={site.mapEmbed} title="Seikenkai dojo location" loading="lazy"/> : <Picture placeholder="Dojo location map coming soon"/>}{site.mapUrl && <a href={site.mapUrl} className="text-link" target="_blank" rel="noopener noreferrer">Open in Google Maps →</a>}</div></aside></div>
      {site.social.length>0 && <div className="social"><h2>Follow Us</h2>{site.social.map(item => <a key={item.name} href={item.url}>{item.name}</a>)}</div>}
    </section><CallToAction title="Join Our Karate Family Today!"/>
  </>;
}
