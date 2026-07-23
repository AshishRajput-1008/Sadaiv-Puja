import "@/components/contact/Contactglass.css";

import ContactHero from "@/components/contact/ContactHero";
import ContactInfoCards from "@/components/contact/Contactinfocards ";
import ContactFormSection from "@/components/contact/Contactformsection";
import ContactCtaStrip from "@/components/contact/Contactctastrip";

export const metadata = {
  title: "संपर्क करें | Sadaiv Puja",
  description:
    "पूजा बुकिंग, पंडित जी से संपर्क या किसी भी प्रश्न के लिए Sadaiv Puja टीम से जुड़ें।",
};

// Drop this file at app/contact/page.tsx (rename to page.tsx if you
// place the whole folder there), keeping ContactHero.tsx,
// ContactInfoCards.tsx, ContactFormSection.tsx, ContactCtaStrip.tsx
// and contact-glass.css alongside it.
export default function ContactPage() {
  return (
    <main className="puja-contact-page">
      <ContactHero />
      <ContactInfoCards />
      <ContactFormSection />
      <ContactCtaStrip />
    </main>
  );
}