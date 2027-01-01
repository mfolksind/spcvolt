import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "FMEG",
  description: "SPC fast-moving electrical goods, coming soon under the SPC brand.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Coming soon" title="FMEG by SPC">
        Fast-moving electrical goods are the newest part of SPC, built on the same testing and quality as our earthing
        and cable ranges. The range launches soon.
      </PageHero>
      <section className="section">
        <div className="container split">
          <div>
            <h2>Be the first to stock SPC FMEG</h2>
            <p className="muted">
              Distributors and retailers who want to carry the SPC range can register their interest now. We will share
              the range and dealer terms at launch.
            </p>
            <div className="btn-row">
              <Link href="/quote?type=distributor&vertical=fmeg" className="btn btn-primary">
                Register interest
              </Link>
            </div>
          </div>
          <div>
            <h2>Available today</h2>
            <p className="muted">
              For solar and electrical protection, SPC already supplies DC MCBs, surge protection devices, ACDB and DCDB
              boxes and cable trays.
            </p>
            <div className="btn-row">
              <Link href="/earthing-lps/dc-mcb" className="btn btn-ghost">DC MCB</Link>
              <Link href="/earthing-lps/surge-protection-device" className="btn btn-ghost">SPD</Link>
              <Link href="/earthing-lps/acdb-dcdb" className="btn btn-ghost">ACDB & DCDB</Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
