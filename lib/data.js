export const LOGO = 'https://sandhyadeep.in/wp-content/uploads/2024/07/AS.png';
export const LANGS = ['mr', 'en'];
export const PHONE = '919422086335';
export const wa = (msg) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
export const pick = (lang, v) => (Array.isArray(v) ? v[lang === 'mr' ? 0 : 1] : v);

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
  offersText: ['सध्याच्या ऑफर्स जाणून घेण्यासाठी आम्हाला WhatsApp करा.', 'Message us on WhatsApp to know about current offers.'],
  reviews: ['आमच्या क्लायंट्सचं मत', 'What our clients say'],
  readReviews: ['Google वरचे रिव्ह्यू वाचा', 'Read our Google reviews'],
  latest: ['नवीन लेख', 'Latest articles'], all: ['सगळे पाहा', 'See all'],
  visit: ['आम्हाला भेट द्या', 'Visit us'], photo: ['फोटो लवकरच', 'Photo coming soon'],
};

export const MENU = [['', T.home], ['about', T.about], ['services', T.services], ['courses', T.courses], ['gallery', T.gallery], ['blog', T.blog], ['contact', T.contact]];

export const SERVICES = [
  { id: 'beauty', name: ['ब्युटी', 'Beauty'], items: [
    [['स्किन तपासणी', 'Skin analysis'], ['मोफत*', 'Free*']], [['फेशियल', 'Facial'], '₹1,500'], [['बेसिक क्लीन-अप', 'Basic clean-up'], '₹1,000'],
    [['पिंपल्स ट्रीटमेंट', 'Acne treatment'], '₹1,500'], [['फेस डी-टॅन', 'Face D-Tan'], '₹850'], [['हँड पॉलिशिंग', 'Hand polishing'], '₹500'],
    [['हाफ लेग पॉलिशिंग', 'Half leg polishing'], '₹500'], [['फुल लेग पॉलिशिंग', 'Full leg polishing'], '₹1,200']] },
  { id: 'waxing', name: ['वॅक्सिंग', 'Waxing'], items: [
    [['आयब्रो', 'Eyebrow shaping'], '₹150'], [['अपर व लोअर लिप', 'Upper & lower lip'], '₹100'], [['नाक / हनुवटी', 'Nose / chin'], '₹100'],
    [['साईड लॉक्स', 'Side locks'], '₹300'], [['फुल फेस', 'Full face'], '₹750'],
    [['फुल लेग (शुगर / डी-टॅन / रिका)', 'Full leg (Sugar / D-Tan / Rica)'], '₹650 / ₹900 / ₹1,400'],
    [['फुल बॉडी (शुगर / डी-टॅन / रिका)', 'Full body (Sugar / D-Tan / Rica)'], '₹1,500 / ₹2,500 / ₹3,000']] },
  { id: 'aesthetics', name: ['ॲस्थेटिक्स', 'Aesthetics'], items: [
    [['Hydra Facial', 'Hydra facial']], [['Carbon Peel फेशियल', 'Carbon peel facial']], [['Chemical Peel', 'Chemical peels']],
    [['Micro-needling', 'Micro-needling']], [['RF Skin Tightening', 'RF skin tightening']], [['Collagen फेशियल', 'Collagen facial']]] },
  { id: 'hair', name: ['केस', 'Hair'], items: [
    [['AI Scalp Analysis', 'AI scalp analysis'], ['मोफत', 'Free']], [['शॅम्पू व कंडिशनिंग', 'Shampoo & conditioning'], '₹300'],
    [['हेअर वॉश व डीप कंडिशनिंग', 'Wash with deep conditioning'], '₹500'], [['ऑइल हेड मसाज', 'Oil head massage'], '₹750'],
    [['डीप कंडिशनिंग स्पा', 'Deep conditioning spa'], '₹1,500'], [['अँटी-डँड्रफ ट्रीटमेंट', 'Anti-dandruff treatment'], '₹1,500']] },
  { id: 'pmu', name: ['परमनंट मेकअप', 'Permanent Makeup'], items: [
    [['आयब्रो (Microblading, Nano, Ombre, Powder Brows)', 'Brows (microblading, nano, ombre, powder)']], [['Lip Blush व Lip Tint', 'Lip blush & lip tint']],
    [['काळ्या ओठांसाठी करेक्शन', 'Dark lip correction']], [['आयब्रो करेक्शन', 'Eyebrow correction']]] },
  { id: 'other', name: ['इतर सेवा', 'Other services'], items: [
    [['तीळ व चामखीळ काढणे', 'Mole & wart removal']], [['नाक व कान टोचणे', 'Nose & ear piercing']], [['टॅटू काढणे', 'Tattoo removal']]] },
];

export const COURSES = [
  { name: ['ब्युटी ॲस्थेटिक्स', 'Beauty Aesthetics'], days: 5, fee: '₹20,000', about: ['स्किन तपासणी, ॲडव्हान्स फेशियल आणि स्किन ट्रीटमेंट.', 'Skin analysis, advanced facials and skin treatments.'] },
  { name: ['फेशियल ट्रीटमेंट डिझायनिंग', 'Facial Treatment Designing'], days: 3, fee: '₹5,000', about: ['त्वचेनुसार फेशियल कसं ठरवायचं ते शिका.', 'Learn to plan facials to suit each skin.'] },
  { name: ['मास्टर वॅक्सोलॉजी', 'Master Waxology'], days: 5, fee: '₹5,000', about: ['वॅक्सचे प्रकार, पद्धती आणि स्वच्छता.', 'Wax types, techniques and hygiene.'] },
  { name: ['आयब्रो डिझायनिंग', 'Eyebrow Designing'], days: 5, fee: '₹5,000', about: ['चेहऱ्यानुसार आयब्रोचा आकार, थ्रेडिंग आणि वॅक्सिंग.', 'Brow mapping by face shape, threading and waxing.'] },
  { name: ['हेअर केमिकल ट्रीटमेंट्स', 'Hair Chemical Treatments'], days: 5, fee: '₹15,000', about: ['स्मूदनिंग, स्ट्रेटनिंग आणि रिबॉन्डिंग.', 'Smoothening, straightening and rebonding.'] },
  { name: ['PMU कोर्स', 'PMU Course'], days: 5, fee: '₹25,000', about: ['Machine आयब्रो, Microblading आणि Lip Blush.', 'Machine brows, microblading and lip blushing.'] },
];

export const GALLERY = [['सलून', 'Our salon'], ['त्वचा', 'Skin'], ['केस', 'Hair'], ['परमनंट मेकअप', 'Permanent makeup'], ['विद्यार्थी व इन्स्टिट्यूट', 'Institute']];

export const CERTS = ['CIDESCO International Diploma, Beauty Therapy (1999)', 'CIDESCO International Diploma, Media Make-up (2017)', 'CIBTAC Beauty Therapy Diploma, London (1997)', 'Cosmoprof Academy Makeup Diploma, Singapore (2016)', 'Advance PRO SPMU Course, Dubai (2026)', 'Cosmetology & Trichology, I2CAN (2024)', 'National Assessor, B&WSSC', 'ABTC Life Member since 1995'];

const S = 'https://sandhyadeep.in/';
export const POSTS = {
  mr: [['कान टोचला, आता “हे” मात्र टाळा', S + 'kan-nak-tochlyanantar-kalji/'], ['परफेक्ट वॅक्सिंग = परफेक्ट वॅक्स सिलेक्शन', S + 'wax-che-prakar-perfect-waxing/'], ['रुक्ष केसांना नवा शाम्पू नाही, पोषण हवंय', S + 'hair-botox-rukshya-kesansathi/']],
  en: [['Ear Pierced? Now Avoid “These” Things', S + 'ear-nose-piercing-aftercare/'], ['Perfect Waxing = Perfect Wax Selection', S + 'types-of-wax-perfect-waxing-selection/'], ['Hair Botox for Dry, Frizzy Hair', S + 'hair-botox-for-dry-frizzy-hair/']],
};

// Short excerpts from real Google reviews, word for word. Never write or edit review text.
export const REVIEWS = [
  ['Yogita Bora', 'The salon in Nalegaon is kept spotlessly clean, and the staff is exceptionally soft-spoken.'],
  ['Anjali gade', 'The staff here are so welcoming and soft-spoken'],
  ['Bharati Gaikwad', 'Practical Sessions मुळे माझा आत्मविश्वास आणखी वाढला.'],
];
