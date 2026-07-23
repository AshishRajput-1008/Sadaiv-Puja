"use client";

import { useRef, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons";
import Reveal from "@/components/aboutus/components/ui/Reveal";

export default function Carousel({
  children,
  ariaLabel,
  eyebrow,
  title,
}: {
  children: ReactNode;
  ariaLabel: string;
  eyebrow: string;
  title: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    rowRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <div>
      <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
            {eyebrow}
          </span>
          <h2 className="mt-4 font-deva text-3xl font-bold text-ink lg:text-4xl">{title}</h2>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={`पिछला ${ariaLabel} देखें`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={`अगला ${ariaLabel} देखें`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </Reveal>
      <div
        ref={rowRef}
        role="region"
        aria-label={ariaLabel}
        className="snap-row -mx-6 mt-12 flex gap-6 overflow-x-auto px-6 pb-4 lg:mx-0 lg:px-0"
      >
        {children}
      </div>
    </div>
  );
}
