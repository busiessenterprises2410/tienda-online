export type Product = {
  slug: string;
  name: string;
  price: number;
  description: string;
  emoji: string;
};

export const products: Product[] = [
  {
    slug: "auriculares-inalambricos",
    name: "Auriculares Inalámbricos",
    price: 49990,
    description:
      "Auriculares Bluetooth con cancelación de ruido y hasta 24 horas de batería.",
    emoji: "🎧",
  },
  {
    slug: "mochila-urbana",
    name: "Mochila Urbana",
    price: 34990,
    description:
      "Mochila resistente al agua con compartimento acolchado para notebook de hasta 15 pulgadas.",
    emoji: "🎒",
  },
  {
    slug: "botella-termica",
    name: "Botella Térmica",
    price: 12990,
    description:
      "Mantiene tus bebidas frías por 24 horas o calientes por 12. Acero inoxidable de 750ml.",
    emoji: "🧴",
  },
  {
    slug: "teclado-mecanico",
    name: "Teclado Mecánico",
    price: 59990,
    description:
      "Teclado mecánico retroiluminado RGB con switches táctiles y diseño compacto.",
    emoji: "⌨️",
  },
  {
    slug: "lampara-escritorio",
    name: "Lámpara de Escritorio",
    price: 18990,
    description:
      "Lámpara LED regulable con puerto USB integrado y control táctil de intensidad.",
    emoji: "💡",
  },
  {
    slug: "zapatillas-running",
    name: "Zapatillas Running",
    price: 64990,
    description:
      "Zapatillas livianas con amortiguación de alto rendimiento para largas distancias.",
    emoji: "👟",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(price);
}
