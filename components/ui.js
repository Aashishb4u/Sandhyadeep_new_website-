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
