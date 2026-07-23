import type { JSX, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.6,
  "aria-hidden": true,
  ...props,
});

export const FlameIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-3 3-4 6-4 9a4 4 0 108 0c0-3-1-6-4-9z" />
  </svg>
);

export const CompassIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
  </svg>
);

export const HandsIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 12c0 3 2.5 5 5 7 2.5-2 5-4 5-7a3 3 0 00-5-2 3 3 0 00-5 2z"
    />
  </svg>
);

export const ShieldIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6z" />
  </svg>
);

export const TagIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4h6a2 2 0 012 2v6l-9 9-8-8 9-9z" />
    <circle cx="15.5" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

export const LockIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path strokeLinecap="round" d="M8 11V8a4 4 0 018 0v3" />
  </svg>
);

export const MapIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 4l-6 2.5v14L9 18l6 2.5L21 18V4l-6 2.5" />
    <path d="M9 4v14M15 6.5v14" />
  </svg>
);

export const HeadsetIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 13a8 8 0 0116 0v4a2 2 0 01-2 2h-1v-6h3M4 13v4a2 2 0 002 2h1v-6H4" />
  </svg>
);

export const StarIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 3l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z" />
  </svg>
);

export const CheckIcon = (props: IconProps) => (
  <svg {...base({ ...props, strokeWidth: 2.5 })}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

export const PersonIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="8" r="4" />
    <path strokeLinecap="round" d="M4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...base({ ...props, strokeWidth: 2 })}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps) => (
  <svg {...base({ ...props, strokeWidth: 2 })}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...base({ ...props, strokeWidth: 2 })}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

// Process-step icons (How We Work)
export const BookIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path strokeLinecap="round" d="M8 2v4M16 2v4M4 10h16" />
  </svg>
);

export const ClockIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="9" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
  </svg>
);

/** String-keyed lookup so data.ts can reference icons without importing components directly. */
export const iconMap: Record<string, (props: IconProps) => JSX.Element> = {
  flame: FlameIcon,
  compass: CompassIcon,
  hands: HandsIcon,
  shield: ShieldIcon,
  tag: TagIcon,
  lock: LockIcon,
  map: MapIcon,
  headset: HeadsetIcon,
  star: StarIcon,
  book: BookIcon,
  person: PersonIcon,
  clock: ClockIcon,
};
