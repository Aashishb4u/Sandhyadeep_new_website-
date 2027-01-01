import { LANGS, T, meta, SITE, pick } from '@/lib/data';
import { Banner, Head } from '@/components/ui';
import Jumps from '@/components/Jumps';
import Photos from '@/components/Photos';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.gallery);
export default async function Gallery({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.gallery)}>{t(['परमनंट मेकअप, केस आणि स्किन ट्रीटमेंट, आणि आमच्या सलून व अकॅडमीमधले क्षण. त्वचा, केस आणि निवडलेल्या ट्रीटमेंटनुसार परिणाम प्रत्येकीसाठी वेगळे असतात.', 'Photos from Sandhyadeep Beauty Parlour, including permanent makeup, hair and skin treatments, and moments from our salon and academy. Results vary from person to person, depending on skin, hair and the treatment chosen.'])}</Banner>
    <div className="menu">
      <Jumps lang={lang} items={SITE.gallery.map((g, i) => [`photos-${i + 1}`, t(g.title)])} />
      {SITE.gallery.map((g, i) => (<section key={g.title[1]} id={`photos-${i + 1}`}><Head title={t(g.title)} /><Photos lang={lang} photos={g.photos} label={t(g.title)} /></section>))}
    </div>
  </>);
}
