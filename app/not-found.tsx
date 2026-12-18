import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container page">
      <p className="kicker">404</p>
      <h1 className="page-title">This page took <span className="muted">a different route.</span></h1>
      <Link href="/" className="button">Back home</Link>
    </section>
  );
}
