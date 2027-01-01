import { LANGS, T, meta, SITE, pick } from '@/lib/data';
import { Banner, Head, Img } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.gallery);
export default async function Gallery({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.gallery)} />
    <section><p>{t(['परमनंट मेकअप, केस आणि स्किन ट्रीटमेंट, आणि आमच्या सलून व अकॅडमीमधले क्षण. त्वचा, केस आणि निवडलेल्या ट्रीटमेंटनुसार परिणाम प्रत्येकीसाठी वेगळे असतात.', 'Photos from Sandhyadeep Beauty Parlour, including permanent makeup, hair and skin treatments, and moments from our salon and academy. Results vary from person to person, depending on skin, hair and the treatment chosen.'])}</p></section>
    {SITE.gallery.map((g) => (<section key={g.title[1]}><Head title={t(g.title)} /><div className="cards photos">{g.photos.map((i) => <Img key={i.src} src={i.src} alt={i.alt || t(g.title)} />)}</div></section>))}
  </>);
}
