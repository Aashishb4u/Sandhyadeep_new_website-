import { LANGS, T, SERVICES, pick, BOOK } from '@/lib/data';
import { Banner, Head, Img, Button, Faqs } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.flatMap((lang) => SERVICES.map((s) => ({ lang, cat: s.id })));
export async function generateMetadata({ params }) {
  const { lang, cat } = await params;
  const s = SERVICES.find((x) => x.id === cat);
  return { title: `${pick(lang, s.title)} | ${pick(lang, T.brand)}`, description: pick(lang, s.intro) };
}
export default async function Category({ params }) {
  const { lang, cat } = await params; const t = (v) => pick(lang, v);
  const s = SERVICES.find((x) => x.id === cat);
  return (<>
    <Banner title={t(s.title)} />
    <section><p>{t(s.intro)}</p><div className="cards photos">{s.images.map((i) => <Img key={i.src} src={i.src} alt={i.alt} />)}</div></section>
    {s.groups.map((g) => (<section key={g.title[1]}><Head title={t(g.title)} sub={t(g.intro)} />
      <ul className="list">{g.items.map((i) => (<li key={i.name[1]}><span>{t(i.name)}{i.note && <small>{t(i.note)}</small>}</span>{i.price && <b>{t(i.price)}</b>}</li>))}</ul></section>))}
    <section><Button href={BOOK}>{t(T.book)}</Button></section>
    <section><Head title={t(['ट्रीटमेंट माहिती', 'About the treatments'])} />
      {s.details.map((d) => (<details key={d.id} id={d.id} className="faq"><summary>{t(d.title)}</summary><p>{t(d.text)}</p></details>))}</section>
    <Faqs lang={lang} items={s.faqs} />
  </>);
}
