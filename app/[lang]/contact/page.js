import { LANGS, T, meta, SITE, PHONE, pick, wa } from '@/lib/data';
import { Banner, Visit, Faqs } from '@/components/ui';
import Icon from '@/components/Icon';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.contact);
export default async function Contact({ params }) {
  const { lang } = await params;
  return (<>
    <Banner title={pick(lang, T.contact)} />
    <section><div className="reach">
      <a href={`tel:+${PHONE}`}><Icon name="phone" />+91 94220 86335</a>
      <a href={wa(pick(lang, T.bookMsg))}><Icon name="chat" />WhatsApp</a>
      <a href="mailto:bhagwatdeepaa@gmail.com"><Icon name="mail" />bhagwatdeepaa@gmail.com</a>
    </div></section>
    <Visit lang={lang} />
    <Faqs lang={lang} items={SITE.faqs} />
  </>);
}
