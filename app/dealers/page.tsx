import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Find a dealer",
  description: "Find an SPC dealer or become an SPC distributor for earthing, lightning protection, wires and cables.",
};

/**
 * Add appointed distributors here as they sign up. The page lists them by
 * state. Keep `lines` to the SPC verticals they carry.
 */
const dealers: { name: string; city: string; state: string; phone?: string; lines: string[] }[] = [];

export default function Page() {
  const states = Array.from(new Set(dealers.map((d) => d.state))).sort();
  return (
    <>
      <PageHero eyebrow="Dealers" title="Find an SPC dealer">
        SPC supplies across India from depots in {site.depots.join(", ")}. We are appointing distributors for earthing
        and lightning protection now, with wires, cables and FMEG to follow.
      </PageHero>
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div>
            {dealers.length ? (
              states.map((s) => (
                <div key={s}>
                  <h2 className="group-title">{s}</h2>
                  <div className="grid grid-2">
                    {dealers
                      .filter((d) => d.state === s)
                      .map((d) => (
                        <div key={d.name} className="card">
                          <h3>{d.name}</h3>
                          <p>{d.city}</p>
                          <p className="small">{d.lines.join(" · ")}</p>
                          {d.phone ? <p className="small">{d.phone}</p> : null}
                        </div>
                      ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="card">
                <h3>Buying in your area?</h3>
                <p>
                  Tell us your city and what you need. We will connect you with the nearest depot or dealer, or supply
                  you directly.
                </p>
                <div className="btn-row">
                  <Link href="/quote" className="btn btn-primary">Ask for supply</Link>
                  <a href={site.phoneHref} className="btn btn-ghost">Call {site.phoneDisplay}</a>
                </div>
              </div>
            )}
          </div>
          <div className="card">
            <h3>Become an SPC distributor</h3>
            <p>
              Carry a certified earthing and lightning protection range with the documents EPCs and consultants ask
              for, backed by a manufacturer with roots going back to 1958.
            </p>
            <ul className="proof-list" style={{ marginTop: 16 }}>
              <li>Certified products with test reports</li>
              <li>Supply from SPC depots across India</li>
              <li>One brand for earthing, cables and FMEG</li>
            </ul>
            <div className="btn-row">
              <Link href="/quote?type=distributor" className="btn btn-dark">Apply to become a distributor</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
