"use client";

import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
}

const DELAY_CLASS: Record<number, string> = {
  0: "",
  1: "delay-[120ms]",
  2: "delay-[240ms]",
  3: "delay-[360ms]",
};

/**
 * Fades an element up into place the first time it enters the viewport.
 * Respects prefers-reduced-motion via the .reveal CSS rules in globals.css.
 */
export default function Reveal({ children, as: Tag = "div", delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIn(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${DELAY_CLASS[delay]} ${isIn ? "in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
