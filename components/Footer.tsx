import Image from "next/image";
import Link from "next/link";
import { isLive, offices, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image src="/logo.png" alt="SPC" width={150} height={51} className="footer-logo" />
          <p className="muted">{site.tagline}. Earthing & lightning protection, wires & cables and electrical goods from {site.legalName}.</p>
          <p className="muted small">Manufacturing: {site.factories}</p>
        </div>
        <div>
          <h4>Products</h4>
          <Link href="/earthing-lps">Earthing & LPS</Link>
          <Link href="/cables">Wires & Cables</Link>
          <Link href="/fmeg">FMEG</Link>
          <Link href="/solutions">Solutions</Link>
        </div>
        <div>
          <h4>Resources</h4>
          <Link href="/certificates">Certificates</Link>
          <Link href="/tools/earthing-calculator">Earthing pit calculator</Link>
          <Link href="/tools/lps-risk-checklist">LPS risk checklist</Link>
          <Link href="/dealers">Find a dealer</Link>
        </div>
        <div>
          <h4>Company</h4>
          {[
            { href: "/about", label: "About us" },
            { href: "/company", label: "The company" },
            { href: "/promoters", label: "Promoters" },
            { href: "/contact", label: "Contact" },
          ]
            .filter((l) => isLive(l.href))
            .map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
        </div>
        <div>
          <h4>Offices</h4>
          {offices.map((o) => (
            <span key={o.city} className="footer-office">
              {o.city}, {o.country}
              {o.role === "Head office" ? " (head office)" : ""}
            </span>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2027 {site.legalName} (SPC). All rights reserved.</span>
        <span>
          <a href={site.phoneHref}>{site.phoneDisplay}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
        </span>
      </div>
    </footer>
  );
}
