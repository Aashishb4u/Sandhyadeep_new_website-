import { LANGS, T, meta, pick } from '@/lib/data';
import { postsIn } from '@/lib/posts';
import { Banner, PostCards } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.blog);
export default async function Blog({ params }) {
  const { lang } = await params;
  return (<>
    <Banner title={pick(lang, T.blog)} />
    <section><PostCards posts={postsIn(lang)} as="h2" lead /></section>
  </>);
}
