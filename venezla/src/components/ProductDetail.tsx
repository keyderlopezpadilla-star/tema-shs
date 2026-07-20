"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag, Star, Truck, RotateCcw, ShieldCheck, ChevronDown, Check, CircleCheck, CircleSlash } from "lucide-react";
import type { Product } from "@/lib/types";
import { money, discountPct } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { SafeImage } from "@/components/SafeImage";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const pct = discountPct(product.price, product.compareAtPrice);
  const soldOutSizes = product.soldOutSizes ?? [];

  // Availability: available unless the product is flagged unavailable, or the
  // chosen size is sold out. A product with no sizes is buyable if available.
  const selectedSizeSoldOut = Boolean(size) && soldOutSizes.includes(size);
  const canBuy = product.available && !selectedSizeSoldOut;

  function handleAdd() {
    if (!product.available) return;
    if (product.sizes.length > 0 && !size) {
      setError("Selecciona una talla");
      return;
    }
    if (selectedSizeSoldOut) {
      setError("Esa talla está agotada");
      return;
    }
    setError("");
    add({
      productId: product.id,
      ref: product.ref,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[activeImage] ?? product.images[0],
      color,
      size,
      qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div className="grid gap-4 sm:grid-cols-[84px_1fr] lg:sticky lg:top-24 lg:self-start">
        <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
          {product.images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              aria-label={`Ver imagen ${i + 1}`}
              className={cn(
                "relative h-20 w-16 flex-none overflow-hidden rounded-2xl border-2 transition sm:w-full",
                activeImage === i ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <SafeImage src={src} alt="" fill sizes="84px" className="object-cover" />
            </button>
          ))}
        </div>
        <div className="order-1 sm:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper-soft">
            <SafeImage
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-col gap-2">
              {pct && (
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase text-white shadow-soft">-{pct}%</span>
              )}
              {!product.available && (
                <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase text-white">Agotado</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="lg:pt-2">
        <p className="text-sm text-ink-muted">Ref. {product.ref}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-[2.6rem] sm:leading-[1.05]">{product.name}</h1>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex text-brand">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill={i < Math.round(product.rating) ? "currentColor" : "none"} strokeWidth={1.5} />
            ))}
          </div>
          <span className="text-sm text-ink-muted">
            {product.rating} · {product.reviews} valoraciones
          </span>
        </div>

        <div className="mt-5 flex items-baseline gap-3">
          <span className={cn("text-3xl font-bold", pct && "text-brand")}>{money(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-lg text-ink-muted line-through">{money(product.compareAtPrice)}</span>
          )}
          <span className="text-xs text-ink-muted">IVA incluido</span>
        </div>

        {/* Availability status */}
        <div className="mt-4">
          {product.available ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              <CircleCheck size={15} /> En stock · listo para enviar
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-soft px-3 py-1 text-sm font-medium text-ink-muted">
              <CircleSlash size={15} /> Temporalmente agotado
            </span>
          )}
        </div>

        <p className="mt-5 text-ink-soft">{product.description}</p>

        {/* Colors */}
        {product.colors.length > 0 && (
          <div className="mt-7">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold">Color</span>
              <span className="text-sm text-ink-muted">{color}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  title={c.name}
                  aria-pressed={color === c.name}
                  className={cn(
                    "h-9 w-9 rounded-full border transition hover:scale-110",
                    color === c.name ? "border-ink ring-2 ring-brand ring-offset-2" : "border-black/10"
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Sizes */}
        {product.sizes.length > 0 && (
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold">Talla</span>
              <button className="text-sm text-ink-muted underline-offset-2 hover:underline">Guía de tallas</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => {
                const isSoldOut = soldOutSizes.includes(s);
                return (
                  <button
                    key={s}
                    disabled={isSoldOut}
                    onClick={() => {
                      setSize(s);
                      setError("");
                    }}
                    aria-pressed={size === s}
                    className={cn(
                      "relative min-w-[52px] rounded-xl border px-4 py-3 text-sm font-medium transition",
                      isSoldOut
                        ? "cursor-not-allowed border-line text-ink-muted line-through opacity-50"
                        : size === s
                          ? "border-ink bg-ink text-white"
                          : "border-line hover:border-ink"
                    )}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            {error && <p className="mt-2 text-sm text-brand">{error}</p>}
          </div>
        )}

        {/* Qty + add */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <div className="inline-flex items-center justify-between rounded-full border border-line px-1">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Restar" className="grid h-11 w-11 place-items-center">
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-semibold">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} aria-label="Sumar" className="grid h-11 w-11 place-items-center">
              <Plus size={16} />
            </button>
          </div>
          <button onClick={handleAdd} disabled={!canBuy} className="btn-brand flex-1 sm:h-12">
            {!product.available ? (
              "No disponible"
            ) : added ? (
              <>
                <Check size={18} /> Añadido a la cesta
              </>
            ) : (
              <>
                <ShoppingBag size={18} /> Añadir · {money(product.price * qty)}
              </>
            )}
          </button>
        </div>

        {/* USP */}
        <ul className="mt-7 grid gap-3 rounded-2xl border border-line bg-paper-card p-5 text-sm">
          <li className="flex items-center gap-3"><Truck size={18} className="text-brand" /> Envío en 24-48 h · gratis desde 50 €</li>
          <li className="flex items-center gap-3"><RotateCcw size={18} className="text-brand" /> 30 días para cambios y devoluciones</li>
          <li className="flex items-center gap-3"><ShieldCheck size={18} className="text-brand" /> Pago 100% seguro</li>
        </ul>

        {/* Features accordion */}
        {product.features.length > 0 && (
          <div className="mt-6">
            <Accordion title="Características" defaultOpen>
              <ul className="list-disc space-y-1.5 pl-5 text-ink-soft">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Accordion>
            <Accordion title="Envíos y devoluciones">
              <p className="text-ink-soft">
                Preparamos tu pedido en 24-48 h. Envío gratuito a partir de 50 €. Dispones de 30 días
                para cambiar o devolver tu compra sin coste.
              </p>
            </Accordion>
          </div>
        )}
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-line">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between py-4 text-left font-semibold">
        {title}
        <ChevronDown size={18} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="pb-5">{children}</div>}
    </div>
  );
}
