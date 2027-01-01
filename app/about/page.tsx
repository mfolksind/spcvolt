import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AboutNav from "@/components/AboutNav";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "SPC carries forward a manufacturing legacy that began in 1958. Head office Delhi, with offices in Dubai, Montreal and Hong Kong.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="About us" title="A legacy since 1958, built for the world">
        SPC is the brand of Shivpriya Cables. We carry forward a legacy that began in 1958, making us one of the oldest
        business groups in India’s aluminium and copper wire industry.
      </PageHero>
      <AboutNav current="/about" />
      <section className="section">
        <div className="container split">
          <div>
            <h2>Three generations of making things that carry power safely</h2>
            <p className="muted">
              Now in our third generation of family stewardship, we have grown from wire into a diversified
              manufacturing group. Today SPC brings together earthing and lightning protection, wires, cables and
              conductors, and a new range of fast-moving electrical goods, all under one name.
            </p>
            <p className="muted">
              Our aim is simple: when anyone thinks of earthing or lightning protection, they should think of SPC. We
              get there with products that are certified and tested, documents that buyers can check, and supply they
              can count on.
            </p>
          </div>
          <div className="split-img">
            <Image src="/images/site/spc-plant.webp" alt="SPC manufacturing plant" fill sizes="(max-width: 960px) 100vw, 560px" />
          </div>
        </div>
      </section>
      <section className="section section-mist">
        <div className="container">
          <div className="section-head">
            <h2>What we stand for</h2>
          </div>
          <div className="grid grid-3">
            <div className="card">
              <h3>Proof over promises</h3>
              <p>CE and ISO certification, a European laboratory test report and a certified earthing compound, shared openly with buyers.</p>
            </div>
            <div className="card">
              <h3>Made in India, for the world</h3>
              <p>Manufactured at Bhiwadi and Chopanki in Rajasthan, served from a Delhi head office and offices in Dubai, Montreal and Hong Kong.</p>
            </div>
            <div className="card">
              <h3>Always improving</h3>
              <p>We aim to improve continually, to achieve excellence in everything we do, and to review our quality policy as we grow.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Global presence</h2>
            <p className="muted">Delhi is our base. Our international offices bring SPC closer to customers abroad.</p>
          </div>
          <div className="grid grid-4">
            {offices.map((o) => (
              <div key={o.city} className={`card office${o.role === "Head office" ? " hq" : ""}`}>
                <span className="role">{o.role}</span>
                <h3>{o.city}</h3>
                <p>{o.country}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <Link href="/company" className="btn btn-ghost">More about the company</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
