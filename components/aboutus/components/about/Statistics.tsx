"use client";

import Reveal from "@/components/aboutus/components/ui/Reveal";
import { useCountUp } from "@/hooks/useCountUp";
import { stats } from "@/lib/data";

function StatItem({ target, suffix, label, delay }: { target: number; suffix: string; label: string; delay: 0 | 1 | 2 | 3 }) {
  const { ref, formatted } = useCountUp(target);
  return (
    <Reveal delay={delay} className="px-4 text-center">
      <p ref={ref} className="gold-text font-inter text-4xl font-extrabold lg:text-5xl">
        {formatted}
        {suffix}
      </p>
      <p className="mt-3 text-sm text-muted">{label}</p>
    </Reveal>
  );
}

export default function Statistics() {
  return (
    <section className="border-y border-border bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-2 divide-x divide-border md:grid-cols-4">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} delay={i as 0 | 1 | 2 | 3} />
          ))}
        </div>
      </div>
    </section>
  );
}
