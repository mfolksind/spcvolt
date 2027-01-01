import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <h1>Page not found</h1>
        <p className="lead">The page you asked for isn’t here. Try our products or get in touch.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-dark">Home</Link>
          <Link href="/earthing-lps" className="btn btn-ghost">Earthing & LPS</Link>
          <Link href="/quote" className="btn btn-primary">Get a quote</Link>
        </div>
      </div>
    </section>
  );
}
