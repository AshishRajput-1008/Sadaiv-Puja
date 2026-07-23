import Reveal from "@/components/aboutus/components/ui/Reveal";
import { FlameIcon } from "@/lib/icons";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="bg-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">हमारी सेवाएँ</span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">आपकी आध्यात्मिक हर आवश्यकता</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 4) as 0 | 1 | 2 | 3}
              className="lift flex flex-col items-start gap-4 rounded-3xl border border-border bg-card p-6 shadow-lux"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: "linear-gradient(135deg,#C58A17,#EAB308)" }}
              >
                <FlameIcon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-deva font-semibold text-ink">{s.title}</p>
                <p className="mt-1 text-xs text-muted">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
