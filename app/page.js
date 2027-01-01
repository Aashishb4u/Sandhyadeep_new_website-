import Link from 'next/link';
import { LOGO } from '@/lib/data';
export default function Welcome() {
  return (
    <div className="welcome">
      <h1><img src={LOGO} alt="Sandhyadeep" /></h1>
      <p><em>Where Your Glow Begins</em></p>
      <div><Link className="btn" href="/mr/">मराठी</Link> <Link className="btn" href="/en/">English</Link></div>
    </div>
  );
}
