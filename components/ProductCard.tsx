import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/${p.vertical}/${p.slug}`} className="card product-card">
      <div className="product-img">
        <Image src={p.image} alt={p.name} fill sizes="(max-width: 700px) 50vw, 260px" />
      </div>
      <div className="product-body">
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <span className="price-band">{p.priceFrom ? `From ${p.priceFrom}` : "Price on request"}</span>
      </div>
    </Link>
  );
}
