import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { segments } from "@/lib/segments";

export const metadata: Metadata = {
  title: "Solutions",
  description: "SPC earthing, lightning protection and cable solutions for solar, buildings, factories, data centres and EV charging.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="The right protection for every project">
        Pick your sector to see what it needs and the SPC products that fit.
      </PageHero>
      <section className="section">
        <div className="container grid grid-3">
          {segments.map((s) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} className="card">
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <p className="link-arrow" style={{ marginTop: 12 }}>See products →</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
