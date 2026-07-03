import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <section className="flex flex-col gap-4 pb-12">
        <h1 className="text-4xl font-bold tracking-tight">
          Bienvenido a Tienda Online
        </h1>
        <p className="max-w-xl text-black/60 dark:text-white/60">
          Encuentra productos seleccionados con la mejor calidad y precio.
          Explora nuestro catálogo completo o revisa los destacados de esta
          semana.
        </p>
        <Link
          href="/products"
          className="w-fit rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:opacity-90"
        >
          Ver todos los productos
        </Link>
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold">Destacados</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
