"use client";

import Link from "next/link";

const items = [
  {
    icon: "ti-bell",
    title: "माला और जाप",
    desc: "शुद्ध और पवित्र माला के साथ अपनी जाप साधना को सरल बनाएं।",
    href: "/All-Services",
  },
  {
    icon: "ti-desktop",
    title: "पूजा और हवन",
    desc: "अनुभवी पंडितों के साथ कहीं से भी पूजा और हवन बुक करें।",
    href: "/All-Services",
  },
  {
    icon: "ti-user",
    title: "पंडित जी से पूछें",
    desc: "अपने प्रश्नों का समाधान अनुभवी पंडित जी से सीधे प्राप्त करें।",
    href: "/All-Services",
  },
];

export default function FeatureHighlights() {
  return (
    <section style={{paddingBottom:"60px"}} id="feature-section" className="feature-section pad-top-50 index-1 broken-top-90 relative">
      <div className="container">
        <div className="row">
          {items.map((item, index) => {
            // Desktop: middle card (index 1) is red.
            // Mobile: 1st and 3rd cards (index 0 and 2) are red, middle is plain.
            const isFeaturedDesktop = index === 1;
            const isFeaturedMobile = index === 0 || index === 2;

            return (
              <div className="col-lg-4" key={item.title}>
                <div
                  className={`feature-box-wrap f-box-style-4 relative${
                    isFeaturedDesktop ? " feature-featured-desktop" : ""
                  }${isFeaturedMobile ? " feature-featured-mobile" : ""}`}
                >
                  <div className="feature-box-details">
                    <div className="feature-icon mb-3">
                      <span className={`${item.icon} theme-color b-radius-50`}></span>
                    </div>
                    <div className="feature-content">
                      <div className="feature-title text-center relative margin-bottom-10">
                        <h5>{item.title}</h5>
                      </div>
                      <p className="mb-0 text-center">{item.desc}</p>
                    </div>
                    <div className="feature-box-btn text-center">
                      <Link href={item.href} className="btn btn-link">
                        अभी बुक करें
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap");

        #feature-section .feature-title h5,
        #feature-section .feature-content p,
        #feature-section .feature-box-btn .btn-link {
          font-family: "Noto Sans Devanagari", sans-serif;
        }

        /* ---- Desktop: middle card red ---- */
        @media (min-width: 992px) {
          .feature-box-wrap.feature-featured-desktop {
            background-color: #bf0a30 !important;
          }
          .feature-box-wrap.feature-featured-desktop .feature-icon span {
            color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-desktop .feature-title h5 {
            color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-desktop .feature-content p {
            color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-desktop .feature-box-btn .btn-link {
            color: #ffffff !important;
            border-color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-desktop::before,
          .feature-box-wrap.feature-featured-desktop .feature-icon::before {
            background-color: #bf0a30 !important;
          }
        }

        /* ---- Mobile: 1st & 3rd card red, middle plain, cards spaced apart ---- */
        @media (max-width: 991px) {
          #feature-section.broken-top-90 {
            margin-top: 0 !important;
          }
          #feature-section {
            margin-top: 0 !important;
          }

          /* space between stacked cards */
          #feature-section .row > .col-lg-4 {
            margin-bottom: 20px;
          }
          #feature-section .row > .col-lg-4:last-child {
            margin-bottom: 0;
          }

          .feature-box-wrap.feature-featured-mobile {
            background-color: #bf0a30 !important;
          }
          .feature-box-wrap.feature-featured-mobile .feature-icon span {
            color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-mobile .feature-title h5 {
            color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-mobile .feature-content p {
            color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-mobile .feature-box-btn .btn-link {
            color: #ffffff !important;
            border-color: #ffffff !important;
          }
          .feature-box-wrap.feature-featured-mobile::before,
          .feature-box-wrap.feature-featured-mobile .feature-icon::before {
            background-color: #bf0a30 !important;
          }
        }
      `}</style>
    </section>
  );
}