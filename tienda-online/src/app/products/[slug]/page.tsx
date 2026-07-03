import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProductBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Producto no encontrado | Tienda Online" };
  }

  return {
    title: `${product.name} | Tienda Online`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/products"
        className="text-sm text-black/60 hover:underline dark:text-white/60"
      >
        ← Volver a productos
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="flex h-40 w-40 flex-shrink-0 items-center justify-center rounded-lg border border-black/10 text-7xl dark:border-white/10">
          {product.emoji}
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold tracking-tight">
            {product.name}
          </h1>
          <p className="text-xl font-medium">{formatPrice(product.price)}</p>
          <p className="text-black/60 dark:text-white/60">
            {product.description}
          </p>
          <button
            type="button"
            className="mt-2 w-fit rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:opacity-90"
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}
