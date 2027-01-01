import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Ask SPC for a quote on earthing, lightning protection, wires and cables. EPCs, contractors, distributors and end users welcome.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Get a quote" title="Tell us what you need">
        EPCs, contractors, distributors and building owners: share your project and we reply with prices, delivery and
        the certificates you need.
      </PageHero>
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Suspense fallback={<div className="card">Loading form…</div>}>
            <QuoteForm />
          </Suspense>
          <div className="card">
            <h3>Prefer to talk?</h3>
            <p>
              Call <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <br />
              Email <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <h3 style={{ marginTop: 20 }}>Head office</h3>
            <p>
              {site.corporateOffice.map((l) => (
                <span key={l}>
                  {l}
                  <br />
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
