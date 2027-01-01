'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LANGS, MENU, T, PHONE, LOGO, pick, wa, BOOK } from '@/lib/data';
import Icon from './Icon';
import OpenNow from './OpenNow';

export default function Shell({ lang, children }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const other = lang === 'mr' ? 'en' : 'mr';
  const t = (v) => pick(lang, v);
  // A blog post exists in one language only, so its switch leads to the other language's blog list.
  const otherHref = path === '/' ? `/${other}/` : path.startsWith(`/${lang}/`) ? path.replace(`/${lang}`, `/${other}`) : `/${other}/blog/`;
  // Open the treatment named in the address (links from blog posts).
  useEffect(() => { document.documentElement.lang = lang; const named = document.getElementById(location.hash.slice(1)); if (named?.tagName === 'DETAILS') named.open = true; }, [path, lang]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (e.key === 'Escape') { setOpen(false); document.querySelector('.burger').focus(); } };
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [open]);
  const isPost = path !== '/' && !LANGS.includes(path.split('/')[1]);
  const isOn = (slug, href) => (slug ? path.startsWith(href) || (slug === 'blog' && isPost) : path === href);
  const logo = <><img src={LOGO[0]} alt="" /><span><img src={LOGO[1]} alt={t(T.brand)} /><small>{t(T.slogan)}</small></span></>;
  const langSwitch = <Link className="lang" lang={other} href={otherHref}>{other === 'mr' ? 'मराठी' : 'English'}</Link>;
  return (
    <div lang={lang} className={open ? 'shell open' : 'shell'} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
      <a className="skip" href="#main">{t(T.skip)}</a>
      <header className="top">
        <button className="burger" aria-label={t(T.menu)} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /></button>
        <Link href={`/${lang}/`} className="logo">{logo}</Link>
        {langSwitch}
      </header>
      <aside className="side" onClick={(e) => e.target.closest('a') && setOpen(false)}>
        <Link href={`/${lang}/`} className="logo big">{logo}</Link>
        <nav>{MENU.map(([slug, label]) => {
          const href = `/${lang}/${slug ? slug + '/' : ''}`;
          return <Link key={slug} href={href} className={isOn(slug, href) ? 'on' : ''} aria-current={path === href ? 'page' : undefined}>{t(label)}</Link>;
        })}</nav>
        <a className="btn" href={BOOK}>{t(T.book)}</a>
        <div className="info">
          <p>{t(T.hours)}<br />{t(T.closed)}<br /><OpenNow lang={lang} /></p>
          <p><a href={`tel:+${PHONE}`}>+91 94220 86335</a></p>
          <p className="social"><a href="https://www.instagram.com/deepaa.bhagwat">Instagram</a><a href="https://www.facebook.com/deepaa09">Facebook</a><a href="https://www.youtube.com/@DeepaaBhagwat">YouTube</a></p>
          {langSwitch}
        </div>
      </aside>
      <div className="page" inert={open}>
        <main id="main" tabIndex={-1}>{children}</main>
        <div className="strip" />
      </div>
      <div className="actions" inert={open}>
        <a href={wa(t(T.bookMsg))}>WhatsApp</a>
        <a href={BOOK}>{t(T.book)}</a>
      </div>
    </div>
  );
}
