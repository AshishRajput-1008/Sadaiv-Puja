import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "@/app/globals2.css";

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "हमारे बारे में — सदैव पूजा",
  description:
    "सदैव पूजा — सनातन संस्कृति को डिजिटल युग से जोड़ने का एक पवित्र प्रयास।",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={notoSansDevanagari.className}>
      {children}
    </div>
  );
}