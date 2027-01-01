import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/ProductPage";
import { getProduct, productsFor } from "@/lib/products";

export function generateStaticParams() {
  return productsFor("earthing-lps").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct("earthing-lps", slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, openGraph: { images: [p.image] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct("earthing-lps", slug);
  if (!p) notFound();
  return <ProductPage p={p} />;
}
