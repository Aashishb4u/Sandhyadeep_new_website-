import { LANGS, T, meta, SITE, pick } from '@/lib/data';
import { Banner, Head, Ticks, Fold } from '@/components/ui';
import Photos from '@/components/Photos';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.about);

const STORY = [
  ['तीन दशकांहून अधिक काळ संध्यादीप ब्युटी पार्लर म्हणजे महिलांच्या सौंदर्य सेवेत विश्वास, सुंदरता आणि उत्कृष्टता. १९९३ पासून साध्या सुरुवातीपासून संध्यादीप अहमदनगर (अहिल्यानगर) आणि परिसरातील हजारो महिलांचं विश्वासाचं ठिकाण बनलं आहे.', 'For over three decades, Sandhyadeep Beauty Parlour has been a name synonymous with trust, elegance, and excellence in women’s beauty care. Since 1993, Sandhyadeep has grown from a humble beginning into a trusted beauty destination for thousands of women in Ahmednagar (Ahilyanagar) and beyond.'],
  ['वैयक्तिक काळजी, कौशल्य आणि सतत नावीन्य यांच्या पायावर संध्यादीप पारंपरिक ब्युटी सेवांपासून ॲडव्हान्स स्किन, हेअर आणि वेलनेस ट्रीटमेंटपर्यंत संपूर्ण सेवा देतं. प्रत्येक सेवा मनापासून, शास्त्राच्या आधारावर आणि प्रत्येकीच्या गरजेनुसार.', 'Built on the foundation of personal care, expertise, and constant innovation, Sandhyadeep offers a complete range of services—from traditional beauty rituals to advanced skin, hair, and wellness treatments. Every service here is delivered with heart, backed by science, and tailored to each client’s unique needs.'],
  ['आमच्या संस्थापक ब्युटी आणि ॲस्थेटिक्स क्षेत्रात ३५ वर्षांहून अधिक अनुभव आणि ४ आंतरराष्ट्रीय डिप्लोमा असलेल्या व्यावसायिक आहेत. जागतिक तंत्र आणि स्थानिक मूल्यं यांचा मेळ हे त्यांचं ध्येय. त्या २२ वर्षे ABTC परीक्षक होत्या आणि सध्या तिथे शैक्षणिक प्रमुख (३ वर्षांचा कार्यकाळ) आहेत.', 'Our founder, a passionate beauty and aesthetics professional with over 35 years of experience and 4 international diplomas, leads with a vision to blend global techniques with local values. She has been an ABTC Examiner for 22 years and currently serves as its Educational In-charge (3-year term).'],
  ['संध्यादीपमध्ये सौंदर्य म्हणजे फक्त त्वचा नाही; तो आत्मविश्वास, काळजी आणि आपुलकी आहे. झटपट टच-अप असो वा संपूर्ण कायापालट, इथे महिलांना रोज आपली दखल घेतल्याचं आणि खरंच सुंदर असल्याचं वाटतं.', 'At Sandhyadeep, beauty is more than skin deep—it’s about confidence, care, and connection. Whether it’s a quick touch-up or a complete transformation, Sandhyadeep is where women come to feel seen, celebrated, and truly beautiful—every single day.'],
  ['ब्युटी आणि ॲस्थेटिक्समध्ये ३५ वर्षांहून अधिक आणि संध्यादीपमधून ३३ वर्षांहून अधिक काळ विश्वास जपत दीपा भागवत यांनी प्रतिष्ठा मिळवली आहे. १५ हून अधिक देशांच्या भेटींमधून जागतिक तंत्रांची ओळख झाली आहे. ॲडव्हान्स स्किन ट्रीटमेंट, Medi-Facial, कोरियन स्किनकेअर, परमनंट मेकअप, आयब्रो Microblading आणि Lip Blush ही त्यांची खासियत.', 'With more than 35 years of experience in the beauty and aesthetics industry and over 33 years of building trust through Sandhyadeep, Deepaa Bhagwat has established a respected reputation in professional beauty care. Her journey includes 4 international diplomas and exposure to global beauty techniques gained during visits to over 15 countries. She specialises in advanced skin treatments, medi-facials, Korean skincare, permanent makeup (PMU), eyebrow microblading, lip blush and professional beauty services.'],
];

// Headings for STORY paragraphs 2 to 5, which open on a click.
const MORE = [['आमच्या सेवा', 'What we offer'], ['शिक्षण आणि अनुभव', 'Training and experience'], ['सौंदर्याबद्दल आमचा विचार', 'What beauty means to us'], ['जागतिक ओळख आणि खासियत', 'Global exposure and specialities']];
const FACTS = [['३५+', 'वर्षांचा अनुभव', '35+', 'years of experience'], ['४', 'आंतरराष्ट्रीय डिप्लोमा', '4', 'international diplomas'], ['१५+', 'देशांना भेटी', '15+', 'countries visited'], ['२२', 'वर्षे ABTC परीक्षक', '22', 'years as ABTC Examiner']];

export default async function About({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  const rest = SITE.aboutPhotos.slice(1); // the first one is the home page portrait
  return (<>
    <Banner title={t(T.about)} />
    <section className="bio"><img className="pic" src="/img/deepaa-bhagwat-aesthetician-sandhyadeep.webp" alt="Deepaa Bhagwat, founder and aesthetician at Sandhyadeep Beauty Parlour" /><div><Head title={t(T.owner)} sub={t(T.ownerRole)} /><p className="para">{t(STORY[0])}</p>
      <ul className="facts">{FACTS.map(([a, b, c, d]) => <li key={d}><b>{t([a, c])}</b>{t([b, d])}</li>)}</ul></div>
      <div className="folds two asks">{STORY.slice(1).map((p, i) => <Fold key={p[1]} title={t(MORE[i])}>{t(p)}</Fold>)}</div></section>
    <section><Head title={t(['शिक्षण आणि प्रमाणपत्रं', 'Certificates & qualifications'])} /><div className="panel"><Ticks items={SITE.qualifications} /></div>
      <Photos lang={lang} photos={SITE.certificates} label={t(['प्रमाणपत्र', 'Certificate'])} className="whole" /></section>
    <section><Head title={t(['पुरस्कार आणि आठवणी', 'Awards & achievements'])} /><Photos lang={lang} photos={rest} label={t(['पुरस्कार आणि आठवणी', 'Awards & achievements'])} /></section>
    <section><Head title={t(['क्लायंट्सचे अनुभव', 'Stories of transformation'])} /><div className="stories">{SITE.stories.map(([who, text]) => <blockquote key={who} className="card pad"><p>“{text}”</p><p><b>{who}</b></p></blockquote>)}</div></section>
  </>);
}
