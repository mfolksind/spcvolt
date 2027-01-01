import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Certificates & test reports",
  description: "SPC certifications: CE, ISO, a European laboratory test report and certified earthing compound.",
};

/**
 * To publish a certificate PDF: put it in /public/downloads and set `file`
 * below (e.g. "/downloads/spc-ce-certificate.pdf"). Until then the card offers
 * the document on request.
 */
const certificates: { name: string; text: string; file?: string }[] = [
  { name: "CE certification", text: "European conformity marking for SPC products." },
  { name: "ISO certification", text: "Certified management system for manufacturing and supply." },
  { name: "European laboratory test report", text: "Independent testing of SPC earthing and lightning protection products at a European laboratory." },
  { name: "Earthing compound certificate", text: "Certification for SPC chemical earthing compound." },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Proof you can check" title="Certificates & test reports">
        Consultants and approval teams check this page first. Each certificate is available to download or on request
        with your quote.
      </PageHero>
      <section className="section">
        <div className="container grid grid-2">
          {certificates.map((c) => (
            <div key={c.name} className="card">
              <h3>{c.name}</h3>
              <p>{c.text}</p>
              <div className="btn-row" style={{ marginTop: 16 }}>
                {c.file ? (
                  <a href={c.file} className="btn btn-dark btn-sm">Download PDF</a>
                ) : (
                  <Link href={`/quote?document=${encodeURIComponent(c.name)}`} className="btn btn-dark btn-sm">
                    Request a copy
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Need documents for vendor approval?" text="Tell us the project and the approval you are applying for. We send the certificate pack and test reports with your quote." />
    </>
  );
}
