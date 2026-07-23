"use client";

export default function ContactCtaStrip() {
  return (
    <section className="contact-cta-strip">
      <div className="container">
        <div className="contact-cta-strip__inner">
          <div className="contact-cta-strip__text">
            <h4>तुरंत सहायता चाहिए?</h4>
            <p>व्हाट्सएप पर सीधे हमारी टीम से बात करें — कुछ ही मिनटों में जवाब पाएं।</p>
          </div>
          <a
            href="https://wa.me/919243837546"
            className="btn-dark"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="ti-mobile"></i> व्हाट्सएप पर चैट करें
          </a>
        </div>
      </div>
    </section>
  );
}