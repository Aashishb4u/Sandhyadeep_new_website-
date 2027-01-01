import Link from 'next/link';
import { T, SERVICES, pick, BOOK } from '@/lib/data';

export const Head = ({ title, sub }) => (<div className="head"><h2>{title}</h2>{sub && <p>{sub}</p>}</div>);
export const Banner = ({ title }) => (<div className="banner"><h1>{title}</h1></div>);
export const Button = ({ href, alt, children }) => <a className={alt ? 'btn alt' : 'btn'} href={href}>{children}</a>;

export const Visit = ({ lang }) => (
  <section>
    <Head title={pick(lang, T.visit)} />
    <p>{pick(lang, T.address)}<br />{pick(lang, T.hours)}<br />{pick(lang, T.closed)}</p>
    <iframe className="map" title={pick(lang, T.map)} loading="lazy" src="https://www.google.com/maps?q=Sandhyadeep+Beauty+Parlour,+Nalegaon+Road,+Ahmednagar&output=embed" />
    <Button href={BOOK}>{pick(lang, T.book)}</Button>
  </section>
);

export const Img = ({ src, alt = '', tall }) => <img className={tall ? 'pic tall' : 'pic'} src={src} alt={alt} loading="lazy" />;

export const Faqs = ({ lang, items }) => (
  <section>
    <Head title={pick(lang, ['नेहमीचे प्रश्न', 'Frequently asked questions'])} />
    {items.map(([q, a]) => (<details key={q[1]} className="faq"><summary>{pick(lang, q)}</summary><p>{pick(lang, a)}</p></details>))}
  </section>
);

// `as` is the heading level: h2 straight under a page title, h3 inside a titled section.
export const ServiceCards = ({ lang, as: H = 'h3' }) => (
  <div className="cards">{SERVICES.map((s) => (<Link key={s.id} className="card" href={`/${lang}/services/${s.id}/`}><Img src={s.images[0].src} /><H>{pick(lang, s.title)}</H></Link>))}</div>
);

export const PostCards = ({ posts, as: H = 'h3' }) => (
  <div className="cards">{posts.map((p) => (<a key={p.slug} className="card" href={`/${p.slug}/`}>{p.image && <Img src={p.image} />}<H>{p.title}</H></a>))}</div>
);
