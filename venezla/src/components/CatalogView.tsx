"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/cn";

type SortKey = "relevancia" | "precio-asc" | "precio-desc" | "nuevo";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "relevancia", label: "Relevancia" },
  { key: "precio-asc", label: "Precio: menor a mayor" },
  { key: "precio-desc", label: "Precio: mayor a menor" },
  { key: "nuevo", label: "Novedades" },
];

export function CatalogView({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<SortKey>("relevancia");
  const [colors, setColors] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { allColors, allSizes, priceCeiling } = useMemo(() => {
    const colorMap = new Map<string, string>();
    const sizeSet = new Set<string>();
    let ceiling = 0;
    for (const p of products) {
      p.colors.forEach((c) => colorMap.set(c.name, c.hex));
      p.sizes.forEach((s) => sizeSet.add(s));
      ceiling = Math.max(ceiling, p.compareAtPrice ?? p.price);
    }
    return {
      allColors: Array.from(colorMap, ([name, hex]) => ({ name, hex })),
      allSizes: Array.from(sizeSet),
      priceCeiling: Math.ceil(ceiling / 10) * 10,
    };
  }, [products]);

  const effectiveMax = maxPrice || priceCeiling;

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (onlyOffers && !p.compareAtPrice) return false;
      if (p.price > effectiveMax) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name))) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "precio-asc":
          return a.price - b.price;
        case "precio-desc":
          return b.price - a.price;
        case "nuevo":
          return Number(b.new) - Number(a.new);
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
    return list;
  }, [products, colors, sizes, onlyOffers, effectiveMax, sort]);

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  const activeCount = colors.length + sizes.length + (onlyOffers ? 1 : 0) + (maxPrice ? 1 : 0);

  function clearAll() {
    setColors([]);
    setSizes([]);
    setOnlyOffers(false);
    setMaxPrice(0);
  }

  const Filters = (
    <div className="space-y-7">
      <FilterBlock title="Color">
        <div className="flex flex-wrap gap-2">
          {allColors.map((c) => {
            const active = colors.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggle(colors, setColors, c.name)}
                title={c.name}
                aria-pressed={active}
                className={cn(
                  "relative h-8 w-8 rounded-full border transition",
                  active ? "border-ink ring-2 ring-brand ring-offset-2" : "border-black/10"
                )}
                style={{ backgroundColor: c.hex }}
              >
                {active && (
                  <Check
                    size={14}
                    className="absolute inset-0 m-auto"
                    color={["#f2f2ee", "#e4f000", "#cbb994", "#9a9ea6"].includes(c.hex) ? "#111" : "#fff"}
                  />
                )}
              </button>
            );
          })}
        </div>
      </FilterBlock>

      <FilterBlock title="Talla">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => {
            const active = sizes.includes(s);
            return (
              <button
                key={s}
                onClick={() => toggle(sizes, setSizes, s)}
                aria-pressed={active}
                className={cn(
                  "min-w-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition",
                  active ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </FilterBlock>

      <FilterBlock title={`Precio máximo: ${effectiveMax} €`}>
        <input
          type="range"
          min={10}
          max={priceCeiling}
          step={5}
          value={effectiveMax}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-brand"
        />
      </FilterBlock>

      <FilterBlock title="Ofertas">
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyOffers}
            onChange={(e) => setOnlyOffers(e.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          Solo productos en oferta
        </label>
      </FilterBlock>

      {activeCount > 0 && (
        <button onClick={clearAll} className="text-sm font-semibold text-brand underline-offset-2 hover:underline">
          Borrar filtros ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="container-wide pb-20">
      {/* Toolbar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <p className="text-sm text-ink-muted">
          <span className="font-semibold text-ink">{filtered.length}</span> productos
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="btn-outline h-11 lg:hidden"
          >
            <SlidersHorizontal size={16} /> Filtros
            {activeCount > 0 && (
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-[11px] text-white">
                {activeCount}
              </span>
            )}
          </button>
          <label className="relative">
            <span className="sr-only">Ordenar</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="field h-11 cursor-pointer appearance-none pr-9"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Desktop filters */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">{Filters}</div>
        </aside>

        {/* Grid */}
        <div>
          {filtered.length === 0 ? (
            <div className="grid place-items-center rounded-2xl border border-dashed border-line py-24 text-center">
              <p className="text-lg font-semibold">No hay productos con estos filtros</p>
              <button onClick={clearAll} className="btn-outline mt-4">
                Borrar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-paper-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">Filtros</h3>
              <button onClick={() => setMobileFiltersOpen(false)} aria-label="Cerrar" className="btn-ghost h-10 w-10 rounded-full p-0">
                <X size={20} />
              </button>
            </div>
            {Filters}
            <button onClick={() => setMobileFiltersOpen(false)} className="btn-brand mt-6 w-full">
              Ver {filtered.length} productos
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 text-sm font-bold">{title}</h4>
      {children}
    </div>
  );
}
