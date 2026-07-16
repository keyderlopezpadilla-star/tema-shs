import Link from "next/link";
import { Instagram, Facebook, Youtube } from "lucide-react";
import type { Category } from "@/lib/types";
import { Logo } from "./Logo";

export function Footer({ categories }: { categories: Category[] }) {
  const colecciones = categories.filter((c) => c.group === "colecciones");
  const laboral = categories.filter((c) => c.group === "laboral");

  const help = [
    { label: "Envíos y entregas", href: "/contacto" },
    { label: "Devoluciones", href: "/contacto" },
    { label: "Guía de tallas", href: "/contacto" },
    { label: "Contacto", href: "/contacto" },
  ];

  return (
    <footer className="border-t border-line bg-paper-card">
      <div className="container-wide grid grid-cols-2 gap-10 py-14 md:grid-cols-4 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            Textil, deporte y ropa laboral para el público. Calidad profesional, precios directos y
            envío rápido a toda España.
          </p>
          <div className="mt-5 flex gap-2">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Red social"
                className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ink hover:text-brand"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Tienda" links={colecciones.map((c) => ({ label: c.name, href: `/categoria/${c.slug}` }))} />
        <FooterCol title="Laboral" links={laboral.map((c) => ({ label: c.name, href: `/categoria/${c.slug}` }))} />
        <FooterCol title="Ayuda" links={help} />
      </div>

      <div className="border-t border-line">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-5 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} vene.zla · Todos los derechos reservados</p>
          <div className="flex gap-4">
            <Link href="/contacto" className="hover:text-ink">Aviso legal</Link>
            <Link href="/contacto" className="hover:text-ink">Privacidad</Link>
            <Link href="/contacto" className="hover:text-ink">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sm text-ink-muted transition-colors hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
