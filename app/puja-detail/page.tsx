"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { getPuja, getRelated } from "@/components/PujaDetail/data/pujaDetailData";
import PujaDetailPage from "@/components/PujaDetail/components/PujaDetail/PujaDetailPage";


// Fully client-side. Reads ?type=...&id=... with useSearchParams() instead of
// the server-only `searchParams` prop, and skips generateMetadata /
// notFound() (both server-only APIs) in favour of a plain in-component state.
//
// useSearchParams() needs a <Suspense> boundary around whatever calls it —
// that's the only reason PujaDetailRoute is split from Page below.




function PujaDetailRoute() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const id = searchParams.get("id");
  const puja = getPuja(type, id);

  useEffect(() => {
    if (puja) document.title = `${puja.title} | ${puja.categoryLabel}`;
  }, [puja]);

  if (!puja) return <NotFound />;

  const related = getRelated(puja.type, puja.id, 3);
return (
  <PujaDetailPage
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    puja={puja as any}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    related={related as any}
  />
);
}

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-[var(--puja-cream)]">
      <h1 className="font-display text-2xl mb-2">यह पूजा नहीं मिली</h1>
      <p className="text-[var(--puja-ink-soft)] text-sm">
        कृपया सही लिंक से पुनः प्रयास करें, या होम पेज पर वापस जाएं।
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--puja-cream)]" />}>
      <PujaDetailRoute />
    </Suspense>
  );
}