import Link from "next/link";

export default function CtaBand({
  title = "Tell us about your project",
  text = "Send your drawings or bill of materials. Our team replies with a quote and the certificates your approval needs.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Link href="/quote" className="btn btn-primary">
            Get a quote
          </Link>
          <Link href="/dealers" className="btn btn-ghost-light">
            Find a dealer
          </Link>
        </div>
      </div>
    </section>
  );
}
