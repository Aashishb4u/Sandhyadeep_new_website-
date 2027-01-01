'use client';
import { useEffect, useState } from 'react';
import { T, pick } from '@/lib/data';
import { isOpen } from '@/lib/open';

// Worked out in the visitor's browser, because the pages are built ahead of time.
export default function OpenNow({ lang }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const check = () => setOpen(isOpen(new Date()));
    check();
    const timer = setInterval(check, 60000);
    return () => clearInterval(timer);
  }, []);
  return <span className={open ? 'now yes' : 'now'}>{open === null ? '\u00a0' : pick(lang, open ? T.openNow : T.closedNow)}</span>;
}
