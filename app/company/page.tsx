import type { Metadata } from "next";
import Image from "next/image";
import AboutNav from "@/components/AboutNav";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { highlights, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The company",
  description: "Shivpriya Cables (SPC): manufacturing at Bhiwadi and Chopanki, Rajasthan, with depots across India and offices in Delhi, Dubai, Montreal and Hong Kong.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="The company" title="Shivpriya Cables (SPC)">
        A diversified manufacturing and trading group, from foundational metals to engineered electrical safety
        solutions.
      </PageHero>
      <AboutNav current="/company" />
      <section className="section">
        <div className="container split">
          <div>
            <h2>What we make</h2>
            <p className="muted">
              Our portfolio runs from foundational inputs such as aluminium wire rods, aluminium master alloys, special
              alloys, aluminium ingots, copper wire, stainless steel wire and zinc wire, to engineered, value-added
              solutions: earthing and lightning protection systems, solar EPC accessories and thermal spray products.
            </p>
            <p className="muted">
              Every product, at every stage, is made in line with industry standards for safety, reliability and long
              service life.
            </p>
            <ul className="proof-list" style={{ marginTop: 20 }}>
              <li>Wires, cables, conductors, and earthing & lightning protection</li>
              <li>Raw material supply</li>
              <li>Cloud factory</li>
              <li>Thermal spray</li>
            </ul>
          </div>
          <div className="split-img">
            <Image src="/images/site/cable-plant.webp" alt="Conductor coils at the SPC plant" fill sizes="(max-width: 960px) 100vw, 560px" />
          </div>
        </div>
      </section>
      <section className="section section-navy">
        <div className="container">
          <div className="section-head">
            <h2>Manufacturing</h2>
            <p>
              Our manufacturing facilities are in the industrial belt of {site.factories}, spread across 16,000 sq. m.
              Our depot network spans {site.depots.join(", ")}, for reliable supply across India.
            </p>
          </div>
          <div className="stats">
            {highlights.map((h) => (
              <div className="stat" key={h.label}>
                <div className="v">{h.value}</div>
                <div className="l">{h.label}</div>
                <div className="n">{h.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            <h2>Quality policy</h2>
            <p className="muted">
              We are committed to manufacturing and supplying material that meets our customers’ requirements. Every
              employee is made aware of customer and other relevant requirements, and is empowered and trained to meet
              them.
            </p>
            <ul className="proof-list" style={{ marginTop: 20 }}>
              <li>We aim to improve continually, and are firmly committed to this journey.</li>
              <li>We aim to achieve excellence in all our activities.</li>
              <li>Our quality objectives are set in line with this policy.</li>
              <li>We review the policy for continued suitability and update it as needed.</li>
            </ul>
          </div>
          <div>
            <h2>Trusted by utilities</h2>
            <p className="muted">SPC supplies power utilities across India.</p>
            <div className="trusted" style={{ marginTop: 16 }}>
              <Image src="/images/site/trusted-by.webp" alt="Logos of Indian power utilities that SPC supplies" fill sizes="560px" />
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
