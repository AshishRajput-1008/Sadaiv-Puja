import Reveal from "@/components/aboutus/components/ui/Reveal";
import { iconMap } from "@/lib/icons";
import { mvv } from "@/lib/data";





export default function MissionVisionValues() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32" style={{ background: "linear-gradient(180deg,#FFFDF9 0%,#FBF3E4 100%)" }}>
      <div className="blob right-10 top-10 h-[380px] w-[380px] bg-gradient-to-br from-accent to-secondary" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">हमारा आधार</span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">जो हमें दिशा देता है</h2>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {mvv.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delay={i as 0 | 1 | 2} className="lift glass rounded-4xl p-10 shadow-lux">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-deva text-xl font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
