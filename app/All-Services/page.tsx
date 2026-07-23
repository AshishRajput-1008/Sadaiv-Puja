"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Noto_Sans_Devanagari } from "next/font/google";
import AstrologyNav from "@/components/AstrologyNav";

// ---------------------------------------------------------------------------
// Category images (utils/pujaImg). Adjust the import path below if your
// tsconfig "paths" alias for "@/*" doesn't point at the project root — e.g.
// use a relative path like "../../utils/pujaImg/rashi.png" instead.
// ---------------------------------------------------------------------------
import rashiImg from "@/utils/pujaImg/rashi.png";
import aankShastraImg from "@/utils/pujaImg/AankShastra.png";
import planetImg from "@/utils/pujaImg/planet.png";
import festivalImg from "@/utils/pujaImg/festival.png";
import havanpoojaImg from "@/utils/pujaImg/havanpooja.png";
import jaapImg from "@/utils/pujaImg/jaap.png";
import faqImg from "@/utils/pujaImg/faq.png";
import donation2Img from "@/utils/pujaImg/donation2.png";

// The generic puja/havan + mala/jaap + daan/seva slider component.
import PujaHavanSection from "@/components/PujasSection";

// The three data lists it can render.
import { pujaHavanList } from "@/data/pujas";
import { malaJaapList } from "@/data/malaJaap";
import { daanSevaList } from "@/data/Daanseva";

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const PAGE_TITLE = "पूजा सर्विसेज | सेवाएं";

// Big image-background card used for the पवित्र अनुष्ठान / ज्योतिष एवं
// पंचांग grids. Label pill = top-left, title/description/CTA = bottom.
function ImageCard({
  image,
  hindiLabel,
  title,
  description,
  href,
  cta,
}: {
  image: any;
  hindiLabel: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="group relative h-80 overflow-hidden rounded-2xl shadow-lg shadow-black/30 ring-1 ring-white/10">
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />

      <span className="absolute left-4 top-4 z-10 rounded-full bg-black/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-300 backdrop-blur-sm">
        {hindiLabel}
      </span>

      <div className="absolute inset-x-0 bottom-0 z-10 p-3">
        <h3 className="mb-1 text-xl font-bold text-white">{title}</h3>
        <p className="mb-3 text-sm leading-snug text-white/85">{description}</p>
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-amber-300 transition-colors hover:text-amber-200"
        >
          {cta} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

// Smaller image-background card for the quick-service links. Renders as a
// <button> (toggles state) when `onClick` is passed — used for "पूजा एवं
// हवन", "माला एवं जाप" and "दान एवं सेवा" — and as a normal <Link> otherwise.
//
// Gradient deepened (from-black/95 instead of /90) so title/description pop
// harder against busy artwork — matches Row 2's (AstrologyNav) contrast.
function ServiceCard({
  image,
  icon,
  title,
  description,
  href,
  onClick,
  active,
}: {
  image: any;
  icon: string;
  title: string;
  description: string;
  href: string;
  onClick?: () => void;
  active?: boolean;
}) {
  const cardClass = `group relative block h-60 w-full overflow-hidden rounded-2xl text-left shadow-lg shadow-black/30 ring-1 transition-all ${
    active ? "ring-2 ring-[#c3163f]" : "ring-white/10"
  }`;

  const inner = (
    <>
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-[16px]">
        <h4 className="mb-1 text-lg font-bold text-white">{title}</h4>
        <p className="text-sm leading-snug text-white/80">{description}</p>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cardClass}>
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} className={cardClass}>
      {inner}
    </Link>
  );
}

export default function ServicesPage() {
  const [showPujaHavan, setShowPujaHavan] = useState(false);
  const [showMalaJaap, setShowMalaJaap] = useState(false);
  const [showDaanSeva, setShowDaanSeva] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLE;
  }, []);

  return (
    <div className={notoSansDevanagari.className}>
      <div>
        <main className="bg-white">
          {/* ============ प्रमुख सेवाएं ============ */}
          <section className="py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-14 text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#8a122e]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8a122e]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8a122e]" />
                  हमारी सेवाएं
                </span>

 <h2 className="mt-6 text-4xl font-extrabold leading-[1.6] text-[#2b2118] sm:text-5xl mt-2">
  <span className="inline-block bg-gradient-to-r from-[#c3163f] to-[#8a122e] bg-clip-text pt-2 leading-[1.6] text-transparent">
    प्रमुख
  </span>{" "}
  सेवाएं
</h2>


               {/* <h2 className="mt-4 pt-2 text-4xl font-extrabold leading-[1.4] text-[#2b2118] sm:text-5xl overflow-visible">
  प्रमुख{" "}
  <span className="bg-gradient-to-r from-[#c3163f] to-[#8a122e] bg-clip-text text-transparent">
    सेवाएं
  </span>
</h2> */}
                <p className="mx-auto mt-3 max-w-xl text-sm text-[#6b5d4f] sm:text-base">
                  पूजा, जाप, पंडित परामर्श और ज्योतिष — श्रद्धा से जुड़ी हर सेवा
                  अब एक ही स्थान पर।
                </p>
                <div className="mx-auto mt-6 flex items-center justify-center gap-2">
                  <span className="h-[3px] w-8 rounded-full bg-[#8a122e]/25" />
                  <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#c3163f] to-[#8a122e]" />
                  <span className="h-[3px] w-8 rounded-full bg-[#8a122e]/25" />
                </div>
              </div>

              {/* Row 1 — cards 1-4
                  Grid aligned to Row 2 (AstrologyNav tab bar): grid-cols-2
                  keeps it 2-up even on mobile (was grid-cols-1), and py-6
                  gives the row the same vertical breathing room as Row 2. */}
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-4 py-6 md:mx-[24px] md:px-[8px]">
                {/* पूजा एवं हवन — toggles the puja/havan slider open right below this row */}
                <ServiceCard
                  image={havanpoojaImg}
                  icon="ti-dropbox"
                  title="पूजा एवं हवन"
                  description="अनुष्ठान अनुभवी पंडितों"
                  href="/pujas"
                  onClick={() => {
                    setShowPujaHavan((prev) => !prev);
                    setShowMalaJaap(false);
                    setShowDaanSeva(false);
                  }}
                  active={showPujaHavan}
                />

                {/* माला एवं जाप — toggles the mala/jaap slider open right below this row */}
                <ServiceCard
                  image={jaapImg}
                  icon="ti-target"
                  title="माला एवं जाप"
                  description="मंत्र जाप एवं आध्यात्मिक साधना"
                  href="/mala-jaap"
                  onClick={() => {
                    setShowMalaJaap((prev) => !prev);
                    setShowPujaHavan(false);
                    setShowDaanSeva(false);
                  }}
                  active={showMalaJaap}
                />

                <ServiceCard
                  image={faqImg}
                  icon="ti-comment-alt"
                  title="पंडित जी से पूछें"
                  description="अनुभवी पंडितों से धार्मिक मार्गदर्शन"
                  href="/pandit-services"
                />

                {/* दान एवं सेवा — toggles the daan/seva panel open right below this row */}
                <ServiceCard
                  image={donation2Img}
                  icon="ti-gift"
                  title="दान एवं सेवा"
                  description="सेवा, दान एवं पुण्य कार्यों में सहभागिता"
                  href="/donate-seva"
                  onClick={() => {
                    setShowDaanSeva((prev) => !prev);
                    setShowPujaHavan(false);
                    setShowMalaJaap(false);
                  }}
                  active={showDaanSeva}
                />
              </div>
              {/* ▲ Row 1's grid div closes right above — every panel below is a
                  SIBLING of that grid, not a child inside it. This is the fix:
                  the daan/seva panel was previously nested inside the grid,
                  which squeezed it into a single grid cell on desktop. ▲ */}

              {/* Puja & Havan slider */}
              {showPujaHavan && (
                <div className="my-10 w-full">
                  <PujaHavanSection list={pujaHavanList} />
                </div>
              )}

              {/* Mala & Jaap slider */}
              {showMalaJaap && (
                <div className="my-10 w-full">
                  <PujaHavanSection
                    list={malaJaapList}
                    eyebrow="आपकी साधना हेतु"
                    heading="हमारे माला एवं जाप पैकेज"
                    subheading="अनुभवी पंडितों द्वारा निर्देशित मंत्र जाप — आपकी साधना, संकल्प सिद्धि एवं आध्यात्मिक उन्नति हेतु"
                  />
                </div>
              )}

              {/* Daan & Seva panel */}
              {showDaanSeva && (
                <div className="my-10 w-full">
                  <PujaHavanSection
                    list={daanSevaList}
                    eyebrow="सेवा और परोपकार हेतु"
                    heading="हमारी दान एवं सेवा सूची"
                    subheading="दान और सेवा द्वारा जरूरतमंदों, मंदिरों और समाज के कल्याण में योगदान करें"
                    ctaLabel="दान करें"
                    showPrice={false}
                  />
                </div>
              )}

              {/* Row 2 — cards 5-8 */}
              <AstrologyNav />
            </div>
          </section>

          {/* ============ CTA ============ */}
          <section className="bg-[#1f3a28] py-16 text-center">
            <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
              <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
                कहां से शुरू करें, समझ नहीं आ रहा?
              </h3>
              <p className="mb-8 text-white/80">
                सही पूजा के लिए सत्यापित पंडित जी से बात करें।
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/All-Services"
                  className="rounded-full bg-[#a3193a] px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-[#7a1129]"
                >
                  पंडित जी से पूछें
                </Link>
                <Link
                  href="/All-Services"
                  className="rounded-full border border-white/50 px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  सभी पूजाएं देखें
                </Link>
              </div>
            </div>
          </section>

          {/* ============ अन्य सेवाएं ============ */}
          <section className="pb-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a3193a]">
                  सेवाएं
                </span>
                <h2 className="mt-2 text-3xl font-bold text-[#2b2118] sm:text-4xl">
                  अन्य सेवाएं
                </h2>
                <span className="mt-4 block h-[3px] w-16 rounded bg-[#a3193a]" />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    img: "/ImageFolder/PujaLatest/Assets/images/manthras-s.jpg",
                    title: "मंत्र एवं स्तोत्र",
                    href: "/All-Services",
                  },
                  {
                    img: "/ImageFolder/PujaLatest/Assets/images/calendar.jpg",
                    title: "धार्मिक कैलेंडर",
                    href: "/All-Services",
                  },
                  {
                    img: "/ImageFolder/PujaLatest/Assets/images/horoscope-s.jpg",
                    title: "वैदिक आशीर्वाद",
                    href: "/All-Services",
                  },
                ].map((card) => (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group overflow-hidden rounded-2xl shadow-md shadow-black/5 transition-shadow hover:shadow-xl"
                  >
                    <div className="relative h-56 w-full overflow-hidden">
                      <img
                        src={card.img}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="bg-[#fbf6ec] py-4 text-center">
                      <h5 className="text-lg font-bold text-[#2b2118] group-hover:text-[#a3193a]">
                        {card.title}
                      </h5>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>

        <a
          href="https://api.whatsapp.com/send/?phone=9121711234&text&type=phone_number&app_absent=0"
          className="float pull-left"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa fa-whatsapp my-float" />
        </a>
      </div>
    </div>
  );
}