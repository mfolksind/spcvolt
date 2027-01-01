import Image from "next/image";
import Link from "next/link";
import { isLive, nav } from "@/lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Head office Delhi · Dubai · Montreal · Hong Kong</span>
          <span className="topbar-right">
            <a href="tel:+919711826427">+91-9711826427</a>
            <a href="mailto:info@spcvolt.com">info@spcvolt.com</a>
          </span>
        </div>
      </div>
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="SPC home">
          <Image src="/logo.png" alt="SPC" width={300} height={101} priority />
        </Link>
        <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-label="Open menu" />
        <label htmlFor="nav-toggle" className="nav-burger" aria-hidden="true">
          <span />
          <span />
          <span />
        </label>
        <nav className="main-nav" aria-label="Main">
          {nav.filter((n) => isLive(n.href)).map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/quote" className="btn btn-primary btn-sm">
            Get a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
