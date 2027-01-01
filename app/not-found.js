import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="welcome">
      <h1>हे पान सापडलं नाही</h1>
      <p lang="en">This page could not be found.</p>
      <div className="row"><Link className="btn alt" href="/mr/">मराठी</Link><Link className="btn alt" lang="en" href="/en/">English</Link></div>
    </main>
  );
}
