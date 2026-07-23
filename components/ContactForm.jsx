"use client";

import { useState } from "react";

const IMG_BASE = "https://pswebservice.pujaservices.com//ImageFolder/PujaLatest/Assets/images";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", MobileNo: "", message: "" });
  const [status, setStatus] = useState(null); // "sending" | "success" | "error"

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/saveContactUs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setForm({ name: "", email: "", MobileNo: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section className="contact-form-section form-with-img pad-none pb-5 broken-top-165 pad-bottom-md-none">
      <div className="container">
        <div className="row">
          <div className="col-xl-8 px-3 pe-xl-0 mb-lg-5 mb-xl-0">
            <div className="contact-form-4 bg-white">
              <div className="contact-form-wrap">
                <form id="contact-form-1" className="contact-form" onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-12">
                      <div className="form-group">
                        <input
                          id="name"
                          className="form-control"
                          name="name"
                          placeholder="अपना नाम दर्ज करें"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="form-group">
                        <input
                          id="email"
                          className="form-control"
                          name="email"
                          placeholder="ईमेल पता दर्ज करें"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="form-group">
                        <input
                          id="phone"
                          className="form-control"
                          name="MobileNo"
                          placeholder="मोबाइल नंबर दर्ज करें"
                          type="text"
                          value={form.MobileNo}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="col-md-12">
                      <div className="contact-message">
                        <div className="form-group">
                          <textarea
                            id="message"
                            className="form-control textarea"
                            rows={5}
                            name="message"
                            placeholder="अपना संदेश लिखें..."
                            value={form.message}
                            onChange={handleChange}
                          ></textarea>
                        </div>
                      </div>

                      <button
                        type="submit"
                        id="contact-submit"
                        className="btn btn-default mt-0 theme-btn"
                        disabled={status === "sending"}
                      >
                        {status === "sending"
                          ? "भेजा जा रहा है..."
                          : "संदेश भेजें"}
                      </button>

                      {status === "success" && (
                        <p className="mt-3 mb-0 text-success">
                          आपका संदेश सफलतापूर्वक प्राप्त हो गया है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।
                        </p>
                      )}

                      {status === "error" && (
                        <p className="mt-3 mb-0 text-danger">
                          संदेश भेजने में समस्या हुई। कृपया कुछ समय बाद पुनः प्रयास करें।
                        </p>
                      )}
                    </div>
                  </div>

                  <span className="clearfix"></span>
                </form>
              </div>
            </div>
          </div>

          <div className="hidden lg:block col-xl-4 px-3 ps-xl-0">
            <div className="contact-img">
              <img
                className="img-fluid"
                src={`${IMG_BASE}/contact.jpg`}
                width="752"
                height="888"
                alt="संपर्क करें"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}