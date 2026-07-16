"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingBag, User, Menu, X, ChevronRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

export function Header({ categories }: { categories: Category[] }) {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const colecciones = categories.filter((c) => c.group === "colecciones");
  const laboral = categories.filter((c) => c.group === "laboral");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!term.trim()) return;
    router.push(`/buscar?q=${encodeURIComponent(term.trim())}`);
    setSearchOpen(false);
  }

  const navGroups: { label: string; items: Category[] }[] = [
    { label: "Colecciones", items: colecciones },
    { label: "Ropa laboral", items: laboral },
  ];

  return (
    <header className="sticky top-0 z-40">
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-line bg-paper/80 backdrop-blur-xl"
            : "border-transparent bg-paper"
        )}
      >
        <div className="container-wide flex h-16 items-center justify-between gap-4">
          {/* Left: mobile toggle + nav */}
          <div className="flex items-center gap-2 lg:flex-1">
            <button
              className="btn-ghost -ml-2 h-11 w-11 rounded-full p-0 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu size={22} />
            </button>
            <nav className="hidden items-center gap-6 lg:flex">
              {colecciones.slice(0, 4).map((c) => (
                <div key={c.slug} className="group relative">
                  <Link
                    href={`/categoria/${c.slug}`}
                    className="py-2 text-sm font-medium text-ink transition-colors hover:text-brand"
                  >
                    {c.name}
                  </Link>
                </div>
              ))}
              <div className="group relative">
                <button className="py-2 text-sm font-medium text-ink transition-colors hover:text-brand">
                  Laboral
                </button>
                <div className="invisible absolute left-0 top-full w-64 translate-y-1 rounded-2xl border border-line bg-paper-card p-2 opacity-0 shadow-lift transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {laboral.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/categoria/${c.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm hover:bg-paper-soft"
                    >
                      {c.name}
                      <ChevronRight size={16} className="text-ink-muted" />
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </div>

          {/* Center: logo */}
          <Link href="/" aria-label="vene.zla — inicio" className="flex-none">
            <Logo />
          </Link>

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-1 lg:flex-1">
            <button
              className="btn-ghost h-11 w-11 rounded-full p-0"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Buscar"
            >
              <Search size={20} />
            </button>
            <Link href="/contacto" className="btn-ghost hidden h-11 w-11 rounded-full p-0 sm:grid" aria-label="Cuenta">
              <User size={20} />
            </Link>
            <button
              onClick={openCart}
              className="btn-ghost relative h-11 w-11 rounded-full p-0"
              aria-label={`Cesta (${count})`}
            >
              <ShoppingBag size={20} />
              {count > 0 && (
                <span className="absolute right-1 top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-line bg-paper-card">
            <form onSubmit={submitSearch} className="container-wide flex items-center gap-3 py-3">
              <Search size={20} className="text-ink-muted" />
              <input
                autoFocus
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Buscar productos, referencias…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-ink-muted"
              />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Cerrar búsqueda">
                <X size={20} className="text-ink-muted" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-paper-card">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button onClick={() => setMobileOpen(false)} aria-label="Cerrar menú" className="btn-ghost h-10 w-10 rounded-full p-0">
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {navGroups.map((group) => (
                <div key={group.label} className="mb-4">
                  <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wider text-ink-muted">
                    {group.label}
                  </p>
                  {group.items.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/categoria/${c.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium hover:bg-paper-soft"
                    >
                      {c.name}
                      <ChevronRight size={18} className="text-ink-muted" />
                    </Link>
                  ))}
                </div>
              ))}
              <Link href="/contacto" className="flex items-center gap-2 rounded-xl px-3 py-3 text-[15px] font-medium hover:bg-paper-soft">
                <User size={18} /> Contacto
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
