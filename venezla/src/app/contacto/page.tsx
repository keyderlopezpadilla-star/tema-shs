"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Check } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="container-wide py-12">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Estamos aquí</p>
          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Contacto</h1>
          <p className="mt-4 max-w-md text-ink-muted">
            ¿Tienes dudas sobre un producto, tu pedido o necesitas ayuda con una compra al por mayor?
            Escríbenos y te respondemos lo antes posible.
          </p>

          <div className="mt-8 space-y-4">
            <a href="mailto:hola@venez.la" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand"><Mail size={18} /></span>
              <span><span className="block text-sm text-ink-muted">Correo</span><span className="font-medium">hola@venez.la</span></span>
            </a>
            <a href="tel:+34900000000" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand"><Phone size={18} /></span>
              <span><span className="block text-sm text-ink-muted">Teléfono</span><span className="font-medium">+34 900 000 000</span></span>
            </a>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand"><MapPin size={18} /></span>
              <span><span className="block text-sm text-ink-muted">Atención</span><span className="font-medium">Lunes a viernes · 9:00 – 18:00</span></span>
            </div>
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          {sent ? (
            <div className="grid h-full place-items-center gap-3 py-10 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-brand"><Check size={26} /></span>
              <h2 className="text-xl font-bold">¡Mensaje enviado!</h2>
              <p className="text-ink-muted">Gracias por escribirnos. Te contestaremos muy pronto.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <h2 className="text-xl font-bold">Envíanos un mensaje</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="Nombre" className="field" />
                <input required type="email" placeholder="Correo" className="field" />
              </div>
              <input placeholder="Asunto" className="field" />
              <textarea required rows={5} placeholder="Tu mensaje" className="field resize-none" />
              <label className="flex items-start gap-2 text-xs text-ink-muted">
                <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-brand" />
                He leído y acepto la política de privacidad.
              </label>
              <button type="submit" className="btn-brand w-full">Enviar mensaje</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
