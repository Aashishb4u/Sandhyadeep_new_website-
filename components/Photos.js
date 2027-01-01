'use client';
import { useRef, useState } from 'react';
import { T, pick } from '@/lib/data';
import Icon from './Icon';

// Photo grid; tapping a photo opens it uncropped, with arrows (or arrow keys) to browse.
export default function Photos({ lang, photos, label, className = '' }) {
  const dialog = useRef(null);
  const [at, setAt] = useState(0);
  const t = (v) => pick(lang, v);
  const step = (n) => setAt((i) => (i + n + photos.length) % photos.length);
  const alt = (i) => photos[i].alt || `${label} ${i + 1}`;
  const many = photos.length > 1;
  return (<>
    <div className={`photos ${className}`} data-count={photos.length}>{photos.map((p, i) => (
      <button key={p.src} type="button" aria-label={`${t(T.enlarge)}: ${alt(i)}`} onClick={() => { setAt(i); dialog.current.showModal(); }}><img src={p.src} alt="" loading="lazy" /></button>
    ))}</div>
    <dialog ref={dialog} className="lightbox" aria-label={label}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => { if (many && e.key === 'ArrowLeft') step(-1); if (many && e.key === 'ArrowRight') step(1); }}>
      <img src={photos[at].src} alt={alt(at)} loading="lazy" />
      <div className="lightbox-bar">
        {many && <button type="button" aria-label={t(T.prev)} onClick={() => step(-1)}><Icon name="prev" /></button>}
        {many && <span aria-live="polite">{at + 1} / {photos.length}</span>}
        {many && <button type="button" aria-label={t(T.next)} onClick={() => step(1)}><Icon name="next" /></button>}
        <button type="button" aria-label={t(T.close)} onClick={() => dialog.current.close()}><Icon name="close" /></button>
      </div>
    </dialog>
  </>);
}
