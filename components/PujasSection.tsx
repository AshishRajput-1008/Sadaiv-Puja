"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { pujaHavanList, PujaItem } from "@/data/pujas";

import { Noto_Serif_Devanagari } from "next/font/google";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["600", "700"],
});

// NOTE: add `type?: "puja" | "jaap" | "daan"` to the PujaItem interface in
// "@/data/pujas" (and, ideally, a `type: "puja"` field on every item in
// pujaHavanList — same for your mala jaap / daan seva lists). If an item
// doesn't have its own `type` yet, `defaultType` below is used instead, so
// nothing breaks while you migrate the data.

type PujaHavanSectionProps = {
  list?: PujaItem[]; // defaults to pujaHavanList so existing calls (no props) still work
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string; // button text after the price, e.g. "पूजा बुक करें" or "दान करें"
  showPrice?: boolean; // set false for daan/seva cards that don't show a fixed price
  defaultType?: "puja" | "jaap" | "daan"; // used when an item has no `type` field of its own
};

export default function PujaHavanSection({
  list = pujaHavanList,
  eyebrow = "आपकी आध्यात्मिक यात्रा हेतु",
  heading = "हमारे पूजा एवं हवन पैकेज",
  subheading = "अनुभवी पंडितों द्वारा संपन्न प्रामाणिक वैदिक अनुष्ठान — आपके परिवार की समृद्धि, शांति एवं कल्याण हेतु",
  ctaLabel = "पूजा बुक करें",
  showPrice = true,
  defaultType = "puja",
}: PujaHavanSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStartIndex(0);
  }, [itemsPerView, list]);

  const maxIndex = Math.max(0, list.length - itemsPerView);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
  };

  const visibleItems = list.slice(startIndex, startIndex + itemsPerView);
  if (visibleItems.length < itemsPerView) {
    visibleItems.push(...list.slice(0, itemsPerView - visibleItems.length));
  }

  // Builds /puja-detail?type=...&id=... — uses the item's own `type` if it
  // has one, otherwise falls back to defaultType.
  const detailHref = (puja: PujaItem & { type?: "puja" | "jaap" | "daan" }) =>
    `/puja-detail?type=${puja.type ?? defaultType}&id=${puja.id}`;

  return (
    <section
      id=""
      style={{ paddingTop: "2px", paddingBottom: "40px" }}
      className="puja-havan-section md:py-16"
    >
      <div className="max-w-7xl mx-auto px-[45px]">
        {/* Heading + left image + right arrows */}
        <div className="relative mb-12 md:mb-16">
          <div className="text-center">
            {/* Diya emblem */}
            <div className="flex flex-col items-center gap-1.5 mb-3">
              <svg viewBox="0 0 44 44" className="w-9 h-9 md:w-11 md:h-11">
                <defs>
                  <radialGradient id="diyaGlow" cx="50%" cy="38%" r="60%">
                    <stop offset="0%" stopColor="#f2c76b" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#f2c76b" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="diyaFlame" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e7b23a" />
                    <stop offset="100%" stopColor="#a3141f" />
                  </linearGradient>
                </defs>

                <circle cx="22" cy="20" r="20" fill="url(#diyaGlow)" />

                <g className="diya-flame" style={{ transformOrigin: "22px 24px" }}>
                  <path
                    d="M22 6C17 13 16 20 19 24C19.8 25.2 21 26 22 26C23 26 24.2 25.2 25 24C28 20 27 13 22 6Z"
                    fill="url(#diyaFlame)"
                  />
                </g>

                <path
                  d="M8 32C8 32 14 36 22 36C30 36 36 32 36 32"
                  stroke="#b8892f"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse
                  cx="22"
                  cy="31"
                  rx="13"
                  ry="3.2"
                  stroke="#b8892f"
                  strokeWidth="1.6"
                  fill="none"
                />
              </svg>

              <span
                className={`${notoSerifDevanagari.className} text-[10px] md:text-[11px] font-semibold text-[#8a5a1a] tracking-[0.02em]`}
              >
                शुभ आरंभ
              </span>
            </div>

            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3 md:gap-4">
              <span className="h-px w-6 md:w-10 bg-gradient-to-r from-transparent to-[#b8892f]" />
              <span className="text-[11px] md:text-xs font-semibold tracking-[0.02em] text-[#8a5a1a]">
                {eyebrow}
              </span>
              <span className="h-px w-6 md:w-10 bg-gradient-to-l from-transparent to-[#b8892f]" />
            </div>

            <h2
              className={`${notoSerifDevanagari.className} mt-4 text-[26px] leading-[1.3] sm:text-4xl md:text-5xl md:leading-[1.2] font-bold text-[#3d0f0d]`}
            >
              {heading}
            </h2>

            <p className="mt-4 text-[15px] md:text-base text-[#6b5d58] max-w-xl mx-auto leading-relaxed">
              {subheading}
            </p>

            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="h-px w-10 md:w-14 bg-gradient-to-r from-transparent to-[#c99b3f]" />
              <span className="w-2 h-2 rotate-45 bg-gradient-to-br from-[#a3141f] to-[#6e0f18]" />
              <span className="h-px w-10 md:w-14 bg-gradient-to-l from-transparent to-[#c99b3f]" />
            </div>
          </div>

          {/* Left: Om image */}
          <div className="hidden lg:flex items-center absolute top-0 left-0 bottom-0 md:mt-[20px]">
            <img
              src="https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images/om2.png"
              alt="Om"
              className="w-24 h-24 md:w-24 md:h-24 object-contain"
            />
          </div>

          {/* Right: diamond nav arrows */}
          <div className="flex items-center justify-center gap-4 mt-5 md:mt-0 md:justify-end md:gap-6 md:absolute md:top-0 md:right-0 md:bottom-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="पिछला"
              style={{ backgroundColor: "#000000" }}
              className="w-8 h-8 md:w-11 md:h-11 rotate-45 rounded-[6px] md:rounded-[8px]
                         !bg-black hover:!bg-black active:!bg-black focus:!bg-black
                         outline-none focus:outline-none appearance-none
                         shadow-md hover:shadow-lg hover:scale-105
                         flex items-center justify-center
                         transition-shadow duration-200"
            >
              <svg
                className="-rotate-45 w-3.5 h-3.5 md:w-4 md:h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="अगला"
              style={{ backgroundColor: "#a3141f" }}
              className="w-8 h-8 md:w-11 md:h-11 rotate-45 rounded-[6px] md:rounded-[8px]
                         !bg-[#a3141f] hover:!bg-[#a3141f] active:!bg-[#a3141f] focus:!bg-[#a3141f]
                         outline-none focus:outline-none appearance-none
                         shadow-md hover:shadow-lg hover:scale-105
                         flex items-center justify-center
                         transition-shadow duration-200"
            >
              <svg
                className="-rotate-45 w-3.5 h-3.5 md:w-4 md:h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="relative">
          <div className="flex items-stretch gap-4 md:gap-6">
            <div
              className={`flex-1 grid gap-5 md:gap-6 ${
                itemsPerView === 1
                  ? "grid-cols-1"
                  : itemsPerView === 2
                  ? "grid-cols-2"
                  : "grid-cols-3"
              }`}
            >
              {visibleItems.map((puja, idx) => (
                <div
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl
                             border border-amber-100 transition-all duration-300 flex flex-col"
                  key={`${puja.id}-${idx}`}
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={puja.image as string}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      alt={puja.title}
                    />
                  </div>

                  <div className="p-4 md:p-5 flex flex-col flex-1">
                    <span className="text-[11px] md:text-xs font-medium text-red-700 uppercase tracking-wide block mb-2 line-clamp-1">
                      {puja.category}
                    </span>

                    <div className="mb-3">
                      <h5 className="text-base md:text-lg font-bold text-gray-900 leading-snug">
                        <Link
                          href={detailHref(puja)}
                          className="hover:text-red-700 transition-colors"
                        >
                          {puja.titleEn}
                        </Link>
                      </h5>
                      <h6 className="mt-1 text-sm text-gray-600 font-medium">{puja.title}</h6>
                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
                      {puja.excerpt}
                    </p>

                    <div className="flex-1"></div>

                    <Link
                      href={detailHref(puja)}
                      className="inline-flex items-center justify-center gap-2 w-full
                                 bg-[#0f4d2f] hover:bg-[#0c3d25] text-white font-semibold
                                 text-sm md:text-base py-3 rounded-lg transition-colors duration-200"
                    >
                      {showPrice && (
                        <>₹{puja.price.toLocaleString("en-IN")} &nbsp;</>
                      )}
                      {ctaLabel}
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots for mobile */}
        {itemsPerView === 1 && (
          <div className="flex justify-center gap-2 mt-6 sm:hidden">
            {list.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setStartIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === startIndex ? "w-6 bg-[#7a1f1a]" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>

    </section>
  );
}