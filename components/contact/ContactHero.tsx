"use client";

import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero__divider" aria-hidden="true" />

      <div className="container">
        <div className="contact-hero__inner">
          <nav className="contact-hero__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">होम</Link>
            <span className="contact-hero__sep">/</span>
            <span className="contact-hero__current">संपर्क करें</span>
          </nav>

          <p className="contact-hero__eyebrow">हम सुनने के लिए यहाँ हैं</p>

          <h1 className="contact-hero__title">
            संपर्क करें
            <span className="contact-hero__title-en">Get in Touch</span>
          </h1>

          <p className="contact-hero__subtitle">
            पूजा बुकिंग, पंडित जी से बातचीत, दान संबंधी जानकारी या किसी भी प्रश्न
            के लिए हमसे जुड़ें — हमारी टीम हर कदम पर आपकी सहायता के लिए तैयार है।
          </p>
        </div>
      </div>
    </section>
  );
}