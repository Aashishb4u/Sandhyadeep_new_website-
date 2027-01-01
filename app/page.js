import Link from 'next/link';
import Shell from '@/components/Shell';
export default function Welcome() {
  return (
    <Shell lang="mr">
      <div className="welcome spa">
        <h1><em>Where Your Glow Begins</em></h1>
        <div className="row"><Link className="btn alt" href="/mr/">मराठी</Link><Link className="btn alt" href="/en/">English</Link></div>
      </div>
    </Shell>
  );
}
