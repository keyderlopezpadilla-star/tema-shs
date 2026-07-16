import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getCategories, getProducts } from "@/lib/api";
import { getCategoryBySlug } from "@/lib/categories";
import { CatalogView } from "@/components/CatalogView";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const category = getCategoryBySlug(params.slug);
  if (!category) return { title: "Categoría" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();

  const products = await getProducts({ category: params.slug });

  return (
    <>
      <section className="container-wide pt-6">
        <nav className="flex items-center gap-1.5 text-sm text-ink-muted">
          <Link href="/" className="hover:text-ink">Inicio</Link>
          <ChevronRight size={14} />
          <span className="text-ink">{category.name}</span>
        </nav>
        <div className="mt-4 max-w-2xl">
          <h1 className="text-4xl font-bold sm:text-5xl">{category.name}</h1>
          <p className="mt-3 text-ink-muted">{category.description}</p>
        </div>
      </section>

      <div className="pt-8">
        <CatalogView products={products} />
      </div>
    </>
  );
}
