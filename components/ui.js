import { T, pick, wa } from '@/lib/data';

export const Photo = ({ lang, label, tall }) => (
  <div className={tall ? 'photo tall' : 'photo'} role="img" aria-label={label || pick(lang, T.photo)}><span>{pick(lang, T.photo)}</span></div>
);
export const Head = ({ title, sub }) => (<div className="head"><h2>{title}</h2>{sub && <p>{sub}</p>}</div>);
export const Banner = ({ title }) => (<div className="banner"><h1>{title}</h1></div>);
export const Button = ({ href, alt, children }) => <a className={alt ? 'btn alt' : 'btn'} href={href}>{children}</a>;

export const Visit = ({ lang }) => (
  <section>
    <Head title={pick(lang, T.visit)} />
    <p>{pick(lang, T.address)}<br />{pick(lang, T.hours)}<br />{pick(lang, T.closed)}</p>
    <iframe className="map" title="map" loading="lazy" src="https://www.google.com/maps?q=Sandhyadeep+Beauty+Parlour,+Nalegaon+Road,+Ahmednagar&output=embed" />
    <Button href={wa(pick(lang, T.bookMsg))}>{pick(lang, T.book)}</Button>
  </section>
);

export const Img = ({ src, alt = '', tall }) => <img className={tall ? 'pic tall' : 'pic'} src={src} alt={alt} loading="lazy" />;

export const Faqs = ({ lang, items }) => (
  <section>
    <Head title={pick(lang, ['नेहमीचे प्रश्न', 'Frequently asked questions'])} />
    {items.map(([q, a]) => (<details key={q[1]} className="faq"><summary>{pick(lang, q)}</summary><p>{pick(lang, a)}</p></details>))}
  </section>
);

export const PostCards = ({ posts }) => (
  <div className="cards three">{posts.map((p) => (<a key={p.slug} className="card" href={`/${p.slug}/`}>{p.image && <Img src={p.image} />}<h3>{p.title}</h3></a>))}</div>
);
