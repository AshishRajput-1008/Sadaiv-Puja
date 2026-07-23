'use client'

import Link from "next/link";

/**
 * Reusable two-column "text + image" promo block.
 * Used for both the "Corporate Puja Services" and "Vedic Ashirvaad" sections
 * from the original template, since they share identical markup/classes.
 */
export default function PromoSplitSection({
  subtitle,
  title,
  description,
  ctaHref,
  ctaLabel = "और जानें",
  image,
  imageAlt = "about-img",
  badge, // optional overlay text/ribbon (used on the Vedic Ashirvaad block)
  imageRadius = true,
}) {
  return (
    <section style={{paddingLeft:"36px" , paddingRight:"36px",marginTop:"32px"}}  className="section-about pad-top-none pad-bottom-none pad-bottom-md-none promo-split-hi">
      <div className="container">
        <div className="row d-flex align-items-center">
          <div className="col-lg-6 pb-5 pb-lg-0">
            <div className="title-wrap margin-bottom-25">
              <div className="section-title">
                {/* Kicker: gold-brown label + small crimson diamond mark */}
                <div className="promo-kicker">
                  <span className="promo-kicker-mark" />
                  <span className="promo-kicker-text">{subtitle}</span>
                </div>

                {/* Headline: serif Devanagari, rich oxblood, refined leading */}
                <h2 className="promo-heading-title">{title}</h2>

                {/* Divider: slender gold rule + diamond, echoing the nav arrows */}
                <div className="promo-divider">
                  <span className="promo-divider-line" />
                  <span className="promo-divider-diamond" />
                </div>
              </div>
              <div className="pad-top-15">
                <p className="margin-bottom-20">{description}</p>
                <div className="get-quote-btn text-left margin-top-20">
                  <Link className="btn btn-default" href={ctaHref} title={ctaLabel}>
                    {ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 ps-lg-5">
            <div className="about-wrap relative">
              <div className="about-wrap-inner">
                <div className="about-wrap-details">
                  <div className="text-center">
                    <div className="about-img mb-3 mb-lg-0">
                      <img
                        src={image}
                        alt={imageAlt}
                        style={{
                          borderRadius: imageRadius ? "20px" : undefined,
                       
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {badge && (
              <span className="hgt-text b-radius-10 bg-theme typo-white">{badge}</span>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700&display=swap");

        .promo-split-hi .sub-title,
        .promo-split-hi p,
        .promo-split-hi .btn-default,
        .promo-split-hi .hgt-text {
          font-family: "Noto Sans Devanagari", sans-serif;
        }
      `}</style>

      {/* Scoped to this component only — safe to reuse promo-heading-title
          on the Vedic Ashirvaad instance without touching global classes */}
      <style jsx>{`
        .promo-kicker {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .promo-kicker-mark {
          width: 8px;
          height: 8px;
          border-radius: 2px;
          transform: rotate(45deg);
          background: linear-gradient(135deg, #a3141f, #6e0f18);
          flex-shrink: 0;
        }
        .promo-kicker-text {
          font-family: "Noto Sans Devanagari", sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #8a5a1a;
        }
        .promo-heading-title {
          font-family: "Noto Serif Devanagari", "Noto Sans Devanagari", serif;
          font-weight: 700;
          font-size: clamp(24px, 3.2vw, 40px);
          line-height: 1.3;
          color: #3d0f0d;
          margin: 14px 0 0;
        }
        .promo-divider {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 18px;
        }
        .promo-divider-line {
          width: 56px;
          height: 2px;
          background: linear-gradient(90deg, #c99b3f, transparent);
          border-radius: 2px;
        }
        .promo-divider-diamond {
          width: 7px;
          height: 7px;
          transform: rotate(45deg);
          background: linear-gradient(135deg, #a3141f, #6e0f18);
          border-radius: 1px;
        }

        @media (max-width: 991px) {
          .promo-heading-title {
            font-size: 24px;
          }
        }
      `}</style>
    </section>
  );
}