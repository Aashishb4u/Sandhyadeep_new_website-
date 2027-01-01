import Link from 'next/link';
import { T, SERVICES, COURSES, POSTS, REVIEWS, pick, wa } from '@/lib/data';
import { Photo, Head, Button, Visit } from '@/components/ui';
export default async function Home({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <div className="hero"><div><h1><em>Where Your Glow Begins</em></h1><p>{t(T.tag)}</p><Button href={wa(t(T.bookMsg))}>{t(T.book)}</Button></div></div>
    <section><Head title={t(T.services)} />
      <div className="cards">{SERVICES.map((s) => (<Link key={s.id} className="card" href={`/${lang}/services/#${s.id}`}><Photo lang={lang} label={t(s.name)} /><h3>{t(s.name)}</h3></Link>))}</div>
    </section>
    <section className="spa"><div className="box"><Head title={t(T.owner)} sub={t(T.ownerRole)} /><p>{t(T.story)}</p><Button alt href={`/${lang}/about/`}>{t(T.about)}</Button></div></section>
    <section><Head title={t(T.offers)} sub={t(T.offersText)} /><Button alt href={wa(t(T.offersText))}>WhatsApp</Button></section>
    <section className="spa"><Head title={t(T.reviews)} /><div className="cards three">{REVIEWS.map(([who, text]) => (<blockquote key={who} className="card pad"><p className="stars">★★★★★</p><p>“{text}”</p><p><b>{who}</b> · Google</p></blockquote>))}</div><Button alt href="https://search.google.com/local/reviews?placeid=ChIJ5ckRPoqw3DsRHOvby1AdT2Q">{t(T.readReviews)}</Button></section>
    <section><Head title={t(T.courses)} />
      <ul className="list">{COURSES.map((c) => (<li key={c.fee + c.name[1]}><span>{t(c.name)}</span><b>{c.fee}</b></li>))}</ul>
      <Button alt href={`/${lang}/courses/`}>{t(T.all)}</Button>
    </section>
    <section><Head title={t(T.latest)} />
      <div className="cards three">{POSTS[lang].map(([title, url]) => (<a key={url} className="card" href={url}><Photo lang={lang} label={title} /><h3>{title}</h3></a>))}</div>
    </section>
    <Visit lang={lang} />
  </>);
}
