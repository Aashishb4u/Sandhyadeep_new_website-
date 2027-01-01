import { T, SERVICES, pick, wa } from '@/lib/data';
import { Banner, Head, Photo, Button } from '@/components/ui';
export default async function Services({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.services)} />
    <section><div className="cards">{SERVICES.map((s) => (<a key={s.id} className="card" href={`#${s.id}`}><Photo lang={lang} label={t(s.name)} /><h3>{t(s.name)}</h3></a>))}</div></section>
    {SERVICES.map((s) => (<section key={s.id} id={s.id}><Head title={t(s.name)} />
      <ul className="list">{s.items.map(([name, price]) => (<li key={name[1]}><span>{t(name)}</span>{price && <b>{t(price)}</b>}</li>))}</ul>
      <Button href={wa(`${t(T.bookMsg)} (${t(s.name)})`)}>{t(T.book)}</Button></section>))}
  </>);
}
