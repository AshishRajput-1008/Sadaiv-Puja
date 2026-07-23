"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { Noto_Sans_Devanagari } from "next/font/google";

import pujahavanhero from "@/public/ImageFolder/PujaLatest/Assets/images/pujahavanhero.png";
import astrohero from "@/public/ImageFolder/PujaLatest/Assets/images/puajhero22.png";

const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const slides = [
  {
    key: "slide-1",
    bg: `${IMG_BASE}/bg-3.jpg`,
    // icon: `${IMG_BASE}/om2.png`,
    sideImg: pujahavanhero,

    title: "हर शुभ अवसर के लिए ऑनलाइन पूजा एवं हवन",
    subtitle: "अनुभवी वैदिक पंडितों द्वारा विधि-विधान से पूजा",

    description:
      "गृह प्रवेश, सत्यनारायण कथा, रुद्राभिषेक, विवाह पूजा, नामकरण, मुंडन, नवग्रह शांति, वास्तु पूजा एवं सभी धार्मिक अनुष्ठानों की ऑनलाइन एवं ऑफलाइन बुकिंग करें।",

    ctaLabel: "पूजा बुक करें",
    ctaHref: "/All-Services",
  },

  {
    key: "slide-2",
    bg: `${IMG_BASE}/bg-3.jpg`,
    // icon: `${IMG_BASE}/om2.png`,
    sideImg: astrohero,

    title: "विशेषज्ञ ज्योतिष परामर्श प्राप्त करें",
    subtitle: "जीवन की हर समस्या का वैदिक समाधान",

    description:
      "कुंडली विश्लेषण, विवाह मिलान, करियर, व्यापार, स्वास्थ्य, प्रेम संबंध, आर्थिक समस्याओं एवं ग्रह दोषों के लिए अनुभवी ज्योतिषाचार्यों से व्यक्तिगत परामर्श प्राप्त करें।",

    ctaLabel: "ज्योतिष से बात करें",
    ctaHref: "/All-Services",
  },
];

export default function HeroSlider() {
  const swiperRef = useRef(null);

  useEffect(() => {
    // Replay the entrance animation on the currently active slide
    const el = swiperRef.current;
    if (!el) return;
    const activeContent = el.querySelector(".swiper-slide-active .hero-content");
    if (activeContent) {
      activeContent.classList.remove("hero-content-animate");
      // force reflow so the animation can restart
      void activeContent.offsetWidth;
      activeContent.classList.add("hero-content-animate");
    }
  }, []);

  const handleSlideChange = (swiper) => {
    // remove animation class from all slides, then add it back to the active one
    swiper.slides.forEach((slideEl) => {
      const content = slideEl.querySelector(".hero-content");
      if (content) content.classList.remove("hero-content-animate");
    });
    const activeContent = swiper.slides[swiper.activeIndex]?.querySelector(".hero-content");
    if (activeContent) {
      void activeContent.offsetWidth;
      activeContent.classList.add("hero-content-animate");
    }
  };

  return (
    <div className="hero-slider-wrap" ref={swiperRef}>
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        speed={800}
        onInit={handleSlideChange}
        onSlideChange={handleSlideChange}
        className="hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.key}>
            <div
              className="hero-slide-bg"
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              {/* <div className="hero-overlay-icon">
                <img src={slide.icon} alt="" width={80} height={80} />
              </div> */}

              <div className="hero-content-row">
                <div className={`hero-content ${notoSansDevanagari.className}`}>
                  <h1 className="hero-title">{slide.title}</h1>
                  <div className="hero-subtitle">{slide.subtitle}</div>
                  <p className="hero-description">{slide.description}</p>

                  <a href={slide.ctaHref} className="btn btn-default hero-cta">
                    {slide.ctaLabel}
                  </a>
                </div>

                <div className="hero-side-image">
                  <Image
                    src={slide.sideImg}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 991px) 90vw, 650px"
                    className="hero-image"
                    priority
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx>{`
        .hero-slider-wrap {
          position: relative;
          width: 100%;
          margin-top: 20px; /* adjust to taste */
        }
        .hero-swiper {
          width: 100%;
          height: 1000px;
        }
        .hero-slide-bg {
          position: relative;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
        }
        .hero-overlay-icon {
          position: absolute;
          top: 40px;
          right: 60px;
          opacity: 0.85;
        }
        .hero-content-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 50px;
          gap: 40px;
        }
        .hero-content {
          max-width: 754px;
        }
        .hero-title {
          font-weight: 800;
          font-size: 58px;
          line-height: 1.15;
          color: #000f21;
          margin-bottom: 16px;
        }

        .hero-subtitle {
          font-weight: 600;
          font-size: 22px;
          color: #a95c00;
          margin-bottom: 16px;
        }

        .hero-description {
          font-size: 18px;
          line-height: 1.9;
          color: #545656;
          max-width: 680px;
          margin-bottom: 30px;
        }

        /* Fixed-size, positioned container so next/image "fill" works */
        .hero-side-image {
          position: relative;
          width: 650px;
          height: 650px;
          flex-shrink: 0;
        }
        .hero-side-image :global(.hero-image) {
          object-fit: contain; /* keeps entire image visible, no cropping */
        }

        /* entrance animation, replayed on slide change */
        .hero-title,
        .hero-subtitle,
        .hero-description,
        .hero-cta {
          opacity: 0;
          transform: translateY(20px);
        }
        :global(.hero-content-animate) .hero-title {
          animation: heroFadeUp 0.6s ease forwards 0.1s;
        }
        :global(.hero-content-animate) .hero-subtitle {
          animation: heroFadeUp 0.6s ease forwards 0.3s;
        }
        :global(.hero-content-animate) .hero-description {
          animation: heroFadeUp 0.6s ease forwards 0.5s;
        }
        :global(.hero-content-animate) .hero-cta {
          animation: heroFadeUp 0.6s ease forwards 0.7s;
        }
        @keyframes heroFadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 991px) {
          .hero-swiper {
            height: auto;
          }
          .hero-slide-bg {
            padding: 32px 0 40px;
            align-items: flex-start;
          }
          .hero-content-row {
            flex-direction: column;
            text-align: center;
            padding: 0 20px;
            gap: 24px;
          }
          .hero-content {
            max-width: 100%;
          }
          .hero-title {
            font-size: 30px;
            line-height: 1.3;
            margin-bottom: 12px;
          }
          .hero-subtitle {
            font-size: 17px;
            margin-bottom: 12px;
          }
          .hero-description {
            font-size: 15px;
            line-height: 1.7;
            max-width: 100%;
            margin-bottom: 22px;
          }
          .hero-cta {
            display: inline-block;
          }
          .hero-side-image {
            width: 80vw;
            max-width: 340px;
            height: 340px;
            margin: 0 auto;
          }
        }

        @media (max-width: 480px) {
          .hero-slide-bg {
            padding: 24px 0 32px;
          }
          .hero-content-row {
            padding: 0 16px;
            gap: 18px;
          }
          .hero-title {
            font-size: 24px;
          }
          .hero-subtitle {
            font-size: 15px;
          }
          .hero-description {
            font-size: 14px;
            line-height: 1.6;
            margin-bottom: 18px;
          }
          .hero-cta {
            padding: 10px 22px;
            font-size: 14px;
          }
          .hero-side-image {
            width: 78vw;
            max-width: 280px;
            height: 280px;
          }
        }
      `}</style>
    </div>
  );
}