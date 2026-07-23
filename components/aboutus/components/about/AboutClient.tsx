import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Inter } from "next/font/google";
import "@/app/globals2.css"

import MalaGradientDefs from "@/components/aboutus/components/ui/MalaGradientDefs";
import Header from "@/components/aboutus/components/about/Header";
import Hero from "@/components/aboutus/components/about/Hero";
import OurStory from "@/components/aboutus/components/ui/MalaGradientDefs";
import MissionVisionValues from "@/components/aboutus/components/about/MissionVisionValues";
import Statistics from "@/components/aboutus/components/about/Statistics";
import WhyChooseUs from "@/components/aboutus/components/about/WhyChooseUs";
import HowWeWork from "@/components/aboutus/components/about/HowWeWork";
import Services from "@/components/aboutus/components/about/Services";
import Pandits from "@/components/aboutus/components/about/Pandits";
import Testimonials from "@/components/aboutus/components/about/Testimonials";
import FAQ from "@/components/aboutus/components/about/FAQ";
import CTA from "@/components/aboutus/components/about/CTA";
import Footer from "@/components/aboutus/components/about/Footer";

const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-deva",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "हमारे बारे में — सदैव पूजा",
  description: "सदैव पूजा — सनातन संस्कृति को डिजिटल युग से जोड़ने का एक पवित्र प्रयास।",
};

export default function AboutPage() {
  return (
    <div className={`${deva.variable} ${inter.variable} bg-bg font-deva text-ink antialiased`}>
      <MalaGradientDefs />
      {/* <Header /> */}
      <main>
        <Hero />
        <OurStory />
        <MissionVisionValues />
        {/* <Statistics /> */}
        <WhyChooseUs />
        <HowWeWork />
        <Services />
        <Pandits />
        <Testimonials />
        {/* <FAQ /> */}
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
