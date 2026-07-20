"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { SafeImage } from "@/components/SafeImage";

export default function CartPage() {
  const { items, setQty, remove, subtotal, freeShippingThreshold, freeShippingRemaining } = useCart();
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  if (items.length === 0) {
    return (
      <section className="container-wide py-20">
        <div className="mx-auto grid max-w-md place-items-center gap-4 text-center">
          <ShoppingBag size={44} className="text-ink-muted" />
          <h1 className="text-2xl font-bold">Tu cesta está vacía</h1>
          <p className="text-ink-muted">Descubre nuestras colecciones y encuentra tu próxima prenda favorita.</p>
          <Link href="/" className="btn-brand mt-2">Empezar a comprar</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-wide py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Tu cesta</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* Lines */}
        <div>
          {items.map((item) => (
            <div key={item.key} className="flex gap-4 border-b border-line py-5">
              <Link href={`/producto/${item.ref}`} className="relative h-28 w-24 flex-none overflow-hidden rounded-xl bg-paper-soft">
                <SafeImage src={item.image} alt={item.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link href={`/producto/${item.ref}`} className="font-semibold">{item.name}</Link>
                    <p className="text-sm text-ink-muted">Ref. {item.ref}</p>
                    <p className="text-sm text-ink-muted">{[item.color, item.size].filter(Boolean).join(" · ")}</p>
                  </div>
                  <span className="font-bold">{money(item.price * item.qty)}</span>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-full border border-line">
                    <button onClick={() => setQty(item.key, item.qty - 1)} aria-label="Restar" className="grid h-9 w-9 place-items-center">
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button onClick={() => setQty(item.key, item.qty + 1)} aria-label="Sumar" className="grid h-9 w-9 place-items-center">
                      <Plus size={14} />
                    </button>
                  </div>
                  <button onClick={() => remove(item.key)} className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-brand">
                    <Trash2 size={16} /> Quitar
                  </button>
                </div>
              </div>
            </div>
          ))}
          <Link href="/" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold link-underline">
            ← Seguir comprando
          </Link>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="text-lg font-bold">Resumen</h2>

            <div className="mt-4 rounded-xl bg-paper-soft p-3 text-sm">
              <p className="flex items-center gap-2">
                <Truck size={16} className="text-brand" />
                {freeShippingRemaining > 0 ? (
                  <span>Te faltan <strong>{money(freeShippingRemaining)}</strong> para el envío gratis</span>
                ) : (
                  <span className="font-semibold text-brand">¡Envío gratis conseguido!</span>
                )}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-muted">Subtotal</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Envío</span>
                <span>{freeShippingRemaining > 0 ? "Calculado en el pago" : "Gratis"}</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between border-t border-line pt-4 text-lg font-bold">
              <span>Total</span>
              <span>{money(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-ink-muted">Impuestos incluidos.</p>

            <Link href="/checkout" className="btn-brand mt-5 w-full">
              Finalizar compra <ArrowRight size={18} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
