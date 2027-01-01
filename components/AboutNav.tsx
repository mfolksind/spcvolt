import Link from "next/link";
import { isLive } from "@/lib/site";

const links = [
  { href: "/about", label: "About us" },
  { href: "/company", label: "The company" },
  { href: "/promoters", label: "Promoters" },
  { href: "/contact", label: "Contact" },
];

export default function AboutNav({ current }: { current: string }) {
  return (
    <nav className="subnav container" aria-label="About SPC">
      {links.filter((l) => isLive(l.href)).map((l) => (
        <Link key={l.href} href={l.href} className={l.href === current ? "active" : undefined} aria-current={l.href === current ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
