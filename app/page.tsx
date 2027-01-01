import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import ProductCard from "@/components/ProductCard";
import { getProduct } from "@/lib/products";
import { segments } from "@/lib/segments";
import { highlights, offices } from "@/lib/site";

const featured = [
  "earthing-electrode",
  "chemical-earthing-compound",
  "ese-lightning-arrester",
  "earthing-kit",
]
  .map((s) => getProduct("earthing-lps", s))
  .filter((p) => p !== undefined);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">SPC · Shivpriya Cables · Since 1958</p>
            <h1>
              Tested electrical safety, <span>made in India.</span>
            </h1>
            <p className="lead">
              Earthing and lightning protection systems, wires, cables and conductors from one family-run group with
              three generations in aluminium and copper. Head office in Delhi, with offices in Dubai, Montreal and Hong
              Kong.
            </p>
            <div className="btn-row">
              <Link href="/earthing-lps" className="btn btn-dark">
                Explore earthing & LPS
              </Link>
              <Link href="/quote" className="btn btn-primary">
                Get a quote
              </Link>
            </div>
            <div className="hero-badges">
              <span className="badge">CE certified</span>
              <span className="badge">ISO certified</span>
              <span className="badge">European lab tested</span>
              <span className="badge">Certified earthing compound</span>
            </div>
          </div>
          <div className="hero-img">
            <Image
              src="/images/products/earthing-range.webp"
              alt="SPC earthing range: copper conductor, earthing rods, ESE lightning arrester and earthing compound"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 560px"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">One SPC, three businesses</p>
            <h2>Everything that keeps power safe and connected</h2>
          </div>
          <div className="grid grid-3">
            <Link href="/earthing-lps" className="card vertical-card">
              <div className="vc-img">
                <Image src="/images/products/earthing-kit.webp" alt="SPC earthing kit on a solar site" fill sizes="380px" style={{ objectFit: "cover", padding: 0 }} />
              </div>
              <div className="vc-body">
                <span className="tag">Earthing & LPS</span>
                <h3>Earthing & Lightning Protection</h3>
                <p>Electrodes, rods, compound, strips, lightning arresters, SPDs and complete kits for solar, buildings and industry.</p>
                <span className="link-arrow">View the range →</span>
              </div>
            </Link>
            <Link href="/cables" className="card vertical-card">
              <div className="vc-img">
                <Image src="/images/products/cables-hero.webp" alt="SPC wires and cables" fill sizes="380px" />
              </div>
              <div className="vc-body">
                <span className="tag">Wires & Cables</span>
                <h3>Wires, Cables & Conductors</h3>
                <p>ACSR, AAAC and AL-59 conductors, LT power, control, instrumentation, solar cables and fire-safe building wires.</p>
                <span className="link-arrow">View the range →</span>
              </div>
            </Link>
            <Link href="/fmeg" className="card vertical-card">
              <div className="vc-img">
                <Image src="/images/products/mcb.webp" alt="SPC DC MCB" fill sizes="380px" />
              </div>
              <div className="vc-body">
                <span className="tag soon">Coming soon</span>
                <h3>FMEG</h3>
                <p>Fast-moving electrical goods under the same SPC name, built on the same quality and testing.</p>
                <span className="link-arrow">Find out more →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Scale behind the brand</p>
            <h2>Built on a manufacturing legacy since 1958</h2>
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
        <div className="container split">
          <div>
            <p className="eyebrow">Proof you can check</p>
            <h2>Certified products, with the documents to show for it</h2>
            <p className="muted">
              Engineers and approval teams want proof before they specify a brand. SPC products carry CE and ISO
              certification, have been tested at a European laboratory, and SPC earthing compound is certified. Ask for
              any certificate or test report with your quote.
            </p>
            <ul className="proof-list" style={{ marginTop: 22 }}>
              <li>CE certification</li>
              <li>ISO certification</li>
              <li>Test report from a European laboratory</li>
              <li>Certified chemical earthing compound</li>
            </ul>
            <div className="btn-row">
              <Link href="/certificates" className="btn btn-dark">
                See certificates
              </Link>
            </div>
          </div>
          <div className="split-img">
            <Image src="/images/products/earthing-compound.webp" alt="SPC earthing compound on a solar site" fill sizes="(max-width: 960px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Earthing & LPS</p>
            <h2>Popular products</h2>
          </div>
          <div className="grid grid-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          <div className="btn-row">
            <Link href="/earthing-lps" className="btn btn-ghost">
              All earthing & LPS products
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Solutions</p>
            <h2>Made for the projects you build</h2>
          </div>
          <div className="grid grid-3">
            {segments.map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="card">
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container split">
          <div>
            <p className="eyebrow">Free tools</p>
            <h2>How many earth pits do you need?</h2>
            <p className="muted">
              Use our free earthing pit calculator for a first estimate from your soil resistivity and target
              resistance, and the lightning protection checklist to see whether your building needs a full IEC 62305
              risk assessment. No sign-up needed.
            </p>
            <div className="btn-row">
              <Link href="/tools/earthing-calculator" className="btn btn-dark">
                Earthing pit calculator
              </Link>
              <Link href="/tools/lps-risk-checklist" className="btn btn-ghost">
                LPS risk checklist
              </Link>
            </div>
          </div>
          <div className="photo-row">
            <div className="ph">
              <Image src="/images/site/site-1.webp" alt="Lightning protection conductor on a roof" fill sizes="200px" />
            </div>
            <div className="ph">
              <Image src="/images/site/site-2.webp" alt="Installer fixing an earthing conductor on a roof" fill sizes="200px" />
            </div>
            <div className="ph">
              <Image src="/images/site/site-3.webp" alt="Installer on a rooftop" fill sizes="200px" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Trusted by</p>
            <h2>Supplying power utilities across India</h2>
          </div>
          <div className="trusted">
            <Image src="/images/site/trusted-by.webp" alt="Logos of Indian power utilities that SPC supplies" fill sizes="820px" />
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Global presence</p>
            <h2>Based in Delhi, working worldwide</h2>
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
        </div>
      </section>

      <CtaBand />
    </>
  );
}
