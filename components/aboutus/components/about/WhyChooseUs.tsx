import Reveal from "@/components/aboutus/components/ui/Reveal";
import { iconMap } from "@/lib/icons";
import { whyChooseUs } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <section className="bg-bg py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">क्यों सदैव पूजा</span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">विश्वास, जो अनुभव से बना</h2>
        </Reveal>

        <div className="mt-16 space-y-16">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon];
            const reversed = i % 2 === 1;
            return (
              <Reveal
                key={item.title}
                className={`grid items-center gap-10 md:grid-cols-2 ${reversed ? "md:[direction:rtl]" : ""}`}
              >
                <div style={{ direction: "ltr" }} className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-4xl shadow-lux">
                  <div
                    className="flex h-full w-full items-center justify-center rounded-4xl"
                    style={{ background: "linear-gradient(135deg,#7A1024,#4A0A16)" }}
                  >
                    <Icon className="h-16 w-16 text-accent" strokeWidth={1.3} />
                  </div>
                </div>
                <div style={{ direction: "ltr" }} className="rounded-4xl border border-border bg-card p-10 shadow-lux">
                  <h3 className="font-deva text-2xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
