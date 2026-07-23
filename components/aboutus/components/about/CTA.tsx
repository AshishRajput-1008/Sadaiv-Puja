import Reveal from "@/components/aboutus/components/ui/Reveal";

export default function CTA() {
  return (
    <section
      id="cta"
      className="noise-maroon relative overflow-hidden py-28 lg:py-36"
      style={{ background: "linear-gradient(150deg,#4A0A16 0%,#7A1024 55%,#4A0A16 100%)" }}
    >
      <svg className="absolute bottom-0 left-0 w-full opacity-25" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 180 L0 100 C120 40 220 140 340 90 C460 40 540 150 660 100 C780 50 860 150 980 95 C1100 40 1200 140 1320 90 C1380 65 1410 80 1440 100 L1440 180 Z"
          fill="#3A0A12"
        />
      </svg>
      <span className="diya-glow absolute bottom-16 left-[22%] h-2 w-2 rounded-full bg-accent" style={{ animationDelay: ".3s" }} aria-hidden />
      <span className="diya-glow absolute bottom-24 left-[48%] h-2.5 w-2.5 rounded-full bg-accent" style={{ animationDelay: "1s" }} aria-hidden />
      <span className="diya-glow absolute bottom-14 left-[72%] h-2 w-2 rounded-full bg-accent" style={{ animationDelay: "1.6s" }} aria-hidden />

      <Reveal className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-deva text-3xl font-bold leading-snug text-white lg:text-4xl">
          अपनी आध्यात्मिक यात्रा आज ही प्रारम्भ करें
        </h2>
        <p className="mt-6 leading-loose text-white/75">
          विश्वसनीय पंडितों के साथ ऑनलाइन या ऑफलाइन पूजा बुक करें और सनातन परंपरा का दिव्य अनुभव प्राप्त करें।
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#" className="btn-gold rounded-full px-8 py-4">पूजा बुक करें</a>
          <a href="#" className="btn-ghost-gold rounded-full px-8 py-4">ज्योतिष से बात करें</a>
        </div>
      </Reveal>
    </section>
  );
}
