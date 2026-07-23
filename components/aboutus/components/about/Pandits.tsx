import Carousel from "@/components/aboutus/components/ui/Carousel";
import { CheckIcon, PersonIcon } from "@/lib/icons";
import { pandits } from "@/lib/data";

export default function Pandits() {
  return (
    <section id="pandits" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Carousel eyebrow="हमारे विशेषज्ञ" title="हमारे पंडितों से मिलिए" ariaLabel="पंडित">
          {pandits.map((p) => (
            <article
              key={p.name}
              className="lift snap-item w-72 shrink-0 overflow-hidden rounded-5xl border border-border bg-card shadow-lux"
            >
              <div
                className="relative flex h-40 items-center justify-center"
                style={{ background: "linear-gradient(135deg,#7A1024,#4A0A16)" }}
              >
                <PersonIcon className="h-16 w-16 text-white/85" strokeWidth={1.4} />
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-inter text-[10px] font-bold text-primary">
                  <CheckIcon className="h-3 w-3" /> सत्यापित
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-deva text-lg font-bold text-ink">{p.name}</h3>
                <p className="mt-1 font-inter text-xs font-semibold text-secondary">{p.experience}</p>
                <p className="mt-3 text-sm text-muted">{p.specialization}</p>
                <p className="mt-1 text-xs text-muted">भाषाएँ: {p.languages}</p>
                <p className="mt-1 text-xs text-muted">शहर: {p.city}</p>
                <button type="button" className="btn-gold mt-5 w-full rounded-full py-2.5 text-sm">
                  बुक करें
                </button>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
