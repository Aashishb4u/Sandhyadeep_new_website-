import Link from 'next/link';
import { T, SERVICES, PHONE, pick, wa, BOOK } from '@/lib/data';
import Icon from './Icon';
import OpenNow from './OpenNow';

export const Head = ({ title, sub }) => (<div className="head"><h2>{title}</h2>{sub && <p>{sub}</p>}</div>);
export const Banner = ({ title, children }) => (<div className="banner"><h1>{title}</h1>{children && <p>{children}</p>}</div>);
export const Button = ({ href, alt, children }) => <a className={alt ? 'btn alt' : 'btn'} href={href}>{children}</a>;
export const Img = ({ src, alt = '' }) => <img className="pic" src={src} alt={alt} loading="lazy" />;
export const Ticks = ({ items }) => (<ul className="ticks">{items.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>);

export const Visit = ({ lang }) => (
  <section>
    <div className="visit">
      <div className="panel">
        <Head title={pick(lang, T.visit)} />
        <p className="fact"><Icon name="pin" />{pick(lang, T.address)}</p>
        <p className="fact"><Icon name="clock" /><span>{pick(lang, T.hours)}<br />{pick(lang, T.closed)}<br /><OpenNow lang={lang} /></span></p>
        <p className="fact"><Icon name="phone" /><a href={`tel:+${PHONE}`}>+91 94220 86335</a></p>
        <div className="row"><Button href={BOOK}>{pick(lang, T.book)}</Button><Button alt href={wa(pick(lang, T.bookMsg))}>WhatsApp</Button></div>
      </div>
      <iframe className="map" title={pick(lang, T.map)} loading="lazy" src="https://www.google.com/maps?q=Sandhyadeep+Beauty+Parlour,+Nalegaon+Road,+Ahmednagar&output=embed" />
    </div>
  </section>
);

export const Fold = ({ id, title, children }) => (<details id={id} className="fold"><summary>{title}</summary><p>{children}</p></details>);
export const Faqs = ({ lang, items }) => (
  <section>
    <Head title={pick(lang, ['नेहमीचे प्रश्न', 'Frequently asked questions'])} />
    <div className="folds asks">{items.map(([q, a]) => <Fold key={q[1]} title={pick(lang, q)}>{pick(lang, a)}</Fold>)}</div>
  </section>
);

// `as` is the heading level: h2 straight under a page title, h3 inside a titled section.
export const ServiceCards = ({ lang, as: H = 'h3' }) => (
  <div className="tiles">{SERVICES.map((s) => (<Link key={s.id} className="tile" href={`/${lang}/services/${s.id}/`}><img src={s.images[0].src} alt="" loading="lazy" /><H>{pick(lang, s.title)}</H></Link>))}</div>
);

export const PostCards = ({ posts, as: H = 'h3', lead }) => (
  <div className={lead ? 'posts lead' : 'posts'}>{posts.map((p) => (<a key={p.slug} className="card" href={`/${p.slug}/`}>{p.image && <Img src={p.image} />}<H>{p.title}</H></a>))}</div>
);
