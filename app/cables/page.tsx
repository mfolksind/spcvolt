import type { Metadata } from "next";
import Image from "next/image";
import VerticalPage from "@/components/VerticalPage";

export const metadata: Metadata = {
  title: "Wires & Cables",
  description:
    "SPC ACSR, AAAC and AL-59 conductors, LT aerial bunched, power and control cables, instrumentation cables, solar cables and FR, FRLS and ZHLS building wires.",
};

export default function Page() {
  return (
    <VerticalPage v="cables">
      <section className="section section-mist">
        <div className="container split">
          <div>
            <p className="eyebrow">Plant at Bhiwadi, Rajasthan</p>
            <h2>Reliable cables for every industry</h2>
            <p className="muted">
              SPC’s cable plant has an installed capacity of approx. 80,000 km of LT power, control and instrumentation
              cable a year, in multiple sizes, with depots in Delhi, Gujarat, Karnataka, Chhattisgarh and Rajasthan for
              supply across India.
            </p>
            <ul className="proof-list" style={{ marginTop: 20 }}>
              <li>Reliable quality</li>
              <li>Industry compliance</li>
              <li>Long-term partnership</li>
              <li>Pan-India supply</li>
            </ul>
          </div>
          <div className="split-img">
            <Image src="/images/site/cable-plant.webp" alt="Cable and conductor coils at the SPC plant" fill sizes="(max-width: 960px) 100vw, 560px" />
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
    </VerticalPage>
  );
}
