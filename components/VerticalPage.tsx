import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { groupsFor, verticals, type Vertical } from "@/lib/products";

export default function VerticalPage({ v, children }: { v: Vertical; children?: React.ReactNode }) {
  const meta = verticals[v];
  return (
    <>
      <PageHero eyebrow="SPC products" title={meta.name}>
        {meta.intro}
      </PageHero>
      <section className="section">
        <div className="container">
          {groupsFor(v).map((g) => (
            <div key={g.name}>
              <h2 className="group-title">{g.name}</h2>
              <div className="grid grid-4">
                {g.items.map((p) => (
                  <ProductCard key={p.slug} p={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      {children}
      <CtaBand />
    </>
  );
}
