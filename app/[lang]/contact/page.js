import { T, PHONE, pick } from '@/lib/data';
import { Banner, Visit } from '@/components/ui';
export default async function Contact({ params }) {
  const { lang } = await params;
  return (<>
    <Banner title={pick(lang, T.contact)} />
    <section><p><a href={`tel:+${PHONE}`}>+91 94220 86335</a><br /><a href="mailto:bhagwatdeepaa@gmail.com">bhagwatdeepaa@gmail.com</a></p></section>
    <Visit lang={lang} />
  </>);
}
