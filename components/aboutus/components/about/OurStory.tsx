import Reveal from "@/components/aboutus/components/ui/Reveal";

import { storyTimeline } from "@/lib/data";

export default function OurStory() {
  return (
    <section id="story" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <Reveal className="relative">
          <div
            className="relative aspect-[4/5] max-w-md overflow-hidden rounded-5xl shadow-lux"
            style={{ background: "linear-gradient(160deg,#7A1024 0%,#4A0A16 100%)" }}
          >
            <svg viewBox="0 0 400 500" className="h-full w-full opacity-95" aria-hidden>
              <path d="M0 500 L0 260 C0 140 90 60 200 60 C310 60 400 140 400 260 L400 500 Z" fill="#8A1A2C" />
              <path d="M40 500 L40 280 C40 180 110 120 200 120 C290 120 360 180 360 280 L360 500 Z" fill="#5C0F1D" />
              <rect x="150" y="330" width="100" height="170" fill="#3A0A12" />
              <rect x="160" y="340" width="80" height="150" fill="#EAB308" opacity="0.12" />
              <g stroke="#F3D77A" strokeWidth="1" opacity="0.5" fill="none">
                <circle cx="200" cy="200" r="34" />
                <circle cx="200" cy="200" r="20" />
              </g>
            </svg>
            <span className="sr-only">प्राचीन भारतीय मंदिर का द्वार</span>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">हमारी प्रेरणा</span>
          <h2 className="mt-4 font-deva text-3xl font-bold leading-snug text-ink lg:text-4xl">
            एक विचार से एक
            <br />
            डिजिटल आस्था तक
          </h2>

          <ol className="relative mt-12">
            <svg className="absolute left-[15px] top-0 h-full w-4" aria-hidden>
              <line x1="8" y1="8" x2="8" y2="100%" className="mala-thread" />
            </svg>
            {storyTimeline.map((step) => (
              <li
                key={step.title}
                className={`relative pl-12 ${"final" in step && step.final ? "" : "pb-10"}`}>
                <span
                  className={`absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    "final" in step && step.final ? "border-primary bg-primary" : "border-secondary bg-white"
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${"final" in step && step.final ? "bg-white" : "mala-bead"}`} />
                </span>
                {"year" in step && step.year && (
                  <p className="font-inter text-sm font-semibold text-secondary">{step.year}</p>
                )}
                <p className="mt-1 font-medium text-ink">{step.title}</p>
                <p className="mt-1 text-sm text-muted">{step.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
