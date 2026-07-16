import { Hero } from "@/components/home/Hero";
import { USPBar } from "@/components/USPBar";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { ProductRow } from "@/components/home/ProductRow";
import { SplitBanner } from "@/components/home/SplitBanner";
import { Newsletter } from "@/components/Newsletter";
import { getCategories, getFeaturedProducts, getNewProducts } from "@/lib/api";

export default async function HomePage() {
  const [categories, featured, novedades] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
    getNewProducts(4),
  ]);

  return (
    <>
      <Hero />
      <USPBar />
      <CategoryTiles categories={categories} />

      <ProductRow
        eyebrow="Lo más vendido"
        title="Destacados"
        products={featured}
        viewAllHref="/categoria/hombre"
      />

      <SplitBanner
        eyebrow="Sport collection"
        title="Rinde al máximo"
        text="Camisetas técnicas, conjuntos deportivos y cortavientos con tejidos transpirables de secado rápido."
        href="/categoria/deporte"
        cta="Ver colección deporte"
        image="https://picsum.photos/seed/venezla-sport/1200/900"
      />

      {novedades.length > 0 && (
        <ProductRow eyebrow="Recién llegado" title="Novedades" products={novedades} viewAllHref="/categoria/deporte" />
      )}

      <SplitBanner
        eyebrow="Workwear"
        title="Ropa laboral con diseño"
        text="Uniformes cómodos, seguros y resistentes para tu empresa o negocio. Alta visibilidad, calzado de seguridad y más."
        href="/categoria/laboral"
        cta="Descubrir laboral"
        image="https://picsum.photos/seed/venezla-workwear/1200/900"
        reverse
      />

      <Newsletter />
    </>
  );
}
