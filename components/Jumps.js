'use client';
import { useEffect, useRef, useState } from 'react';
import { T, pick } from '@/lib/data';

// Jump links to the parts of a long page; the part on screen is marked.
export default function Jumps({ lang, items }) {
  const bar = useRef(null);
  const [now, setNow] = useState(items[0][0]);
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: '-25% 0px -65%' });
    items.forEach(([id]) => seen.observe(document.getElementById(id)));
    return () => seen.disconnect();
  }, []);
  useEffect(() => {
    const link = bar.current.querySelector('[aria-current]');
    bar.current.scrollTo({ left: link.offsetLeft - (bar.current.clientWidth - link.offsetWidth) / 2 });
  }, [now]);
  return (<nav ref={bar} className="jumps" aria-label={pick(lang, T.onPage)}>{items.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={id === now ? 'true' : undefined}>{label}</a>)}</nav>);
}
