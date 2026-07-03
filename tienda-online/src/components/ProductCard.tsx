import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="flex flex-col gap-3 rounded-lg border border-black/10 p-5 transition hover:border-black/30 dark:border-white/10 dark:hover:border-white/30"
    >
      <span className="text-4xl">{product.emoji}</span>
      <span className="font-medium">{product.name}</span>
      <span className="text-sm text-black/60 dark:text-white/60">
        {formatPrice(product.price)}
      </span>
    </Link>
  );
}
