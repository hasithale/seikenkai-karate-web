import { Suspense } from 'react';
import { InquiryForm } from '@/components/forms';
import { Heading, Hero, pageMetadata, Picture } from '@/components/ui';
import { branches, classes, media, programs } from '@/lib/site';

export const metadata = pageMetadata('/registration','Register your interest in Seikenkai karate, yoga or complementary training.');

type SearchParams = Promise<Record<string,string|string[]|undefined>>;

async function RegistrationFields({searchParams}: {searchParams: SearchParams}) {
  const query = await searchParams;
  const branch = branches.find(item => item.id===query.branch)?.id ?? '';
  const classType = classes.find(item => item.id===query.class)?.id ?? '';
  const program = programs[classType]?.find(([id])=>id===query.program)?.[0] ?? '';
  return <InquiryForm key={[branch,classType,program].join('/')} kind="registration" initial={{branch,classType,program}}/>;
}

export default function Page({searchParams}: {searchParams: SearchParams}) {
  return <>
    <Hero route="/registration" subtitle="Join Seikenkai Karate Team" description="Take the first step toward training with our dojo community." image={media.poster}/>
    <section className="wrap section"><Heading eyebrow="Join Our Classes" title="Student Registration">Fill in the form to register interest in karate, yoga or other classes.</Heading>
      <div className="split form-layout"><Suspense fallback={<p role="status">Loading registration form…</p>}><RegistrationFields searchParams={searchParams}/></Suspense>
        <aside className="form-aside"><Picture src={media.dojo} alt="Shotokan karate training in a dojo"/><div className="card card-body"><h2>Why Join Seikenkai?</h2><ul className="checks"><li>Authentic Shotokan training</li><li>Guidance from instructors</li><li>Karate, yoga and complementary programs</li><li>Classes for children, youth and adults</li></ul></div><Picture src={media.banners[4]} alt="Shotokan tiger artwork"/></aside>
      </div>
    </section>
  </>;
}
