import Reveal from "@/components/aboutus/components/ui/Reveal";
import { StarIcon } from "@/lib/icons";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32" style={{ background: "linear-gradient(180deg,#FFFDF9 0%,#FBF3E4 100%)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">भक्तों का विश्वास</span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">जो उन्होंने महसूस किया</h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={(i % 3) as 0 | 1 | 2}
              as="figure"
              className="lift rounded-5xl border border-border bg-card p-8 shadow-lux"
            >
              <div className="mb-4 flex gap-1" aria-label="5 में से 5 सितारे">
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon key={s} className="h-4 w-4 text-accent" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-ink/85">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full font-inter text-sm font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#7A1024,#C58A17)" }}
                >
                  {t.name.charAt(0)}
                </span>
                <span>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.city}</p>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
