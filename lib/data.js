export const LOGO = '/img/logo.png';
export const LANGS = ['mr', 'en'];
export const PHONE = '919422086335';
export const wa = (msg) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
// Every booking button opens the booking app; WhatsApp is for questions.
export const BOOK = 'https://app.sandhyadeep.in/';
export const pick = (lang, v) => (Array.isArray(v) ? v[lang === 'mr' ? 0 : 1] : v);

// Browser-tab title and search description for one page, in its own language.
export const meta = (title) => async ({ params }) => {
  const { lang } = await params;
  return { title: `${pick(lang, title)} | ${pick(lang, T.brand)}`, description: pick(lang, T.story) };
};

// Every text pair is [Marathi, English].
export const T = {
  brand: ['संध्यादीप', 'Sandhyadeep'],
  tag: ['लेडीज ब्युटी पार्लर व इन्स्टिट्यूट', 'Ladies Beauty Salon & Institute'],
  book: ['अपॉइंटमेंट घ्या', 'Book an Appointment'],
  bookMsg: ['नमस्कार, मला अपॉइंटमेंट हवी आहे.', 'Hello, I would like to book an appointment.'],
  home: ['होम', 'Home'], about: ['आमच्याबद्दल', 'About'], services: ['सेवा', 'Services'],
  courses: ['कोर्सेस', 'Courses'], gallery: ['गॅलरी', 'Gallery'], blog: ['ब्लॉग', 'Blog'], contact: ['संपर्क', 'Contact'],
  hours: ['रविवार ते शुक्रवार: सकाळी १० ते संध्याकाळी ७', 'Sunday to Friday: 10 AM – 7 PM'],
  closed: ['शनिवार: बंद', 'Saturday: Closed'],
  address: ['5595, सांगळे गल्ली, नालेगाव रोड, अहमदनगर (अहिल्यानगर)', '5595, Sangale Galli, Nalegaon Road, Ahmednagar (Ahilyanagar)'],
  story: ['१९९३ पासून महिलांच्या त्वचेची आणि केसांची काळजी घेत आहोत. प्रत्येकीला काय हवंय ते आधी ऐकतो, आणि गरज असेल तेवढंच सुचवतो.',
    'Caring for women’s skin and hair since 1993. We listen first, and suggest only what you really need.'],
  owner: ['दीपा भागवत', 'Deepaa Bhagwat'],
  ownerRole: ['संस्थापक, ३५+ वर्षांचा अनुभव', 'Founder, 35+ years of experience'],
  offers: ['ऑफर्स', 'Offers'],
  reviews: ['आमच्या क्लायंट्सचं मत', 'What our clients say'],
  readReviews: ['Google वरचे रिव्ह्यू वाचा', 'Read our Google reviews'],
  latest: ['नवीन लेख', 'Latest articles'], all: ['सगळे पाहा', 'See all'],
  visit: ['आम्हाला भेट द्या', 'Visit us'],
  ask: ['WhatsApp वर विचारा', 'Ask on WhatsApp'],
  menu: ['मेनू', 'Menu'], skip: ['मुख्य मजकुराकडे जा', 'Skip to content'], map: ['नकाशा', 'Map'],
  enlarge: ['मोठा फोटो पाहा', 'View larger photo'], prev: ['मागचा फोटो', 'Previous photo'], next: ['पुढचा फोटो', 'Next photo'], close: ['बंद करा', 'Close'],
  openNow: ['आता सुरू आहे', 'Open now'], closedNow: ['आता बंद आहे', 'Closed now'],
  onPage: ['या पानावर', 'On this page'], more: ['कोर्सची अधिक माहिती', 'More about this course'],
};

export const MENU = [['', T.home], ['about', T.about], ['services', T.services], ['courses', T.courses], ['gallery', T.gallery], ['blog', T.blog], ['contact', T.contact]];

// Copied from the old sandhyadeep.in site; blog posts are in lib/posts.js (server only).
import site from '@/content/site.json';
export const SITE = site;
export const SERVICES = site.categories;
export const COURSES = site.courses;

// Short excerpts from real Google reviews, word for word. Never write or edit review text.
export const REVIEWS = [
  ['Yogita Bora', 'The salon in Nalegaon is kept spotlessly clean, and the staff is exceptionally soft-spoken.'],
  ['Anjali gade', 'The staff here are so welcoming and soft-spoken'],
  ['Bharati Gaikwad', 'Practical Sessions मुळे माझा आत्मविश्वास आणखी वाढला.'],
];
