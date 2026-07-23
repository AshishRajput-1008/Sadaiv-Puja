import Reveal from "@/components/aboutus/components/ui/Reveal";
import p1 from "@/public/ImageFolder/PujaLatest/Assets/images/old puja image/god-23.png";


export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-28 pt-4 lg:pb-36 lg:pt-4">
      <div className="blob -left-40 -top-40 h-[520px] w-[520px] bg-gradient-to-br from-secondary to-accent" aria-hidden />
      <div className="blob -right-32 top-1/3 h-[420px] w-[420px] bg-gradient-to-br from-primary to-primary-deep" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <Reveal>
          <span className="inline-flex items-center gap-2 font-inter text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
            <span className="h-px w-8 bg-secondary" /> हमारे बारे में
          </span>
          <h1 className="mt-6 font-deva text-4xl font-bold leading-[1.25] text-ink sm:text-5xl lg:text-[3.4rem]">
            सनातन संस्कृति को
            <br />
            <span className="gold-text">डिजिटल युग</span> से जोड़ने का
            <br />
            एक पवित्र प्रयास
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-loose text-muted">
            सदैव पूजा एक आधुनिक आध्यात्मिक मंच है जहाँ श्रद्धालु घर बैठे अनुभवी पंडितों से जुड़ सकते हैं, पूजा बुक कर
            सकते हैं, ज्योतिष परामर्श प्राप्त कर सकते हैं और वैदिक परंपराओं का अनुभव कर सकते हैं।
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#services" className="btn-gold rounded-full px-8 py-4">हमारी सेवाएँ</a>
            <a href="#pandits" className="btn-outline rounded-full px-8 py-4">पंडित से जुड़ें</a>
          </div>
        </Reveal>

        <Reveal delay={2} className="relative">
         <img src={p1.src}/>
        </Reveal>
      </div>
    </section>
  );
}
