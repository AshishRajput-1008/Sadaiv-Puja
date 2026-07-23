"use client";

import { useState } from "react";
import { PlusIcon } from "@/lib/icons";

export interface AccordionItem {
  question: string;
  answer: string;
}

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={item.question} className="overflow-hidden rounded-2xl border border-border bg-card shadow-lux">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-medium text-ink">{item.question}</span>
              <PlusIcon className={`acc-icon h-5 w-5 shrink-0 text-secondary ${open ? "open" : ""}`} />
            </button>
            <div id={panelId} className={`acc-panel ${open ? "open" : ""}`}>
              <div>
                <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
