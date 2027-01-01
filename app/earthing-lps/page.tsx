import type { Metadata } from "next";
import Link from "next/link";
import VerticalPage from "@/components/VerticalPage";

export const metadata: Metadata = {
  title: "Earthing & Lightning Protection",
  description:
    "SPC earthing electrodes, copper bonded and GI rods, chemical earthing compound, strips, pit covers, ESE lightning arresters, SPDs and complete earthing kits.",
};

export default function Page() {
  return (
    <VerticalPage v="earthing-lps">
      <section className="section section-mist">
        <div className="container split">
          <div>
            <h2>Not sure how many pits you need?</h2>
            <p className="muted">Get a first estimate from your soil resistivity and target resistance with our free calculator.</p>
            <div className="btn-row">
              <Link href="/tools/earthing-calculator" className="btn btn-dark">Earthing pit calculator</Link>
              <Link href="/tools/lps-risk-checklist" className="btn btn-ghost">LPS risk checklist</Link>
            </div>
          </div>
          <div>
            <h2>Built for your sector</h2>
            <p className="muted">See the products we suggest for utility solar, C&I solar, buildings, factories, data centres and EV charging.</p>
            <div className="btn-row">
              <Link href="/solutions" className="btn btn-ghost">Browse solutions</Link>
            </div>
          </div>
        </div>
      </section>
    </VerticalPage>
  );
}
