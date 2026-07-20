"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, CheckCircle2, CreditCard, Truck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { Logo } from "@/components/Logo";
import { SafeImage } from "@/components/SafeImage";

export default function CheckoutPage() {
  const { items, subtotal, freeShippingRemaining, clear } = useCart();
  const [done, setDone] = useState(false);
  const [orderId, setOrderId] = useState("");

  const shipping = freeShippingRemaining > 0 && subtotal > 0 ? 3.95 : 0;
  const total = subtotal + shipping;

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    // NOTE: This is the UI flow only. Connect your real payment provider
    // (Stripe / Redsys / PayPal…) here before going live.
    setOrderId("VZ-" + Math.floor(100000 + Math.random() * 900000));
    setDone(true);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (done) {
    return (
      <section className="container-wide py-20">
        <div className="mx-auto grid max-w-lg place-items-center gap-4 text-center">
          <CheckCircle2 size={56} className="text-brand" />
          <h1 className="text-3xl font-bold">¡Pedido confirmado!</h1>
          <p className="text-ink-muted">
            Gracias por tu compra. Tu número de pedido es <strong className="text-ink">{orderId}</strong>.
            Te hemos enviado un correo con los detalles.
          </p>
          <Link href="/" className="btn-brand mt-2">Volver a la tienda</Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container-wide py-20 text-center">
        <h1 className="text-2xl font-bold">No hay nada que pagar</h1>
        <p className="mt-2 text-ink-muted">Tu cesta está vacía.</p>
        <Link href="/" className="btn-brand mt-5">Ir a la tienda</Link>
      </section>
    );
  }

  return (
    <section className="container-wide py-10">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/carrito" className="text-sm text-ink-muted hover:text-ink">← Volver a la cesta</Link>
        <span className="flex items-center gap-1.5 text-sm text-ink-muted"><Lock size={14} /> Pago seguro</span>
      </div>

      <form onSubmit={placeOrder} className="grid gap-10 lg:grid-cols-[1fr_400px]">
        {/* Form */}
        <div className="space-y-8">
          <fieldset>
            <legend className="mb-4 flex items-center gap-2 text-lg font-bold"><Truck size={18} /> Datos de envío</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <input required placeholder="Nombre" className="field" autoComplete="given-name" />
              <input required placeholder="Apellidos" className="field" autoComplete="family-name" />
              <input required type="email" placeholder="Correo electrónico" className="field sm:col-span-2" autoComplete="email" />
              <input required type="tel" placeholder="Teléfono" className="field sm:col-span-2" autoComplete="tel" />
              <input required placeholder="Dirección" className="field sm:col-span-2" autoComplete="street-address" />
              <input required placeholder="Ciudad" className="field" autoComplete="address-level2" />
              <input required placeholder="Código postal" className="field" autoComplete="postal-code" />
              <input required placeholder="Provincia" className="field sm:col-span-2" autoComplete="address-level1" />
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-4 flex items-center gap-2 text-lg font-bold"><CreditCard size={18} /> Pago</legend>
            <div className="rounded-2xl border border-line p-4">
              <label className="flex items-center gap-3 text-sm font-medium">
                <input type="radio" name="pay" defaultChecked className="h-4 w-4 accent-brand" />
                Tarjeta de crédito / débito
              </label>
              <div className="mt-4 grid gap-3">
                <input placeholder="Número de tarjeta" className="field" inputMode="numeric" />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="MM / AA" className="field" />
                  <input placeholder="CVC" className="field" inputMode="numeric" />
                </div>
              </div>
              <p className="mt-3 text-xs text-ink-muted">
                Demo: no se procesa ningún cobro real. Conecta tu pasarela (Stripe, Redsys o PayPal) para cobrar.
              </p>
            </div>
          </fieldset>

          <button type="submit" className="btn-brand w-full sm:h-12">
            <Lock size={16} /> Pagar {money(total)}
          </button>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <div className="mb-4"><Logo /></div>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
                  <div className="relative h-16 w-14 flex-none overflow-hidden rounded-lg bg-paper-soft">
                    <SafeImage src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-ink text-[11px] text-white">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-ink-muted">{[item.color, item.size].filter(Boolean).join(" · ")}</p>
                  </div>
                  <span className="text-sm font-semibold">{money(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><span className="text-ink-muted">Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-ink-muted">Envío</span><span>{shipping === 0 ? "Gratis" : money(shipping)}</span></div>
            </div>
            <div className="mt-3 flex justify-between border-t border-line pt-3 text-lg font-bold">
              <span>Total</span><span>{money(total)}</span>
            </div>
          </div>
        </aside>
      </form>
    </section>
  );
}
