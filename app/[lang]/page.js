import Link from 'next/link';
import { LANGS, T, SERVICES, COURSES, REVIEWS, pick, wa } from '@/lib/data';
import { POSTS, postsIn, findPost } from '@/lib/posts';
import { Img, Head, Button, Visit, PostCards } from '@/components/ui';

export const dynamicParams = false;
export const generateStaticParams = () => [...LANGS, ...POSTS.map((p) => p.slug)].map((lang) => ({ lang }));
export async function generateMetadata({ params }) {
  const post = findPost((await params).lang);
  return post ? { title: `${post.title} | Sandhyadeep`, description: post.excerpt } : {};
}

// Offers as published on the old site.
const OFFERS = [
  { title: ['आयब्रो शेपिंग मोफत (पहिल्यांदा येणाऱ्यांसाठी)', 'Free Eyebrow Shaping (for first-time clients)'],
    text: ['पहिल्यांदा येताय? कोणत्याही पेड ब्युटी ट्रीटमेंट किंवा सेवेसोबत आयब्रो शेपिंग मोफत.', 'Visiting us for the first time? Enjoy a complimentary eyebrow shaping with any paid beauty treatment or service.'],
    terms: [['फक्त पहिल्यांदा येणाऱ्या क्लायंटसाठी', 'Valid for first-time clients only'], ['कोणत्याही पेड ब्युटी ट्रीटमेंट किंवा सेवेसोबत', 'Applicable with any paid beauty treatment or service'], ['इतर ऑफरसोबत लागू नाही', 'Cannot be combined with any other offer']] },
  { title: ['तुमचा वाढदिवस, आमची भेट', 'Your Birthday, Our Treat'],
    text: ['दरवर्षी वाढदिवसाला फेस डी-टॅन, Hydra Facial, डी-टॅन हँड वॅक्स, डी-टॅन फुल लेग वॅक्स आणि हेअर स्पावर ५०% सूट, शिवाय हेअरकट आणि आयब्रो शेपिंग मोफत.', 'Every year on your birthday, enjoy 50% off on Face De-Tan, Hydra Facial, De-Tan Hands Wax, De-Tan Full Leg Wax and Hair Spa, plus a free haircut and eyebrow shaping.'],
    terms: [['वर्षातून एकदा', 'Valid once every year'], ['फक्त क्लायंटच्या वाढदिवसाच्या महिन्यात', "Valid only during the client's birthday month"], ['जन्मतारीख दाखवणारं ओळखपत्र आवश्यक', 'A valid ID proof showing date of birth is required'], ['इतर ऑफरसोबत लागू नाही', 'Cannot be combined with any other offer']] },
];

export default async function Home({ params }) {
  const { lang } = await params; const t = (v) => pick(lang, v);
  const post = findPost(lang);
  if (post) return (
    <article className="post">
      <h1>{post.title}</h1>
      {post.image && <Img src={post.image} />}
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
      <Button href={wa(pick(post.lang, T.bookMsg))}>{pick(post.lang, T.book)}</Button>
    </article>
  );
  return (<>
    <div className="hero spa"><div><h1><em>Where Your Glow Begins</em></h1><p>{t(T.tag)}</p><Button href={wa(t(T.bookMsg))}>{t(T.book)}</Button></div></div>
    <section><Head title={t(T.services)} />
      <div className="cards">{SERVICES.map((s) => (<Link key={s.id} className="card" href={`/${lang}/services/${s.id}/`}><Img src={s.images[0].src} /><h3>{t(s.title)}</h3></Link>))}</div>
    </section>
    <section className="spa"><div className="box"><Head title={t(T.owner)} sub={t(T.ownerRole)} /><p>{t(T.story)}</p><Button alt href={`/${lang}/about/`}>{t(T.about)}</Button></div></section>
    <section><Head title={t(T.offers)} />
      <div className="cards courses">{OFFERS.map((o) => (<article key={o.title[1]} className="card pad"><h3>{t(o.title)}</h3><p>{t(o.text)}</p>
        <ul className="terms">{o.terms.map((x) => <li key={x[1]}>• {t(x)}</li>)}</ul></article>))}</div>
      <Button alt href={wa(t(['नमस्कार, मला ऑफरबद्दल माहिती हवी आहे.', 'Hello, I would like to know about your offers.']))}>WhatsApp</Button>
    </section>
    <section className="spa"><Head title={t(T.reviews)} /><div className="cards three">{REVIEWS.map(([who, text]) => (<blockquote key={who} className="card pad"><p className="stars">★★★★★</p><p>“{text}”</p><p><b>{who}</b> · Google</p></blockquote>))}</div><Button alt href="https://search.google.com/local/reviews?placeid=ChIJ5ckRPoqw3DsRHOvby1AdT2Q">{t(T.readReviews)}</Button></section>
    <section><Head title={t(T.courses)} />
      <ul className="list">{COURSES.map((c) => (<li key={c.name[1]}><span>{t(c.name)}</span><b>{c.fee}</b></li>))}</ul>
      <Button alt href={`/${lang}/courses/`}>{t(T.all)}</Button>
    </section>
    <section><Head title={t(T.latest)} /><PostCards posts={postsIn(lang).slice(0, 3)} /></section>
    <Visit lang={lang} />
  </>);
}
