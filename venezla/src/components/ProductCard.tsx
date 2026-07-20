"use client";

import Link from "next/link";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { money, discountPct } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { SafeImage } from "@/components/SafeImage";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const pct = discountPct(product.price, product.compareAtPrice);
  const href = `/producto/${product.ref}`;
  const primary = product.images[0];
  const secondary = product.images[1];

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    if (!product.available) return;
    const openSizes = product.sizes.filter((s) => !(product.soldOutSizes ?? []).includes(s));
    add({
      productId: product.id,
      ref: product.ref,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: primary,
      color: product.colors[0]?.name,
      size: openSizes[Math.floor(openSizes.length / 2)],
      qty: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  }

  return (
    <article className="group relative flex flex-col">
      <Link href={href} className="relative block overflow-hidden rounded-[20px] bg-paper-soft">
        <div className={cn("aspect-[4/5] w-full", !product.available && "opacity-70")}>
          <SafeImage
            src={primary}
            alt={product.name}
            width={900}
            height={1125}
            priority={priority}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
          />
          {secondary && (
            <SafeImage
              src={secondary}
              alt=""
              width={900}
              height={1125}
              sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </div>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badges.includes("nuevo") && product.available && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">Nuevo</span>
          )}
          {pct && (
            <span className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">-{pct}%</span>
          )}
        </div>

        {!product.available && (
          <div className="absolute inset-0 grid place-items-center">
            <span className="rounded-full bg-ink/85 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white backdrop-blur">
              Agotado
            </span>
          </div>
        )}

        {product.available && (
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`Añadir ${product.name} a la cesta`}
            className={cn(
              "absolute bottom-3 right-3 grid h-11 w-11 translate-y-2 place-items-center rounded-full shadow-soft transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:opacity-0",
              justAdded ? "bg-emerald-500 text-white" : "bg-white text-ink hover:bg-brand hover:text-white"
            )}
          >
            {justAdded ? <Check size={20} /> : <Plus size={20} />}
          </button>
        )}
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold leading-tight">
            <Link href={href} className="link-underline">{product.name}</Link>
          </h3>
          <span className="flex-none text-xs text-ink-muted">Ref. {product.ref}</span>
        </div>

        {product.colors.length > 0 && (
          <div className="mt-2 flex items-center gap-1.5">
            {product.colors.slice(0, 6).map((c) => (
              <span key={c.name} title={c.name} className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
            ))}
            {product.colors.length > 6 && <span className="text-xs text-ink-muted">+{product.colors.length - 6}</span>}
          </div>
        )}

        <div className="mt-2 flex items-baseline gap-2">
          <span className={cn("text-base font-bold", pct && "text-brand")}>{money(product.price)}</span>
          {product.compareAtPrice && <span className="text-sm text-ink-muted line-through">{money(product.compareAtPrice)}</span>}
        </div>
      </div>
    </article>
  );
}
