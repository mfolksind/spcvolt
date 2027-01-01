import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactDock from "@/components/ContactDock";
import { site } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SPC | Earthing, Lightning Protection, Wires & Cables",
    template: "%s | SPC",
  },
  description:
    "SPC (Shivpriya Cables): earthing and lightning protection systems, wires, cables and conductors, made in India since 1958. Head office Delhi, with offices in Dubai, Montreal and Hong Kong.",
  openGraph: {
    siteName: "SPC",
    type: "website",
    images: ["/images/products/earthing-range.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sora.variable}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ContactDock />
      </body>
    </html>
  );
}
