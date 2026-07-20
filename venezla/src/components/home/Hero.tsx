import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";

export function Hero() {
  return (
    <section className="container-wide pt-4 sm:pt-6">
      <div className="relative overflow-hidden rounded-[32px] bg-ink text-white">
        <SafeImage
          src="https://picsum.photos/seed/venezla-hero/1920/1200"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

        <div className="relative flex min-h-[500px] flex-col justify-center gap-6 px-6 py-20 sm:min-h-[620px] sm:px-16 lg:max-w-2xl">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-white/80 backdrop-blur">
            Nueva temporada 2026
          </span>
          <h1 className="text-[2.75rem] font-bold leading-[0.98] tracking-tight sm:text-7xl">
            Viste tu día.
            <br />
            <span className="text-white/60">Trabaja. Entrena. Vive.</span>
          </h1>
          <p className="max-w-lg text-lg text-white/70">
            Textil, deporte y ropa laboral con calidad profesional al mejor precio de público.
            Miles de referencias con envío en 24-48 h.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Link href="/categoria/hombre" className="btn-brand">
              Comprar ahora <ArrowRight size={18} />
            </Link>
            <Link href="/categoria/laboral" className="btn border border-white/20 text-white hover:bg-white/10">
              Ver ropa laboral
            </Link>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
            <div className="flex text-brand">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span>+12.000 clientes satisfechos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
