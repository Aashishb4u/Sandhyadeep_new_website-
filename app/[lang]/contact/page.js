import { LANGS, T, meta, SITE, PHONE, pick } from '@/lib/data';
import { Banner, Visit, Faqs } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.contact);
export default async function Contact({ params }) {
  const { lang } = await params;
  return (<>
    <Banner title={pick(lang, T.contact)} />
    <section><p><a href={`tel:+${PHONE}`}>+91 94220 86335</a><br /><a href="mailto:bhagwatdeepaa@gmail.com">bhagwatdeepaa@gmail.com</a></p></section>
    <Visit lang={lang} />
    <Faqs lang={lang} items={SITE.faqs} />
  </>);
}
