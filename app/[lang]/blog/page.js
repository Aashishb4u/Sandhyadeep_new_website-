import { T, POSTS, pick } from '@/lib/data';
import { Banner, Photo, Button } from '@/components/ui';
export default async function Blog({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.blog)} />
    <section><div className="cards three">{POSTS[lang].map(([title, url]) => (<a key={url} className="card" href={url}><Photo lang={lang} label={title} /><h3>{title}</h3></a>))}</div>
      <Button alt href="https://sandhyadeep.in/all-blogs/">{t(T.all)}</Button></section>
  </>);
}
