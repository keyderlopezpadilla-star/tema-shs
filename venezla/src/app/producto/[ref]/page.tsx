import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getAllProductRefs, getProductByRef, getRelatedProducts } from "@/lib/api";
import { getCategoryBySlug } from "@/lib/categories";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductCard } from "@/components/ProductCard";
import { money } from "@/lib/format";

export async function generateStaticParams() {
  const refs = await getAllProductRefs();
  return refs.map((ref) => ({ ref }));
}

export async function generateMetadata({ params }: { params: { ref: string } }): Promise<Metadata> {
  const product = await getProductByRef(params.ref);
  if (!product) return { title: "Producto" };
  return {
    title: `${product.name} (Ref. ${product.ref})`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: { params: { ref: string } }) {
  const product = await getProductByRef(params.ref);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const category = getCategoryBySlug(product.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.ref,
    description: product.description,
    image: product.images,
    offers: {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="container-wide py-6">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted">
          <Link href="/" className="hover:text-ink">Inicio</Link>
          <ChevronRight size={14} />
          {category && (
            <>
              <Link href={`/categoria/${category.slug}`} className="hover:text-ink">{category.name}</Link>
              <ChevronRight size={14} />
            </>
          )}
          <span className="text-ink">{product.name}</span>
        </nav>
      </section>

      <section className="container-wide pb-16">
        <ProductDetail product={product} />
      </section>

      {related.length > 0 && (
        <section className="container-wide pb-20">
          <h2 className="mb-6 text-2xl font-bold sm:text-3xl">También te puede gustar</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
