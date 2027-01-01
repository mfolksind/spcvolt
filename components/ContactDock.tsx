import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";

/** Call, WhatsApp and quote buttons, fixed to the bottom of every page. */
export default function ContactDock() {
  const wa = whatsappLink("Hello SPC, I would like a quote.");
  return (
    <div className="dock" role="complementary" aria-label="Contact SPC">
      <a href={site.phoneHref} className="dock-btn">
        Call
      </a>
      {wa ? (
        <a href={wa} className="dock-btn dock-wa" target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      ) : null}
      <Link href="/quote" className="dock-btn dock-quote">
        Get a quote
      </Link>
    </div>
  );
}
