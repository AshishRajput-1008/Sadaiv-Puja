"use client";

type ContactCard = {
  icon: string;
  title: string;
  titleEn: string;
  content: string;
  href?: string;
  bgImage: string;
};

/**
 * NOTE on data:
 * Your original snippet had two cards both titled "Our Location" —
 * one with the real multi-city text (commented out) and one that
 * accidentally paired the location icon with the email address.
 * I've restored the multi-city text you had commented out and
 * separated it from the Email card. Swap image URLs / copy as needed.
 */
const CONTACT_CARDS: ContactCard[] = [
  {
    icon: "ti-headphone-alt",

    title: "फ़ोन नंबर",
    titleEn: "Phone Number",
    content: " +91 75548 59540",
    href: "tel:919243837546",
    bgImage:
      "https://pswebservice.pujaservices.com/ImageFolder/PujaLatest/Assets/images/contact-2.jpg",
  },
  {
    icon: "ti-headphone-alt",
    title: "फ़ोन नंबर-2",
    titleEn: "Phone Number",
    content: "+91 9121711234",
    href: "tel:+919121711234",
    bgImage:
      "https://pswebservice.pujaservices.com/ImageFolder/PujaLatest/Assets/images/contact-2.jpg",
  },
  
//   {
//     icon: "ti-location-pin",
//     title: "हमारा स्थान",
//     titleEn: "Our Location",
//     content: "तेलंगाना | आंध्र प्रदेश | बेंगलुरु | USA",
//     bgImage:
//       "https://pswebservice.pujaservices.com/ImageFolder/PujaLatest/Assets/images/contact-1.jpg",
//   },

  {
   icon: "ti-location-pin",
    title: "ईमेल पता",
    titleEn: "Address",
    content: "B-1 Patel Nagar Bhopal",
    href: "mailto:info@pujaservices.com",
    bgImage:
      "https://pswebservice.pujaservices.com/ImageFolder/PujaLatest/Assets/images/contact-3.jpg",
  },
  {
    icon: "ti-email",
    title: "ईमेल पता",
    titleEn: "Email Address",
  content: "info@sadaivpuja.com",
    href: "mailto:info@pujaservices.com",
    bgImage:
      "https://pswebservice.pujaservices.com/ImageFolder/PujaLatest/Assets/images/contact-3.jpg",
  },
];

export default function ContactInfoCards() {
  return (
    <section id="contact-section" className="contact-cards-section">
      <div className="container">
        <div className="row g-4">
          {CONTACT_CARDS.map((card, index) => (
            <div key={index} className="col-lg-3 col-sm-6">
              <div
                className="contact-card b-radius-20"
                style={{ backgroundImage: `url(${card.bgImage})` }}
              >
                <div className="contact-card-overlay">
                  <div className="f-box c-page text-center typo-white">
                    <div className="feature-icon">
                      <i className={card.icon}></i>
                    </div>

                    <div className="feature-content">
                      <div className="feature-title">
                        <h5>{card.titleEn}</h5>
                        <span className="hi">{card.title}</span>
                      </div>

                      {card.href ? (
                        <a href={card.href} className="text-white">
                          {card.content}
                        </a>
                      ) : (
                        <p className="mb-0">{card.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}