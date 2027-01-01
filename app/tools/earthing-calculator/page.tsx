import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EarthingCalculator from "@/components/tools/EarthingCalculator";

export const metadata: Metadata = {
  title: "Earthing pit calculator",
  description: "Free calculator: how many earth pits do I need? Estimate from soil resistivity, target resistance and electrode size (IS 3043).",
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Free tool" title="How many earth pits do I need?">
        Enter your soil resistivity and the earth resistance you need. The calculator estimates the resistance of one SPC
        electrode and the number of pits for your target.
      </PageHero>
      <section className="section">
        <div className="container">
          <EarthingCalculator />
        </div>
      </section>
    </>
  );
}
