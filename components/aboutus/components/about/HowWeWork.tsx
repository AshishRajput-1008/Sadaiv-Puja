import Reveal from "@/components/aboutus/components/ui/Reveal";
import { iconMap } from  "@/lib/icons";
import { howWeWork } from  "@/lib/data";


export default function HowWeWork() {
  return (
    <section className="overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">प्रक्रिया</span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">हम कैसे काम करते हैं</h2>
        </Reveal>

        <div className="relative mt-20">
          <svg className="absolute left-0 top-8 hidden h-4 w-full lg:block" viewBox="0 0 1200 20" preserveAspectRatio="none" aria-hidden>
            <line x1="60" y1="8" x2="1140" y2="8" className="mala-thread" />
          </svg>
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-6">
            {howWeWork.map((step, i) => {
              const Icon = iconMap[step.icon];
              return (
                <Reveal key={step.label} delay={(i % 4) as 0 | 1 | 2 | 3} className="text-center">
                  <div
                    className={`relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lux ${
                      ("final" in step && step.final) ? "bg-secondary" : "bg-primary"
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <p className="mt-5 font-medium text-ink">{step.label}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
