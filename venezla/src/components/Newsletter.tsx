"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function Newsletter() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <section className="container-wide py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-center text-white sm:px-12">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(60% 60% at 20% 10%, rgba(255,77,45,0.5), transparent 60%), radial-gradient(50% 50% at 90% 90%, rgba(42,91,215,0.4), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-xl">
          <p className="eyebrow justify-center text-brand">Únete al club</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Ofertas antes que nadie</h2>
          <p className="mt-3 text-white/70">
            Suscríbete y recibe un <strong className="text-white">10% de descuento</strong> en tu primer pedido.
          </p>

          {sent ? (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-medium">
              <Check size={18} className="text-brand" /> ¡Gracias! Revisa tu correo.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setSent(true);
              }}
              className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo electrónico"
                className="flex-1 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-white/40"
              />
              <button type="submit" className="btn-brand">
                Suscribirme
              </button>
            </form>
          )}
          <p className="mt-3 text-xs text-white/50">Puedes darte de baja cuando quieras.</p>
        </div>
      </div>
    </section>
  );
}
