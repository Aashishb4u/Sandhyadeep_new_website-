import { LANGS, T, SERVICES, pick, BOOK } from '@/lib/data';
import { Banner, Head, Button, Faqs, Fold } from '@/components/ui';
import Jumps from '@/components/Jumps';
import Photos from '@/components/Photos';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => SERVICES.map((s) => ({ lang, cat: s.id })));
export async function generateMetadata({ params }) {
  const { lang, cat } = await params;
  const s = SERVICES.find((x) => x.id === cat);
  return { title: `${pick(lang, s.title)} | ${pick(lang, T.brand)}`, description: pick(lang, s.intro) };
}
const ABOUT = ['ट्रीटमेंट माहिती', 'About the treatments'];

export default async function Category({ params }) {
  const { lang, cat } = await params; const t = (v) => pick(lang, v);
  const s = SERVICES.find((x) => x.id === cat);
  return (<>
    <Banner title={t(s.title)}>{t(s.intro)}</Banner>
    <section><Photos lang={lang} photos={s.images} label={t(s.title)} className="slats" /></section>
    <div className="menu">
      <Jumps lang={lang} items={[...s.groups.map((g, i) => [`prices-${i + 1}`, t(g.title)]), ['treatments', t(ABOUT)]]} />
      <section className="prices">{s.groups.map((g, i) => (<div key={g.title[1]} id={`prices-${i + 1}`} className="panel"><Head title={t(g.title)} sub={t(g.intro)} />
        <ul className="list">{g.items.map((x) => (<li key={x.name[1]}><span>{t(x.name)}{x.note && <small>{t(x.note)}</small>}</span>{x.price && <b>{t(x.price)}</b>}</li>))}</ul></div>))}
        <div className="panel book"><h2>{t(T.book)}</h2><p>{t(T.hours)}<br />{t(T.closed)}</p><Button href={BOOK}>{t(T.book)}</Button></div></section>
      <section id="treatments"><Head title={t(ABOUT)} />
        <div className="folds two">{s.details.map((d) => <Fold key={d.id} id={d.id} title={t(d.title)}>{t(d.text)}</Fold>)}</div></section>
    </div>
    <Faqs lang={lang} items={s.faqs} />
  </>);
}
