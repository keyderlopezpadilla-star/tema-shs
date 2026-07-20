"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { SafeImage } from "@/components/SafeImage";

export function CartDrawer() {
  const { items, isOpen, closeCart, setQty, remove, subtotal, freeShippingThreshold, freeShippingRemaining } = useCart();
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-paper-card shadow-lift"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Cesta de la compra"
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <ShoppingBag size={20} /> Tu cesta
              </h2>
              <button onClick={closeCart} aria-label="Cerrar" className="btn-ghost h-10 w-10 rounded-full p-0">
                <X size={20} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag size={40} className="text-ink-muted" />
                <p className="text-lg font-semibold">Tu cesta está vacía</p>
                <button onClick={closeCart} className="btn-brand">
                  Seguir comprando
                </button>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-5 py-4">
                  <p className="flex items-center gap-2 text-sm">
                    <Truck size={16} className="text-brand" />
                    {freeShippingRemaining > 0 ? (
                      <span>
                        Te faltan <strong>{money(freeShippingRemaining)}</strong> para el envío gratis
                      </span>
                    ) : (
                      <span className="font-semibold text-brand">¡Tienes envío gratis! 🎉</span>
                    )}
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper-soft">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {items.map((item) => (
                    <div key={item.key} className="flex gap-3">
                      <Link
                        href={`/producto/${item.ref}`}
                        onClick={closeCart}
                        className="relative h-24 w-20 flex-none overflow-hidden rounded-xl bg-paper-soft"
                      >
                        <SafeImage src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <Link href={`/producto/${item.ref}`} onClick={closeCart} className="text-sm font-semibold">
                            {item.name}
                          </Link>
                          <button
                            onClick={() => remove(item.key)}
                            className="text-xs text-ink-muted underline-offset-2 hover:underline"
                          >
                            Quitar
                          </button>
                        </div>
                        <p className="text-xs text-ink-muted">
                          {[item.color, item.size].filter(Boolean).join(" · ")}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-line">
                            <button
                              onClick={() => setQty(item.key, item.qty - 1)}
                              aria-label="Restar"
                              className="grid h-8 w-8 place-items-center"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm">{item.qty}</span>
                            <button
                              onClick={() => setQty(item.key, item.qty + 1)}
                              aria-label="Sumar"
                              className="grid h-8 w-8 place-items-center"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-sm font-bold">{money(item.price * item.qty)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <footer className="border-t border-line px-5 py-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-ink-muted">Subtotal</span>
                    <span className="text-lg font-bold">{money(subtotal)}</span>
                  </div>
                  <Link href="/checkout" onClick={closeCart} className="btn-brand w-full">
                    Finalizar compra
                  </Link>
                  <Link
                    href="/carrito"
                    onClick={closeCart}
                    className="btn-ghost mt-2 w-full text-sm"
                  >
                    Ver la cesta
                  </Link>
                  <p className="mt-2 text-center text-xs text-ink-muted">
                    Impuestos incluidos. Envío calculado en el pago.
                  </p>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
