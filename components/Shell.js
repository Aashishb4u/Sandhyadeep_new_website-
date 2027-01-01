'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MENU, T, PHONE, LOGO, pick, wa } from '@/lib/data';

export default function Shell({ lang, children }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const other = lang === 'mr' ? 'en' : 'mr';
  const t = (v) => pick(lang, v);
  // A blog post exists in one language only, so its switch leads to the other language's blog list.
  const otherHref = path === '/' ? `/${other}/` : path.startsWith(`/${lang}/`) ? path.replace(`/${lang}`, `/${other}`) : `/${other}/blog/`;
  // Open the treatment named in the address (links from blog posts).
  useEffect(() => { document.getElementById(location.hash.slice(1))?.setAttribute('open', ''); }, [path]);
  const Switch = () => <Link className="lang" href={otherHref}>{other === 'mr' ? 'मराठी' : 'English'}</Link>;
  return (
    <div lang={lang} className={open ? 'shell open' : 'shell'}>
      <header className="top">
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        <Link href={`/${lang}/`} className="logo"><img src={LOGO} alt={t(T.brand)} /></Link>
        <Switch />
      </header>
      <aside className="side">
        <Link href={`/${lang}/`} className="logo big"><img src={LOGO} alt={t(T.brand)} /><small>{t(T.tag)}</small></Link>
        <nav>{MENU.map(([slug, label]) => {
          const href = `/${lang}/${slug ? slug + '/' : ''}`;
          return <Link key={slug} href={href} className={path === href ? 'on' : ''} onClick={() => setOpen(false)}>{t(label)}</Link>;
        })}</nav>
        <div className="info">
          <p>{t(T.hours)}<br />{t(T.closed)}</p>
          <p><a href={`tel:+${PHONE}`}>+91 94220 86335</a></p>
          <p><a href="https://www.instagram.com/deepaa.bhagwat">Instagram</a> · <a href="https://www.facebook.com/deepaa09">Facebook</a> · <a href="https://www.youtube.com/@DeepaaBhagwat">YouTube</a></p>
          <Switch />
        </div>
      </aside>
      <div className="page" onClick={() => open && setOpen(false)}>
        <main>{children}</main>
        <div className="strip">❀</div>
      </div>
      <div className="actions">
        <a href={wa(t(T.bookMsg))}>WhatsApp</a>
        <a href="https://app.sandhyadeep.in/">{t(T.book)}</a>
      </div>
    </div>
  );
}
