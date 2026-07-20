import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

export function CategoryTiles({ categories }: { categories: Category[] }) {
  const list = categories.slice(0, 6);
  return (
    <section className="container-wide py-16 sm:py-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Explora</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Compra por categoría</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {list.map((c, i) => (
          <Reveal key={c.slug} as="article" delay={i * 0.05}>
            <Link
              href={`/categoria/${c.slug}`}
              className="group relative block overflow-hidden rounded-2xl"
            >
              <div className="aspect-[4/5] sm:aspect-[16/11]">
                <SafeImage
                  src={c.image}
                  alt={c.name}
                  width={1200}
                  height={825}
                  sizes="(min-width:1024px) 33vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div className="text-white">
                  <h3 className="text-xl font-bold">{c.name}</h3>
                  <p className="mt-0.5 line-clamp-1 max-w-[80%] text-sm text-white/70">{c.description}</p>
                </div>
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
