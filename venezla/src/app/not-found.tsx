import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-wide grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-brand sm:text-8xl">404</p>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">Página no encontrada</h1>
        <p className="mx-auto mt-3 max-w-sm text-ink-muted">
          Lo sentimos, la página que buscas no existe o se ha movido.
        </p>
        <Link href="/" className="btn-brand mt-6">Volver al inicio</Link>
      </div>
    </section>
  );
}
