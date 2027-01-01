import { T, CERTS, pick } from '@/lib/data';
import { Banner, Head, Photo } from '@/components/ui';
export default async function About({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.about)} />
    <section><Photo lang={lang} tall /><Head title={t(T.owner)} sub={t(T.ownerRole)} /><p>{t(T.story)}</p></section>
    <section><Head title={t(['प्रमाणपत्रं', 'Certificates'])} /><ul className="list">{CERTS.map((c) => <li key={c}>{c}</li>)}</ul></section>
    <section><Head title={t(['आमची टीम', 'Our team'])} /><Photo lang={lang} /></section>
  </>);
}
