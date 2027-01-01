'use client';
import { useRef, useState } from 'react';
import { T, GOOGLE, pick } from '@/lib/data';
import reviews from '@/content/reviews.json';
import Icon from './Icon';

const Stars = () => <span className="stars" role="img" aria-label="5/5">★★★★★</span>;

function Review({ lang, name, date, text }) {
  const [open, setOpen] = useState(false);
  const when = new Date(date).toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn' });
  return (
    <li className="card pad review">
      <div className="who"><span className="initial" aria-hidden="true">{name[0].toUpperCase()}</span><p><b>{name}</b><small>{when}</small></p><img src="/img/google.svg" alt="Google" width="22" height="22" /></div>
      <Stars />
      <p className={open ? 'said' : 'said short'} lang={/[\u0900-\u097f]/.test(text) ? 'mr' : 'en'}>{text}</p>
      <button className="more" aria-expanded={open} aria-label={`${pick(lang, open ? T.less : T.readMore)}: ${name}`} onClick={() => setOpen(!open)}>{pick(lang, open ? T.less : T.readMore)}</button>
    </li>
  );
}

// Google rating and a swipeable row of reviews, as on the old site.
export default function Reviews({ lang }) {
  const row = useRef(null);
  const t = (v) => pick(lang, v);
  const move = (way) => {
    const el = row.current, end = el.scrollWidth - el.clientWidth;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    // From either end, the arrows carry on at the other end.
    const to = way > 0 && el.scrollLeft > end - 5 ? 0 : way < 0 && el.scrollLeft < 5 ? end : el.scrollLeft + way * step;
    el.scrollTo({ left: to });
  };
  return (
    <div className="reviews">
      <div className="rating">
        <h3>Sandhyadeep Beauty Parlour</h3>
        <p className="score"><b>{GOOGLE.rating}</b><Stars /></p>
        <p><img src="/img/google.svg" alt="" width="18" height="18" />{t(GOOGLE.count)}</p>
        <div className="row"><a className="btn alt" href={GOOGLE.write}>{t(T.writeReview)}</a><a className="btn alt" href={GOOGLE.read}>{t(T.readReviews)}</a></div>
        <div className="arrows"><button aria-label={t(T.prevReview)} onClick={() => move(-1)}><Icon name="prev" /></button><button aria-label={t(T.nextReview)} onClick={() => move(1)}><Icon name="next" /></button></div>
      </div>
      <ul className="review-row" ref={row} tabIndex={0} aria-label={t(T.reviews)}>{reviews.map((r) => <Review key={r.name} lang={lang} {...r} />)}</ul>
    </div>
  );
}
