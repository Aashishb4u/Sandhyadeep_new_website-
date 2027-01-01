import { LANGS, T, SERVICES, SITE, pick, wa } from '@/lib/data';
import { Banner, Head, Img, Button } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export default async function Services({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.services)} />
    <section><div className="cards">{SERVICES.map((s) => (<a key={s.id} className="card" href={`/${lang}/services/${s.id}/`}><Img src={s.images[0].src} /><h3>{t(s.title)}</h3></a>))}</div></section>
    <section><Head title={t(['AI स्किन ॲनालिसिस', 'Advanced AI skin diagnostics'])} />
      <p>{t(['अद्ययावत AI स्किन ॲनालायझरने स्किन ॲनालिसिस आणि कॉम्प्युटराइज्ड स्किन असेसमेंट. मल्टी-स्पेक्ट्रम इमेजिंगमुळे मोठे पोअर्स, पिगमेंटेशन, पिंपल्स, सुरकुत्या, बारीक रेषा, ओलावा आणि UV डॅमेज तपासता येतात. सविस्तर रिपोर्ट, वैयक्तिक स्किनकेअर सल्ला आणि योग्य उत्पादनं व ट्रीटमेंट निवडायला मार्गदर्शन मिळतं.',
        'Experience advanced AI Skin Analysis and Computerized Skin Assessment using our latest AI Skin Analyzer. Its multi-spectrum imaging technology helps assess multiple skin concerns, including enlarged pores, pigmentation, acne, wrinkles, fine lines, hydration levels and UV damage. Receive a detailed skin analysis report, personalized skincare recommendations and expert guidance to choose suitable skincare products and professional aesthetic treatments.'])}</p></section>
    <section><Head title={t(['सुरक्षितता आणि कौशल्य', 'Safety & expertise in every treatment'])} /><ul className="list">
      <li>{t(['प्रत्येक क्लायंटसाठी स्वच्छ, निर्जंतुक साधनं आणि जागा', 'Clean, sanitised tools and treatment area for every client'])}</li>
      <li>{t(['प्रत्येक सेवेमागे ३५+ वर्षांचा अनुभव असलेले प्रशिक्षित व्यावसायिक', 'Trained professionals with 35+ years of experience behind every service'])}</li>
      <li>{t(['प्रामाणिक सल्ला: त्वचा किंवा केसांना खरंच गरज असेल तेवढंच', 'Honest advice: we recommend only what your skin or hair truly needs'])}</li></ul></section>
    <section id="hygiene"><Head title={t(['स्वच्छता आणि सुरक्षा', 'Hygiene & safety'])} />{SITE.hygiene.map((x) => <p key={x[1]} className="para">{t(x)}</p>)}
      <Button href={wa(t(T.bookMsg))}>{t(T.book)}</Button></section>
  </>);
}
