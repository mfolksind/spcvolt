import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AboutNav from "@/components/AboutNav";
import PageHero from "@/components/PageHero";
import Placeholder from "@/components/Placeholder";
import { isLive, offices, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact SPC: head office Delhi, with offices in Dubai, Montreal and Hong Kong.",
};

export default function Page() {
  if (!isLive("/contact")) notFound();
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to SPC">
        Reach our head office in Delhi or an international office near you.
      </PageHero>
      <AboutNav current="/contact" />
      <section className="section">
        <div className="container grid grid-2">
          {offices.map((o) => (
            <div key={o.city} className={`card office${o.role === "Head office" ? " hq" : ""}`}>
              <span className="role">{o.role}</span>
              <h3>
                {o.city}, {o.country}
              </h3>
              <address>
                {o.address ? o.address.map((l) => <span key={l}>{l}<br /></span>) : <Placeholder>Office address</Placeholder>}
              </address>
              <p style={{ marginTop: 10 }}>
                {o.phone ? <a href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}>{o.phone}</a> : <Placeholder>Phone</Placeholder>}
                <br />
                {o.email ? <a href={`mailto:${o.email}`}>{o.email}</a> : <Placeholder>Email</Placeholder>}
              </p>
            </div>
          ))}
        </div>
        <div className="container btn-row">
          <Link href="/quote" className="btn btn-primary">Get a quote</Link>
          <a href={site.phoneHref} className="btn btn-ghost">Call {site.phoneDisplay}</a>
        </div>
      </section>
    </>
  );
}
