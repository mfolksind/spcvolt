import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LpsChecklist from "@/components/tools/LpsChecklist";

export const metadata: Metadata = {
  title: "Lightning protection risk checklist",
  description: "Does my building need lightning protection? A free checklist of the IEC 62305 risk factors.",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Free tool" title="Does my building need lightning protection?">
        A short checklist of the risk factors that IEC 62305 looks at, to help you decide whether to order a full risk
        assessment.
      </PageHero>
      <section className="section">
        <div className="container">
          <LpsChecklist />
        </div>
      </section>
    </>
  );
}
