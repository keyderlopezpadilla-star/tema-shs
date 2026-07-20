import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

interface BannerProps {
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  image: string;
  reverse?: boolean;
}

export function SplitBanner({ eyebrow, title, text, href, cta, image, reverse }: BannerProps) {
  return (
    <section className="container-wide py-8 sm:py-10">
      <Reveal>
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-line bg-paper-card md:grid-cols-2">
          <div className={`relative aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[360px] ${reverse ? "md:order-2" : ""}`}>
            <SafeImage src={image} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-6 py-10 sm:px-10">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
            <p className="mt-3 max-w-md text-ink-muted">{text}</p>
            <Link href={href} className="btn-primary mt-6">
              {cta} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
