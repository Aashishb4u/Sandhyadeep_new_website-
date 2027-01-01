import Link from 'next/link';
import Shell from '@/components/Shell';
import { findPost } from '@/lib/posts';

// Google Business posts link to blogs by their old WordPress number (/?p=6565).
const OLD = {
  6553: 'kan-nak-tochlyanantar-kalji',
  6565: 'नाव-गोंदलं-क्षणात-काढायल',
  6567: 'सर्टिफिकेट-हातात-आलं-आता',
  6578: 'सनस्क्रीन-लावताय-की-फक्त',
  6595: 'स्लीव्हलेस-आवडतं-पण-कोपर',
  6598: 'पहिलं-ब्राझिलियन-वॅक्स-भ',
  6610: 'भांग-रुंद-दिसतोय-आत्मविश',
  6613: 'चेहरा-चमकतो-मग-हात-आणि-पाठ',
  6616: 'आयब्रो-बिघडलेत-गोष्ट-इथे',
};
const live = Object.fromEntries(Object.entries(OLD).filter(([, slug]) => findPost(slug)));
const redirect = `var s=${JSON.stringify(live)}[new URLSearchParams(location.search).get('p')];if(s)location.replace('/'+s+'/')`;

export default function Welcome() {
  return (
    <Shell lang="mr">
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <div className="welcome spa">
        <h1><em>Where Your Glow Begins</em></h1>
        <div className="row"><Link className="btn alt" href="/mr/">मराठी</Link><Link className="btn alt" href="/en/">English</Link></div>
      </div>
    </Shell>
  );
}
