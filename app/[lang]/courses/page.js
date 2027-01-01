import { T, COURSES, pick, wa } from '@/lib/data';
import { Banner, Head, Button } from '@/components/ui';
export default async function Courses({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  return (<>
    <Banner title={t(T.courses)} />
    <section><div className="cards courses">{COURSES.map((c) => (
      <article key={c.name[1]} className="card pad"><h3>{t(c.name)}</h3><p>{t(c.about)}</p>
        <p><b>{c.fee}</b> · {c.days} {t(['दिवस', 'days'])}</p>
        <Button alt href={wa(t([`नमस्कार, मला ${c.name[0]} कोर्सची माहिती हवी आहे.`, `Hello, I would like details of the ${c.name[1]} course.`]))}>WhatsApp</Button></article>))}</div>
      <p className="terms">{t(['*कोर्स फी वेळोवेळी बदलू शकते. अटी लागू.', '*Course fees may change from time to time. Terms apply.'])}</p>
    </section>
    <section><Head title={t(['महत्त्वाचं', 'Good to know'])} /><ul className="list">
      <li>{t(['नवीन शिकणारेही येऊ शकतात', 'Beginners are welcome'])}</li>
      <li>{t(['प्रत्येक कोर्समध्ये प्रॅक्टिकल', 'Hands-on practice in every course'])}</li>
      <li>{t(['छोट्या बॅच: जास्तीत जास्त २० विद्यार्थी', 'Small batches: maximum 20 students'])}</li>
      <li>{t(['दीपा भागवत यांच्या नावाने सर्टिफिकेट', 'Certificate from Deepaa Bhagwat'])}</li></ul></section>
  </>);
}
