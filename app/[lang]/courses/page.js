import { LANGS, T, meta, SITE, COURSES, pick, wa } from '@/lib/data';
import { Banner, Head, Button, Ticks, Faqs } from '@/components/ui';
export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const generateMetadata = meta(T.courses);

const ACADEMY = [['ब्युटी क्षेत्रातला ३५ वर्षांहून अधिक वारसा', 'Over 35 Years of Beauty Industry Legacy'], ['प्रोफेशनल ब्युटी, कॉस्मेटोलॉजी आणि ॲस्थेटिक्स शिक्षण', 'Professional Beauty, Cosmetology & Aesthetics Education'], ['प्रॅक्टिकल, हँड्स-ऑन शिकवण', 'Practical, Hands-on Learning Approach'], ['उद्योगाभिमुख प्रोफेशनल कोर्स', 'Industry-Oriented Professional Courses'], ['परीक्षा तयारी आणि सर्टिफिकेशन मार्गदर्शन', 'Examination Preparation & Certification Guidance'], ['ब्युटी प्रोफेशनल होऊ इच्छिणाऱ्यांसाठी कौशल्य विकास', 'Skill Development for Aspiring Beauty Professionals'], ['शासकीय असेसर यांच्या नेतृत्वाखाली प्रशिक्षण', 'Government assessor-led training']];

export default async function Courses({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.courses)} />
    <section className="split"><Head title={t(['संध्यादीप ब्युटी अकॅडमी', 'About Sandhyadeep Beauty Academy'])} sub={t(['ब्युटिशियन कोर्स शोधताय? छोट्या बॅचमध्ये प्रॅक्टिकलसह शिका.', 'Looking for a beautician course? Learn with hands-on practice in small batches.'])} />
      <div className="panel"><Ticks items={ACADEMY.map(t)} /></div></section>
    <section><div className="cards two">{COURSES.map((c, i) => (
      <article key={c.name[1]} id={`course-${i + 1}`} className="card pad"><h2>{t(c.name)}</h2><p className="fee"><b>{c.fee}</b>{t(c.duration)}</p>
        <p>{t(c.text[0])}</p>
        <Ticks items={c.points.map(t)} />
        <details className="fold"><summary>{t(T.more)}</summary>{c.text.slice(1).map((x) => <p key={x[1]}>{t(x)}</p>)}</details>
        <Button alt href={wa(t([`नमस्कार, मला ${c.name[0]}ची माहिती हवी आहे.`, `Hello, I would like details of the ${c.name[1]}.`]))}>{t(T.ask)}</Button></article>))}</div>
      <p className="note">{t(['*कोर्स फी वेळोवेळी बदलू शकते. अटी लागू.', '*Course fees may change from time to time. Terms apply.'])}</p>
    </section>
    <section className="split"><Head title={t(['महत्त्वाचं', 'Good to know'])} /><div className="panel"><Ticks items={SITE.goodToKnow.map(t)} /></div></section>
    <Faqs lang={lang} items={SITE.courseFaqs} />
  </>);
}
