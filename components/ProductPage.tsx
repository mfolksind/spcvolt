import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import ProductCard from "@/components/ProductCard";
import { products, verticals, type Product } from "@/lib/products";

export default function ProductPage({ p }: { p: Product }) {
  const meta = verticals[p.vertical];
  const related = products.filter((x) => x.vertical === p.vertical && x.group === p.group && x.slug !== p.slug).slice(0, 4);
  return (
    <>
      <section className="section">
        <div className="container">
          <p className="crumbs">
            <Link href="/">Home</Link> / <Link href={meta.href}>{meta.short}</Link> / {p.name}
          </p>
          <div className="pd">
            <div className="pd-img">
              <Image src={p.image} alt={p.name} fill priority sizes="(max-width: 960px) 100vw, 560px" />
            </div>
            <div>
              <p className="eyebrow">{p.group}</p>
              <h1>{p.name}</h1>
              <p className="lead">{p.summary}</p>
              {p.details ? (
                <ul className="bullets">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              ) : null}
              {p.specs ? (
                <table className="spec-table">
                  <tbody>
                    {p.specs.map((s) => (
                      <tr key={s.label}>
                        <th scope="row">{s.label}</th>
                        <td>{s.value}</td>
                      </tr>
                    ))}
                    {p.standard ? (
                      <tr>
                        <th scope="row">Standard</th>
                        <td>{p.standard}</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              ) : null}
              <div className="pd-box">
                <strong>{p.priceFrom ? `Price from ${p.priceFrom}` : "Price on request"}</strong>
                <br />
                Dealer and project prices, datasheets, drawings and test certificates are available with your quote.
              </div>
              <div className="btn-row">
                <Link href={`/quote?product=${encodeURIComponent(p.name)}`} className="btn btn-primary">
                  Get a quote
                </Link>
                {p.datasheet ? (
                  <a href={p.datasheet} className="btn btn-ghost">
                    Download datasheet
                  </a>
                ) : null}
                <Link href="/certificates" className="btn btn-ghost">
                  Certificates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {related.length ? (
        <section className="section section-mist">
          <div className="container">
            <h2>Related products</h2>
            <div className="grid grid-4">
              {related.map((r) => (
                <ProductCard key={r.slug} p={r} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <CtaBand />
    </>
  );
}
