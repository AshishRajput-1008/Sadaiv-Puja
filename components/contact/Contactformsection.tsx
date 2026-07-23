"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type Status = "idle" | "sending" | "success" | "error";

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  subject: "पूजा बुकिंग",
  message: "",
};

export default function ContactFormSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // NOTE: this posts to /api/contact — create that route handler
  // (e.g. app/api/contact/route.ts) to actually send the email / save
  // the lead. Until then this will hit a 404 and show the error state.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact-form-section">
      <div className="container">
        <div className="row align-items-stretch g-4">
          {/* ---------- Form ---------- */}
          <div className="col-lg-7">
            <div className="glass-panel contact-form-card b-radius-20">
              <h3 className="contact-form-card__title">
                संदेश भेजें <span>Send a Message</span>
              </h3>
              <p className="contact-form-card__desc">
                नीचे फ़ॉर्म भरें — हमारी टीम 24 घंटे के भीतर आपसे संपर्क करेगी।
              </p>

              <form onSubmit={handleSubmit} className="glass-form">
                <div className="row">
                  <div className="col-md-6 form-group">
                    <label htmlFor="name">पूरा नाम</label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="form-control-glass"
                      placeholder="आपका नाम"
                    />
                  </div>
                  <div className="col-md-6 form-group">
                    <label htmlFor="phone">फ़ोन नंबर</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      className="form-control-glass"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">ईमेल</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="form-control-glass"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">विषय</label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="form-control-glass"
                  >
                    <option>पूजा बुकिंग</option>
                    <option>पंडित जी से बात</option>
                    <option>दान संबंधी</option>
                    <option>अन्य प्रश्न</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">संदेश</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="form-control-glass"
                    placeholder="अपना संदेश यहाँ लिखें..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-gold"
                >
                  {status === "sending" ? "भेजा जा रहा है..." : "संदेश भेजें"}
                </button>

                {status === "success" && (
                  <p className="form-note form-note--success">
                    धन्यवाद! हमने आपका संदेश प्राप्त कर लिया है।
                  </p>
                )}
                {status === "error" && (
                  <p className="form-note form-note--error">
                    कुछ गलत हो गया। कृपया दोबारा प्रयास करें, या हमें सीधे कॉल
                    करें।
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* ---------- Office hours + map + social ---------- */}
          <div className="col-lg-5">
            <div className="glass-panel contact-info-card b-radius-20">
              <h4 className="contact-info-card__title">
                कार्यालय समय <span>Office Hours</span>
              </h4>

              <ul className="contact-info-list">
                <li>
                  <i className="ti-time"></i> सोमवार - शनिवार: सुबह 6:00 - रात्रि
                  9:00
                </li>
                <li>
                  <i className="ti-time"></i> रविवार: सुबह 7:00 - रात्रि 8:00
                </li>
              </ul>

              <div className="contact-map-wrapper b-radius-16">
                {/* Replace the query in the src below with your real address
                    (e.g. ...maps?q=Your+Business+Name,+City&output=embed) */}
                <iframe
                  title="Our Location"
                  src="https://www.google.com/maps?q=India&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="contact-map-wrapper__badge">
                  <i className="ti-location-pin"></i> मानचित्र पर देखें
                </div>
              </div>

              <div className="contact-social-row">
                <a href="#" aria-label="Facebook">
                  <i className="ti-facebook"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="ti-instagram"></i>
                </a>
                <a href="#" aria-label="YouTube">
                  <i className="ti-youtube"></i>
                </a>
                <a href="https://wa.me/919121711234" aria-label="WhatsApp">
                  <i className="ti-mobile"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}