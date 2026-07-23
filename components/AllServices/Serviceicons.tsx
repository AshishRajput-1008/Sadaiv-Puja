// Custom line-art icon set for Sadav Puja — Services page
// Kept as a single coherent stroke-based family (1.4px stroke, rounded caps)
// so every medallion reads as part of the same hand-carved motif language.

type IconProps = {
  className?: string;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** 1. Puja & Havan — fire pit with rising flames */
export function PujaHavanIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M14 30 L18 40 H30 L34 30 Z" />
      <path d="M18 30 H30" />
      <path d="M24 24c-2.2 2.6-2.2 5-0.6 6.4 1.6 1.4 3.4-0.2 2.6-2.2 2 1 2.6 3.4 1 5.2" />
      <path d="M19 24c-1.4 2-1.2 3.8 0 4.8" />
      <path d="M29 24c1.4 2 1.2 3.8 0 4.8" />
    </svg>
  );
}

/** 2. Mala Jaap — a strand of prayer beads forming a ring, with the guru bead + tassel */
export function MalaJaapIcon({ className }: IconProps) {
  const beads = Array.from({ length: 16 });
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      {beads.map((_, i) => {
        const angle = (i / beads.length) * Math.PI * 2 - Math.PI / 2;
        const cx = 24 + Math.cos(angle) * 14;
        const cy = 20 + Math.sin(angle) * 14;
        return <circle key={i} cx={cx} cy={cy} r={i === 0 ? 2.4 : 1.5} fill="currentColor" stroke="none" />;
      })}
      <path d="M24 34v8" />
      <circle cx="24" cy="44" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 3. Pandit Ji Se Puche — folded hands (namaste) */
export function AskPanditIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M24 12v22" />
      <path d="M24 14c-2-4-6-6-10-5 0 5 2 8 6 10-3 2-4 5-3 9 3 1 6 0 8-2" />
      <path d="M24 14c2-4 6-6 10-5 0 5-2 8-6 10 3 2 4 5 3 9-3 1-6 0-8-2" />
      <path d="M24 34c0 3 1.6 4.6 4 5.4" />
      <path d="M24 34c0 3-1.6 4.6-4 5.4" />
    </svg>
  );
}

/** 4. Astrology — crescent, star, and a thin orbit ring */
export function AstrologyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <circle cx="24" cy="24" r="15" strokeDasharray="2 3.2" />
      <path d="M27 16a9 9 0 1 0 0 16 7.2 7.2 0 0 1 0-16Z" />
      <path d="M33 14l1.1 2.4L36.5 17.5 34.1 18.6 33 21l-1.1-2.4L29.5 17.5 31.9 16.4Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 5. Daan & Seva — open giving hands cradling a small flame */
export function DaanSevaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M10 26c2 6 7 10 14 10s12-4 14-10" />
      <path d="M10 26c1.4-1.4 3-2 5-1.6" />
      <path d="M38 26c-1.4-1.4-3-2-5-1.6" />
      <path d="M24 26V15" />
      <path d="M24 15c-1.8 1.6-1.8 3.4-0.4 4.6 1.4 1 2.8-0.2 2-1.8 1.6 1 2 2.8 0.8 4.2" />
    </svg>
  );
}

/** 6. Festival — a small diya ringed by rangoli petals */
export function FestivalIcon({ className }: IconProps) {
  const petals = Array.from({ length: 8 });
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      {petals.map((_, i) => {
        const angle = (i / petals.length) * Math.PI * 2;
        const x1 = 24 + Math.cos(angle) * 12;
        const y1 = 24 + Math.sin(angle) * 12;
        const x2 = 24 + Math.cos(angle) * 16.5;
        const y2 = 24 + Math.sin(angle) * 16.5;
        return <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} />;
      })}
      <path d="M17 27 L20 33 H28 L31 27 Z" />
      <path d="M24 22c-1.6 1.8-1.6 3.6-0.4 4.6 1.2 1 2.4-0.2 1.8-1.6 1.4 0.8 1.8 2.4 0.8 3.6" />
    </svg>
  );
}

/** Hero illustration — a lit diya on a lotus base, framed by thin radiating arcs */
export function DiyaHeroIllustration({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...base}>
      <circle cx="100" cy="100" r="92" strokeDasharray="1 6" opacity="0.5" />
      <circle cx="100" cy="100" r="76" strokeDasharray="0.5 5" opacity="0.35" />

      {/* lotus base */}
      <path d="M62 132c8 10 20 15 38 15s30-5 38-15" />
      <path d="M70 132c4-6 4-12 0-17M130 132c-4-6-4-12 0-17M100 134c0-7 0-13 0-19M85 133c1-6-1-12-5-16M115 133c-1-6 1-12 5-16" />

      {/* diya bowl */}
      <path d="M56 118 L68 138 H132 L144 118 Z" strokeWidth="1.6" />
      <path d="M68 118 H132" />

      {/* flame */}
      <path
        d="M100 108c-6 8-6 15-1 19.5 5 4.3 10-0.6 7.8-6.6 6 3 7.8 10.2 3 15.8"
        strokeWidth="1.6"
      />
      <path d="M100 108c-3.4 5.8-3.4 11-0.6 14.4" strokeWidth="1.1" opacity="0.7" />
    </svg>
  );
}