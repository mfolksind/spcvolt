import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Free tools",
  description: "Free earthing pit calculator and lightning protection risk checklist from SPC.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Free tools" title="Tools for engineers and installers">
        Quick estimates for earthing and lightning protection. No sign-up needed.
      </PageHero>
      <section className="section">
        <div className="container grid grid-2">
          <Link href="/tools/earthing-calculator" className="card">
            <h3>Earthing pit calculator</h3>
            <p>Estimate how many earth pits you need from soil resistivity, target resistance and electrode size.</p>
            <p className="link-arrow" style={{ marginTop: 12 }}>Open the calculator →</p>
          </Link>
          <Link href="/tools/lps-risk-checklist" className="card">
            <h3>Lightning protection risk checklist</h3>
            <p>Check the risk factors for your building and see whether a full IEC 62305 assessment is advised.</p>
            <p className="link-arrow" style={{ marginTop: 12 }}>Open the checklist →</p>
          </Link>
        </div>
      </section>
    </>
  );
}
