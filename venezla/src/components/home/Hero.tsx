import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="container-wide pt-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-3xl bg-ink text-white">
        <Image
          src="https://picsum.photos/seed/venezla-hero/1920/1080"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-transparent" />
        <div className="relative flex min-h-[460px] flex-col justify-center gap-5 px-6 py-16 sm:min-h-[560px] sm:px-14 lg:max-w-2xl">
          <span className="eyebrow text-brand">Nueva temporada 2026</span>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-6xl">
            Viste tu día.
            <br />
            Trabaja, entrena, vive.
          </h1>
          <p className="max-w-lg text-lg text-white/75">
            Textil, deporte y ropa laboral con calidad profesional al mejor precio de público.
            Miles de referencias con envío en 24-48 h.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link href="/categoria/hombre" className="btn-brand">
              Comprar ahora <ArrowRight size={18} />
            </Link>
            <Link href="/categoria/laboral" className="btn border border-white/20 text-white hover:bg-white/10">
              Ver ropa laboral
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
