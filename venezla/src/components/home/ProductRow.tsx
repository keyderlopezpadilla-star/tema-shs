import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export function ProductRow({
  title,
  eyebrow,
  products,
  viewAllHref,
}: {
  title: string;
  eyebrow?: string;
  products: Product[];
  viewAllHref?: string;
}) {
  if (products.length === 0) return null;
  return (
    <section className="container-wide py-8 sm:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
        </div>
        {viewAllHref && (
          <Link href={viewAllHref} className="link-underline hidden items-center gap-1 text-sm font-semibold sm:inline-flex">
            Ver todo <ArrowRight size={16} />
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.id} as="div" delay={(i % 4) * 0.05}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
