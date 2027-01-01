import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { getSegment, segments } from "@/lib/segments";

export function generateStaticParams() {
  return segments.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSegment(slug);
  return s ? { title: `${s.name} solutions`, description: s.summary } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSegment(slug);
  if (!s) notFound();
  const list = s.products.map((ps) => products.find((p) => p.slug === ps)).filter((p) => p !== undefined);
  return (
    <>
      <PageHero eyebrow="Solutions" title={s.name}>
        {s.summary}
      </PageHero>
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2>What a project like this needs</h2>
            <ul className="proof-list">
              {s.needs.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>Planning a project?</h3>
            <p>
              Send us your layout or bill of materials. We will suggest a package and send the certificates your
              approval needs.
            </p>
            <div className="btn-row">
              <Link href={`/quote?segment=${encodeURIComponent(s.name)}`} className="btn btn-primary">Get a quote</Link>
              <Link href="/tools/earthing-calculator" className="btn btn-ghost">Pit calculator</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-mist">
        <div className="container">
          <h2>Suggested SPC products</h2>
          <div className="grid grid-4">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
