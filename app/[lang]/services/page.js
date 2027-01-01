import { LANGS, T, meta, SITE, pick, BOOK } from '@/lib/data';
import { Banner, Head, Button, Img, Ticks, ServiceCards } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.services);
export default async function Services({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.services)} />
    <section><ServiceCards lang={lang} as="h2" /></section>
    <section className="spa split"><Img src="/img/ai-skin-analyzer-sandhyadeep.webp" alt={t(['AI Skin Analyzer-ने त्वचा तपासताना', 'Skin being checked with the AI Skin Analyzer'])} />
      <div><Head title={t(['AI Skin Analysis', 'Advanced AI skin diagnostics'])} /><div className="panel"><p>{t(['अद्ययावत AI Skin Analyzer-ने स्किन ॲनालिसिस आणि कॉम्प्युटराइज्ड स्किन असेसमेंट. मल्टी-स्पेक्ट्रम इमेजिंगमुळे मोठे पोअर्स, पिगमेंटेशन, पिंपल्स, सुरकुत्या, बारीक रेषा, ओलावा आणि UV डॅमेज तपासता येतात. सविस्तर रिपोर्ट, वैयक्तिक स्किनकेअर सल्ला आणि योग्य उत्पादनं व ट्रीटमेंट निवडायला मार्गदर्शन मिळतं.',
        'Experience advanced AI Skin Analysis and Computerized Skin Assessment using our latest AI Skin Analyzer. Its multi-spectrum imaging technology helps assess multiple skin concerns, including enlarged pores, pigmentation, acne, wrinkles, fine lines, hydration levels and UV damage. Receive a detailed skin analysis report, personalized skincare recommendations and expert guidance to choose suitable skincare products and professional aesthetic treatments.'])}</p></div></div></section>
    <section className="split"><Head title={t(['सुरक्षितता आणि कौशल्य', 'Safety & expertise in every treatment'])} /><div className="panel"><Ticks items={[
      t(['प्रत्येक क्लायंटसाठी स्वच्छ, निर्जंतुक साधनं आणि जागा', 'Clean, sanitised tools and treatment area for every client']),
      t(['प्रत्येक सेवेमागे ३५+ वर्षांचा अनुभव असलेले प्रशिक्षित व्यावसायिक', 'Trained professionals with 35+ years of experience behind every service']),
      t(['प्रामाणिक सल्ला: त्वचा किंवा केसांना खरंच गरज असेल तेवढंच', 'Honest advice: we recommend only what your skin or hair truly needs'])]} /></div></section>
    <section id="hygiene" className="split"><Head title={t(['स्वच्छता आणि सुरक्षा', 'Hygiene & safety'])} sub={t(SITE.hygiene[0])} />
      <div className="panel"><p>{t(SITE.hygiene[1])}</p><Ticks items={SITE.hygiene.slice(2).map(t)} /><Button href={BOOK}>{t(T.book)}</Button></div></section>
  </>);
}
