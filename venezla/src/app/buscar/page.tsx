import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { getProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = { title: "Buscar" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const products = q ? await getProducts({ search: q }) : [];

  return (
    <section className="container-wide py-10">
      <div className="flex items-center gap-2 text-ink-muted">
        <Search size={18} />
        <span className="text-sm">Búsqueda</span>
      </div>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
        {q ? <>Resultados para “{q}”</> : "¿Qué estás buscando?"}
      </h1>
      <p className="mt-2 text-ink-muted">
        {q ? `${products.length} productos encontrados` : "Escribe en el buscador de la cabecera."}
      </p>

      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : q ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-20 text-center">
          <p className="text-lg font-semibold">Sin resultados para “{q}”</p>
          <p className="mt-1 text-ink-muted">Prueba con otro término o revisa las categorías.</p>
          <Link href="/" className="btn-outline mt-5">Volver al inicio</Link>
        </div>
      ) : null}
    </section>
  );
}
