import { T, GALLERY, pick } from '@/lib/data';
import { Banner, Head, Photo } from '@/components/ui';
export default async function Gallery({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.gallery)} />
    {GALLERY.map((g) => (<section key={g[1]}><Head title={t(g)} /><div className="cards three">{[1, 2, 3].map((n) => <Photo key={n} lang={lang} />)}</div></section>))}
  </>);
}
