"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Noto_Sans_Devanagari } from "next/font/google";
import {
  Check,
  ShieldCheck,
  Video,
  Wallet,
  ScrollText,
  Phone,
  Plus,
  Star,
  ChevronRight,
  Quote,
} from "lucide-react";
import "@/components/PujaDetail/styles/puja-theme.css";

// Single font for the entire page, per spec — hierarchy comes from
// weight/size, not a serif/sans mix.
const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Devanagari numerals — used only where content is a genuine counted
// sequence (benefits, ritual steps, objectives).
const DEV_NUM: string[] = [
  "०", "१", "२", "३", "४", "५", "६", "७", "८", "९", "१०", "११", "१२",
];

// keyed by `type` (the routing key), not the descriptive `category` label text
const CAT_CLASS: Record<string, string> = {
  puja: "cat-puja",
  jaap: "cat-jaap",
  daan: "cat-daan",
};
const CAT_HEX: Record<string, string> = {
  puja: "#c1552b",
  jaap: "#4c9184",
  daan: "#b8607d",
};

const TABS: { key: string; label: string }[] = [
  { key: "about", label: "विवरण" },
  { key: "benefits", label: "लाभ" },
  { key: "process", label: "विधि" },
  { key: "faq", label: "प्रश्न-उत्तर" },
];

/* ---------------------------------------------------------------- */
/* TYPES                                                            */
/* ---------------------------------------------------------------- */

interface PujaFact {
  icon: React.ReactNode;
  label: string;
  value: string;
}

interface PujaAbout {
  lead: string;
  pull: string;
  objectives: string[];
  timesHeading: string;
  times: string[];
  notesHeading: string;
  notes: string[];
  closing: string;
}

interface PujaBenefit {
  title: string;
  desc: string;
}

interface PujaStep {
  title: string;
  desc: string;
}

interface PujaFaq {
  q: string;
  a: string;
}

interface Testimonial {
  text: string;
  name: string;
  place: string;
}

interface RelatedPuja {
  id: string | number;
  type: string;
  title: string;
  image?: string;
  categoryLabel: string;
  price: number;
}

interface Puja {
  type: string;
  title: string;
  titleEn: string;
  image?: string;
  rating: number | string;
  ratingCount: number | string;
  bookingCount: number | string;
  category?: string;
  price: number;
  mrp?: number;
  facts: PujaFact[];
  about: PujaAbout;
  benefits: PujaBenefit[];
  process: PujaStep[];
  faqs: PujaFaq[];
  sideFacts: string[];
  testimonials?: Testimonial[];
}

interface PujaDetailPageProps {
  puja: Puja;
  related?: RelatedPuja[];
}

function formatINR(n: number | string): string {
  return "₹" + Number(n).toLocaleString("en-IN");
}

/* ---------------------------------------------------------------- */

export default function PujaDetailPage({
  puja,
  related = [],
}: PujaDetailPageProps) {
  const [activeTab, setActiveTab] = useState<string>("about");
  const [showMobileBar, setShowMobileBar] = useState<boolean>(false);
  const tabsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = (): void => setShowMobileBar(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const discountPct: number | null =
    puja.mrp && puja.mrp > puja.price
      ? Math.round(((puja.mrp - puja.price) / puja.mrp) * 100)
      : null;

  const handleTab = (key: string): void => {
    setActiveTab(key);
    if (window.innerWidth < 1024 && tabsRef.current) {
      const y =
        tabsRef.current.getBoundingClientRect().top + window.scrollY - 8;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      className={`${notoSansDevanagari.className} bg-[var(--puja-bg)] text-[var(--puja-ink)] min-h-screen ${CAT_CLASS[puja.type] ?? ""}`}
    >
      <HeroBanner puja={puja} />
      <InfoStrip puja={puja} discountPct={discountPct} />
      <TrustBar />

      <div ref={tabsRef} className="sticky top-0 z-40 puja-tabs-wrapper">
        <div className="max-w-[1180px] mx-auto flex gap-3 px-6 overflow-x-auto puja-scrollbar-none">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => handleTab(t.key)}
              aria-current={activeTab === t.key ? "true" : undefined}
              className={`puja-tab puja-focus${
                activeTab === t.key
                  ? "text-[var(--puja-ink)]"
                  : "text-[var(--puja-ink-faint)] hover:text-[var(--puja-ink-soft)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-[1.7fr_1fr] gap-10 lg:gap-14 items-start">
        <div>
          {activeTab === "about" && <AboutPanel data={puja.about} />}
          {activeTab === "benefits" && <BenefitsPanel benefits={puja.benefits} />}
          {activeTab === "process" && <ProcessPanel steps={puja.process} />}
          {activeTab === "faq" && <FaqPanel faqs={puja.faqs} />}
        </div>
        <Sidebar puja={puja} discountPct={discountPct} />
      </div>

      <Testimonials items={puja.testimonials ?? []} />
      {related.length > 0 && <RelatedGrid items={related} />}
      <BottomCTA title={puja.title} />
      <MobileStickyBar puja={puja} visible={showMobileBar} />
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* BREADCRUMB (overlaid on the hero image)                           */
/* ---------------------------------------------------------------- */

interface BreadcrumbProps {
  category?: string;
  title: string;
}

function Breadcrumb({ category, title }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-[12px] sm:text-[12.5px] text-white overflow-x-auto puja-scrollbar-none whitespace-nowrap"
    >
      <Link href="/" className="puja-focus text-[#3406ff] hover:text-[#e40000] transition-colors">
        होम
      </Link>
      <ChevronRight size={12} className="flex-none opacity-60" />
      {category && <span className="max-w-[140px] sm:max-w-none truncate">{category}</span>}
      <ChevronRight size={12} className="flex-none opacity-60" />
      <span className="text-[var(--puja-ink-soft)] font-medium truncate">{title}</span>
    </nav>
  );
}

/* ---------------------------------------------------------------- */
/* HERO — full-bleed banner, title overlaid at the bottom             */
/* ---------------------------------------------------------------- */

interface HeroBannerProps {
  puja: Puja;
}

function HeroBanner({ puja }: HeroBannerProps) {
  return (
    <section className="relative mt-8 h-[55vh] min-h-[420px] sm:h-[70vh] sm:min-h-[620px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {puja.image ? (
          <Image
            src={puja.image}
            alt={puja.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[#1a1a1a]" />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/25" />

        {/* Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

        {/* Left Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-20">
        <div className="mx-auto flex h-full max-w-[1280px] items-end px-8 lg:px-14">
          <div className="hero-content-overlay">
            <h1 className="hero-title">{puja.title}</h1>

            <p className="hero-subtitle">{puja.titleEn}</p>

            <div className="hero-rating">
              <div className="hero-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <span className="hero-rating-value">{puja.rating}</span>

              <span className="hero-rating-count">
                ({puja.ratingCount} रेटिंग · {puja.bookingCount} बुकिंग)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* INFO STRIP — facts + price + primary CTA, one horizontal band     */
/* ---------------------------------------------------------------- */

interface InfoStripProps {
  puja: Puja;
  discountPct: number | null;
}

function InfoStrip({ puja, discountPct }: InfoStripProps) {
  return (
    <div className="border-b border-[var(--puja-line)] bg-[var(--puja-paper)]">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
        <div className="flex-1 flex flex-wrap items-center gap-x-5 gap-y-2 overflow-x-auto puja-scrollbar-none">
          {puja.facts.map((f, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-[var(--puja-ink-soft)] whitespace-nowrap"
            >
              <span aria-hidden>{f.icon}</span>
              <span className="text-[var(--puja-ink)] font-semibold">{f.label}:</span>
              {f.value}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between sm:justify-start gap-4 lg:gap-6 flex-none">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-[24px] sm:text-[27px] font-extrabold text-[var(--puja-gold-soft)]">
              {formatINR(puja.price)}
            </span>
            {puja.mrp && puja.mrp > puja.price ? (
              <span className="text-[13px] text-[var(--puja-ink-faint)] line-through">
                {formatINR(puja.mrp)}
              </span>
            ) : null}
            {discountPct ? (
              <span className="text-[11px] font-bold" style={{ color: "var(--cat-color)" }}>
                {discountPct}% छूट
              </span>
            ) : null}
          </div>
          <button className="puja-focus puja-tap-target inline-flex items-center gap-2 text-[#ffffff] font-bold text-[14px] sm:text-[14.5px] rounded-xl px-5 sm:px-6 py-3.5 duration-200 whitespace-nowrap">
            <Check size={16} />
            अभी बुक करें
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* TRUST BAR — hairline grid, no cards/shadows                       */
/* ---------------------------------------------------------------- */

function TrustBar() {
  const items: { icon: React.ReactNode; t1: string; t2: string }[] = [
    { icon: <ShieldCheck size={19} />, t1: "प्रमाणित पंडित", t2: "10+ वर्षों का अनुभव" },
    { icon: <Video size={19} />, t1: "लाइव वीडियो", t2: "दूर से भी जुड़ें" },
    { icon: <Wallet size={19} />, t1: "सुरक्षित भुगतान", t2: "100% रिफंड नीति" },
    { icon: <ScrollText size={19} />, t1: "पूर्ण विधि-विधान", t2: "शास्त्रोक्त पद्धति" },
  ];
  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-5 sm:py-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--puja-line)] border border-[var(--puja-line)] rounded-2xl overflow-hidden">
        {items.map((it, i) => (
          <div key={i} className="bg-[var(--puja-bg)] flex items-center gap-2.5 px-4 py-3.5 min-w-0">
            <span className="text-[var(--puja-gold)] flex-none">{it.icon}</span>
            <div className="min-w-0">
              <div className="font-semibold text-[12.5px] sm:text-[13px] text-[var(--puja-ink)] leading-snug truncate">
                {it.t1}
              </div>
              <div className="text-[11px] text-[var(--puja-ink-faint)] leading-snug truncate">{it.t2}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* ABOUT PANEL                                                        */
/* ---------------------------------------------------------------- */

interface SectionHeadingProps {
  children: React.ReactNode;
}

function SectionHeading({ children }: SectionHeadingProps) {
  return <h3 className="text-[18px] sm:text-[20px] font-bold text-[var(--puja-ink)] mt-2 mb-4">{children}</h3>;
}

interface AboutPanelProps {
  data: PujaAbout;
}

function AboutPanel({ data }: AboutPanelProps) {
  return (
    <div>
      <p className="text-[15px] sm:text-base leading-[1.9] text-[var(--puja-ink-soft)] mb-8">{data.lead}</p>

      <div className="flex gap-4 items-start mb-9">
        <Quote size={22} className="text-[var(--puja-gold)] flex-none mt-1" aria-hidden />
        <p className="text-[17px] sm:text-[19px] leading-snug text-[var(--puja-ink)] font-medium">{data.pull}</p>
      </div>

      <SectionHeading>उद्देश्य</SectionHeading>
      <ul className="space-y-3 mb-10">
        {data.objectives.map((o, i) => (
          <li
            key={i}
            className="flex gap-3 text-[14.5px] sm:text-[15px] text-[var(--puja-ink-soft)] leading-relaxed"
          >
            <span className="text-[var(--puja-gold)] font-bold flex-none">{DEV_NUM[i + 1] || i + 1}.</span>
            {o}
          </li>
        ))}
      </ul>

      <SectionHeading>{data.timesHeading}</SectionHeading>
      <div className="flex flex-wrap gap-2 mb-10">
        {data.times.map((t, i) => (
          <span
            key={i}
            className="border border-[var(--puja-line-strong)] text-[var(--puja-ink-soft)] rounded-full px-3.5 py-1.5 text-[12.5px] font-medium"
          >
            {t}
          </span>
        ))}
      </div>

      <SectionHeading>{data.notesHeading}</SectionHeading>
      <ul className="space-y-2.5 mb-9">
        {data.notes.map((n, i) => (
          <li
            key={i}
            className="flex gap-2.5 items-start text-[14px] sm:text-[14.5px] text-[var(--puja-ink-soft)] leading-relaxed"
          >
            <Check size={15} className="text-[var(--puja-gold)] mt-1 flex-none" />
            {n}
          </li>
        ))}
      </ul>

      <p className="text-[14.5px] text-[var(--puja-ink-faint)] italic leading-relaxed border-t border-[var(--puja-line)] pt-6">
        {data.closing}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* BENEFITS PANEL — ledger table, ghost numerals                     */
/* ---------------------------------------------------------------- */

interface BenefitsPanelProps {
  benefits: PujaBenefit[];
}

function BenefitsPanel({ benefits }: BenefitsPanelProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--puja-line)] sm:rounded-2xl overflow-hidden">
      {benefits.map((b, i) => (
        <div
          key={i}
          className="flex gap-4 sm:gap-5 items-start px-4 sm:px-5 py-5 border-b border-r border-[var(--puja-line)]"
        >
          <span className="puja-ghost-num flex-none w-[46px] sm:w-[52px] text-right">
            {DEV_NUM[i + 1] || i + 1}
          </span>
          <div className="min-w-0 pt-1">
            <div className="font-bold text-[14.5px] sm:text-[15px] text-[var(--puja-ink)] mb-1.5">{b.title}</div>
            <div className="text-[13px] sm:text-[13.5px] text-[var(--puja-ink-soft)] leading-relaxed">
              {b.desc}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* PROCESS PANEL — margin numerals + underline rule                  */
/* ---------------------------------------------------------------- */

interface ProcessPanelProps {
  steps: PujaStep[];
}

function ProcessPanel({ steps }: ProcessPanelProps) {
  return (
    <div>
      {steps.map((s, i) => (
        <div key={i} className="flex gap-5 sm:gap-6 items-start py-6 border-b border-[var(--puja-line)] last:border-0">
          <span className="puja-ghost-num flex-none w-[52px] sm:w-[60px] text-right">
            {DEV_NUM[i + 1] || i + 1}
          </span>
          <div className="min-w-0 pt-1">
            <div className="font-bold text-[15px] sm:text-[15.5px] text-[var(--puja-ink)] mb-2">{s.title}</div>
            <div className="puja-rule-sm mb-2.5" aria-hidden />
            <div className="text-[13.5px] sm:text-[14px] text-[var(--puja-ink-soft)] max-w-[56ch] leading-relaxed">
              {s.desc}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* FAQ PANEL                                                          */
/* ---------------------------------------------------------------- */

interface FaqPanelProps {
  faqs: PujaFaq[];
}

function FaqPanel({ faqs }: FaqPanelProps) {
  const [open, setOpen] = useState<number>(0);

  return (
    <div className="space-y-5">
      {faqs.map((f, i) => {
        const isOpen = open === i;

        return (
          <div
            key={i}
            className={`puja-faq-item ${isOpen ? "active" : ""}`}
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="puja-faq-button puja-focus"
            >
              <span className="puja-faq-question">{f.q}</span>

              <span className="puja-faq-icon">
                <Plus size={20} strokeWidth={2.5} />
              </span>
            </button>

            <div
              className={`puja-faq-answer ${isOpen ? "is-open" : ""}`}
            >
              <div className="puja-faq-content">{f.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* SIDEBAR                                                            */
/* ---------------------------------------------------------------- */

interface SidebarProps {
  puja: Puja;
  discountPct: number | null;
}

function Sidebar({ puja, discountPct }: SidebarProps) {
  return (
    <aside className="lg:sticky lg:top-[66px] space-y-4">
      <div className="relative bg-[var(--puja-paper)] border border-[var(--puja-line-strong)] rounded-2xl p-5 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--puja-gold)]" aria-hidden />
        <div className="flex items-baseline gap-2.5 flex-wrap mb-1">
          <span className="text-[24px] sm:text-[26px] font-extrabold text-[var(--puja-gold-soft)]">
            {formatINR(puja.price)}
          </span>
          {puja.mrp && puja.mrp > puja.price ? (
            <span className="text-sm text-[var(--puja-ink-faint)] line-through">{formatINR(puja.mrp)}</span>
          ) : null}
        </div>
        {discountPct ? (
          <div className="text-[12px] font-bold mb-4" style={{ color: "var(--cat-color)" }}>
            {discountPct}% की छूट
          </div>
        ) : (
          <div className="mb-4" />
        )}
        <button className="puja-focus puja-tap-target w-full justify-center inline-flex items-center gap-2 bg-[var(--puja-gold)] hover:bg-[var(--puja-gold-soft)] text-[#ffffff] font-bold rounded-xl px-5 py-3.5 mb-2.5 transition-colors duration-200">
          <Check size={16} />
          बुक करें
        </button>
        <button className="puja-focus puja-tap-target w-full justify-center inline-flex items-center gap-2 border border-[var(--puja-line-strong)] hover:border-[var(--puja-gold)] hover:text-[var(--puja-gold)] text-[#ffffff] font-semibold rounded-xl px-5 py-3.5 transition-colors duration-200">
          <Phone size={16} />
          पंडित से बात करें
        </button>
      </div>

      <div className="bg-[var(--puja-paper)] border border-[var(--puja-line)] rounded-2xl p-5">
        <h4 className="puja-label text-[var(--puja-ink-faint)] mb-3.5">इसमें क्या शामिल है</h4>
        <ul>
          {puja.sideFacts.map((s, i) => (
            <li
              key={i}
              className="flex gap-2.5 text-[13px] sm:text-[13.5px] text-[var(--puja-ink-soft)] py-2 border-t border-[var(--puja-line)] first:border-t-0"
            >
              <Check size={14} className="text-[var(--puja-gold)] flex-none mt-0.5" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="rounded-2xl p-5 border border-[var(--puja-line)]"
        style={{ borderLeft: "3px solid var(--puja-gold)" }}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <ShieldCheck size={16} className="text-[var(--puja-gold)]" />
          <span className="font-semibold text-[13px] text-[var(--puja-ink)]">100% संतुष्टि की गारंटी</span>
        </div>
        <p className="text-[12px] text-[var(--puja-ink-faint)] leading-relaxed">
          48 घंटे पूर्व रद्द करने पर पूर्ण रिफंड की सुविधा उपलब्ध है।
        </p>
      </div>
    </aside>
  );
}

/* ---------------------------------------------------------------- */
/* TESTIMONIALS — horizontal scroll-snap carousel                    */
/* ---------------------------------------------------------------- */

interface TestimonialsProps {
  items: Testimonial[];
}

function Testimonials({ items }: TestimonialsProps) {
  if (!items?.length) return null;
  return (
    <div className="border-y border-[var(--puja-line)] bg-[var(--puja-paper)] py-12 sm:py-14">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 mb-7">
        <div className="puja-label text-[var(--puja-gold)] mb-2">श्रद्धा व अनुभव</div>
        <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[var(--puja-ink)]">श्रद्धालुओं के अनुभव</h2>
      </div>
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 flex gap-4 overflow-x-auto puja-scrollbar-none snap-x snap-mandatory pb-2">
        {items.map((t, i) => (
          <div
            key={i}
            className="snap-start flex-none w-[82%] sm:w-[46%] lg:w-[32%] bg-[var(--puja-bg)] border border-[var(--puja-line)] rounded-2xl p-5"
          >
            <Quote size={18} className="text-[var(--puja-gold)] mb-3" aria-hidden />
            <p className="text-[13.5px] sm:text-sm text-[var(--puja-ink-soft)] leading-relaxed mb-4">{t.text}</p>
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-full flex-none flex items-center justify-center text-[12px] font-bold border"
                style={{
                  background: "var(--cat-tint)",
                  borderColor: "var(--cat-color)",
                  color: "var(--cat-color)",
                }}
              >
                {t.name?.[0]}
              </div>
              <div className="min-w-0">
                <b className="text-[12.5px] block text-[var(--puja-ink)] truncate">{t.name}</b>
                <span className="text-[11px] text-[var(--puja-ink-faint)] truncate block">{t.place}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* RELATED GRID                                                       */
/* ---------------------------------------------------------------- */

interface RelatedGridProps {
  items: RelatedPuja[];
}

function RelatedGrid({ items }: RelatedGridProps) {
  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 my-14 sm:my-16">
      <div className="mb-6">
        <div className="puja-label text-[var(--puja-gold)] mb-2">और अनुष्ठान</div>
        <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[var(--puja-ink)]">यह भी देखें</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {items.map((p) => (
          <Link
            key={`${p.type}-${p.id}`}
            href={`/puja-detail?type=${p.type}&id=${p.id}`}
            className="puja-focus group block border border-[var(--puja-line)] hover:border-[var(--puja-gold)] rounded-2xl overflow-hidden transition-colors duration-200"
          >
            <div className="aspect-[16/10] relative overflow-hidden bg-[var(--puja-paper-2)]">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : null}
            </div>
            <div className="p-4">
              <div
                className="text-[10.5px] font-bold uppercase tracking-wide mb-1.5"
                style={{ color: CAT_HEX[p.type] ?? "#c1552b" }}
              >
                {p.categoryLabel}
              </div>
              <div className="font-bold text-[15px] sm:text-[16px] text-[var(--puja-ink)] mb-2 leading-snug line-clamp-2">
                {p.title}
              </div>
              <div className="font-extrabold text-[14px] text-[var(--puja-gold-soft)]">
                {formatINR(p.price)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* BOTTOM CTA                                                         */
/* ---------------------------------------------------------------- */

interface BottomCTAProps {
  title: string;
}

function BottomCTA({ title }: BottomCTAProps) {
  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 mb-14 sm:mb-16">
      <div className="relative overflow-hidden border border-[var(--puja-line-strong)] rounded-[28px] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-[var(--puja-paper)]">
        <div className="puja-glow" aria-hidden />
        <div className="relative">
          <h3 className="text-[20px] sm:text-2xl font-extrabold text-[var(--puja-ink)] mb-1.5">
            आज ही अपनी {title} बुक करें
          </h3>
          <p className="text-[13.5px] sm:text-sm text-[var(--puja-ink-faint)]">
            अनुभवी पंडितों द्वारा शास्त्रोक्त विधि-विधान से सम्पन्न
          </p>
        </div>
        <button className="puja-focus puja-tap-target relative bg-[var(--puja-gold)] hover:bg-[var(--puja-gold-soft)] text-[#1c1712] font-bold rounded-xl px-6 py-3.5 whitespace-nowrap transition-colors duration-200 w-full md:w-auto flex items-center justify-center gap-1.5">
          बुक करें
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* MOBILE STICKY BAR                                                  */
/* ---------------------------------------------------------------- */

interface MobileStickyBarProps {
  puja: Puja;
  visible: boolean;
}

function MobileStickyBar({ puja, visible }: MobileStickyBarProps) {
  return (
    <div
      className={`lg:hidden fixed left-0 right-0 bottom-0 z-[70] bg-[var(--puja-paper)]/97 backdrop-blur-sm border-t border-[var(--puja-gold)]/30 px-4 py-3 flex items-center justify-between gap-3 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="min-w-0">
        {puja.mrp && puja.mrp > puja.price ? (
          <span className="text-[11px] line-through text-[var(--puja-ink-faint)] mr-1.5">
            {formatINR(puja.mrp)}
          </span>
        ) : null}
        <span className="text-[17px] font-extrabold text-[var(--puja-gold-soft)]">{formatINR(puja.price)}</span>
      </div>
      <button className="puja-focus puja-tap-target flex-none bg-[var(--puja-gold)] text-[#1c1712] font-bold rounded-xl px-6 py-3 text-[14px] inline-flex items-center gap-1.5">
        <Check size={15} />
        बुक करें
      </button>
    </div>
  );
}