"use client";

import { useEffect, useRef, useState } from "react";

// SVG Icons matching the site's icon style (no external deps)
const IconMapPin = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const IconPhone = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.42 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2z" />
  </svg>
);

const IconMail = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 7l-10 7L2 7" />
  </svg>
);

const IconClock = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const IconArrow = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const IconCheck = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const contactInfo = [
  {
    Icon: IconMapPin,
    title: "Office Address",
    details: ["1234 Motor Boulevard, Suite 500", "Los Angeles, CA 90001, USA"],
  },
  {
    Icon: IconPhone,
    title: "Phone Number",
    details: ["+1 (800) DRIVENOW", "+1 (800) 374-8366"],
  },
  {
    Icon: IconMail,
    title: "Email Address",
    details: ["hello@drivenow.com", "support@drivenow.com"],
  },
  {
    Icon: IconClock,
    title: "Working Hours",
    details: ["Mon – Fri: 8:00 AM – 8:00 PM", "Sat – Sun: 9:00 AM – 6:00 PM"],
  },
];

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const Contact = () => {
  const [sectionRef, inView] = useInView();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <style>{`
        .ct-root {
          font-family: var(--font-poppins), sans-serif;
          background: #fff;
          padding: 6rem 1.5rem;
          position: relative;
          overflow: hidden;
        }

        /* Subtle bg texture */
        .ct-bg-accent {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 340px;
          background: linear-gradient(180deg, #f8fafc 0%, transparent 100%);
          pointer-events: none;
        }

        .ct-blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .ct-blob-1 {
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(220,38,38,0.04) 0%, transparent 65%);
          top: -80px; right: -120px;
        }
        .ct-blob-2 {
          width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(15,23,42,0.03) 0%, transparent 65%);
          bottom: 0; left: -80px;
        }

        .ct-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* Header */
        .ct-header {
          text-align: center;
          margin-bottom: 4rem;
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.34,1.2,0.64,1);
        }
        .ct-header.visible { opacity: 1; transform: translateY(0); }

        .ct-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: #fee2e2;
          color: #dc2626;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 1rem;
        }
        .ct-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #dc2626;
        }

        .ct-h2 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.6rem;
          letter-spacing: -0.025em;
          line-height: 1.1;
        }
        .ct-h2 span { color: #dc2626; }

        .ct-sub {
          color: #64748b;
          font-size: 0.95rem;
          line-height: 1.7;
          max-width: 420px;
          margin: 0 auto;
        }

        /* Layout grid */
        .ct-grid {
          display: grid;
          gap: 2rem;
          align-items: start;
        }
        @media (min-width: 1024px) {
          .ct-grid { grid-template-columns: 1fr 1.15fr; }
        }

        /* ── LEFT PANEL ── */
        .ct-left {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          opacity: 0;
          transform: translateX(-28px);
          transition: opacity 0.6s ease 0.1s, transform 0.6s cubic-bezier(0.34,1.2,0.64,1) 0.1s;
        }
        .ct-left.visible { opacity: 1; transform: translateX(0); }

        /* Info cards */
        .ct-info-card {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 18px;
          padding: 1.25rem 1.5rem;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }
        .ct-info-card:hover {
          border-color: #fecaca;
          box-shadow: 0 8px 30px rgba(0,0,0,0.06);
          transform: translateY(-2px);
        }

        .ct-info-icon {
          width: 44px; height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 14px rgba(220,38,38,0.3);
        }

        .ct-info-title {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #94a3b8;
          margin-bottom: 5px;
        }

        .ct-info-detail {
          font-size: 0.88rem;
          color: #0f172a;
          font-weight: 500;
          line-height: 1.7;
        }

        /* Map placeholder */
        .ct-map {
          border-radius: 18px;
          overflow: hidden;
          border: 1.5px solid #e2e8f0;
          background: linear-gradient(155deg, #0f172a 0%, #1e293b 100%);
          height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-shrink: 0;
        }

        .ct-map-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 28px 28px;
        }

        .ct-map-pin {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .ct-map-pin-dot {
          width: 14px; height: 14px;
          border-radius: 50%;
          background: #dc2626;
          box-shadow: 0 0 0 6px rgba(220,38,38,0.2), 0 0 0 12px rgba(220,38,38,0.08);
          animation: ct-ping 2.5s ease-in-out infinite;
        }

        @keyframes ct-ping {
          0%, 100% { box-shadow: 0 0 0 6px rgba(220,38,38,0.2), 0 0 0 12px rgba(220,38,38,0.08); }
          50% { box-shadow: 0 0 0 10px rgba(220,38,38,0.15), 0 0 0 20px rgba(220,38,38,0.05); }
        }

        .ct-map-label {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.7);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 100px;
          backdrop-filter: blur(8px);
          white-space: nowrap;
        }

        /* ── RIGHT PANEL (form) ── */
        .ct-form-card {
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem;
          box-shadow: 0 4px 30px rgba(0,0,0,0.05);
          opacity: 0;
          transform: translateX(28px);
          transition: opacity 0.6s ease 0.15s, transform 0.6s cubic-bezier(0.34,1.2,0.64,1) 0.15s;
        }
        .ct-form-card.visible { opacity: 1; transform: translateX(0); }

        .ct-form-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.02em;
          margin-bottom: 0.4rem;
        }
        .ct-form-title span { color: #dc2626; }

        .ct-form-sub {
          font-size: 0.82rem;
          color: #94a3b8;
          margin-bottom: 1.75rem;
        }

        /* Form fields */
        .ct-row {
          display: grid;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        @media (min-width: 480px) {
          .ct-row { grid-template-columns: 1fr 1fr; }
        }

        .ct-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-bottom: 1rem;
        }

        .ct-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: #475569;
          letter-spacing: 0.01em;
        }

        .ct-input,
        .ct-textarea {
          font-family: var(--font-poppins), sans-serif;
          font-size: 0.875rem;
          color: #0f172a;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 11px 16px;
          width: 100%;
          transition: border-color 0.22s ease, background 0.22s ease, box-shadow 0.22s ease;
          outline: none;
          box-sizing: border-box;
        }

        .ct-input::placeholder,
        .ct-textarea::placeholder { color: #cbd5e1; }

        .ct-input:focus,
        .ct-textarea:focus {
          border-color: #dc2626;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(220,38,38,0.08);
        }

        .ct-textarea {
          resize: vertical;
          min-height: 120px;
          line-height: 1.6;
        }

        /* Subject select */
        .ct-select {
          font-family: var(--font-poppins), sans-serif;
          font-size: 0.875rem;
          color: #0f172a;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 11px 16px;
          width: 100%;
          outline: none;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5' stroke-linecap='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          transition: border-color 0.22s ease, box-shadow 0.22s ease;
          box-sizing: border-box;
        }
        .ct-select:focus {
          border-color: #dc2626;
          box-shadow: 0 0 0 3px rgba(220,38,38,0.08);
        }

        /* Submit button */
        .ct-submit {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 14px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 6px 22px rgba(220,38,38,0.38);
          letter-spacing: 0.01em;
          margin-top: 0.5rem;
        }
        .ct-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(220,38,38,0.5);
          filter: brightness(1.06);
        }
        .ct-submit:active { transform: translateY(0); }

        /* Success state */
        .ct-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 1rem;
          padding: 3rem 1rem;
          animation: ct-fade-in 0.5s ease forwards;
        }

        @keyframes ct-fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .ct-success-icon {
          width: 64px; height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 28px rgba(220,38,38,0.35);
        }

        .ct-success-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        .ct-success-sub {
          font-size: 0.85rem;
          color: #64748b;
          line-height: 1.65;
          max-width: 280px;
        }

        /* Divider in form */
        .ct-form-divider {
          height: 1px;
          background: #f1f5f9;
          margin: 1.25rem 0;
        }

        /* Privacy note */
        .ct-privacy {
          font-size: 0.72rem;
          color: #94a3b8;
          text-align: center;
          margin-top: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }

        @media (max-width: 640px) {
          .ct-form-card { padding: 1.75rem 1.25rem; }
        }
      `}</style>

      <section id="contact" className="ct-root">
        <div className="ct-bg-accent" />
        <div className="ct-blob ct-blob-1" />
        <div className="ct-blob ct-blob-2" />

        <div className="ct-inner" ref={sectionRef}>
          {/* Header */}
          <div className={`ct-header ${inView ? "visible" : ""}`}>
            <div className="ct-eyebrow">
              <span className="ct-eyebrow-dot" />
              Get In Touch
            </div>
            <h2 className="ct-h2">
              Contact <span>Us</span>
            </h2>
            <p className="ct-sub">
              Have a question or ready to book? Our team is here to help you
              every mile of the way.
            </p>
          </div>

          {/* Two-col grid */}
          <div className="ct-grid">
            {/* LEFT — info cards + map */}
            <div className={`ct-left ${inView ? "visible" : ""}`}>
              {contactInfo.map(({ Icon, title, details }, i) => (
                <div className="ct-info-card" key={i}>
                  <div className="ct-info-icon">
                    <Icon />
                  </div>
                  <div>
                    <div className="ct-info-title">{title}</div>
                    {details.map((d, j) => (
                      <div className="ct-info-detail" key={j}>
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="ct-map">
                <div className="ct-map-grid" />
                <div className="ct-map-pin">
                  <div className="ct-map-pin-dot" />
                  <div className="ct-map-label">📍 Los Angeles, CA</div>
                </div>
              </div>
            </div>

            {/* RIGHT — form */}
            <div className={`ct-form-card ${inView ? "visible" : ""}`}>
              {submitted ? (
                <div className="ct-success">
                  <div className="ct-success-icon">
                    <IconCheck />
                  </div>
                  <div className="ct-success-title">Message Sent!</div>
                  <p className="ct-success-sub">
                    Thanks for reaching out. Our team will get back to you
                    within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="ct-form-title">
                    Send Us a <span>Message</span>
                  </div>
                  <div className="ct-form-sub">
                    We typically respond within a few hours.
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="ct-row">
                      <div className="ct-field">
                        <label className="ct-label">Full Name</label>
                        <input
                          className="ct-input"
                          type="text"
                          name="name"
                          placeholder="John Doe"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="ct-field">
                        <label className="ct-label">Email Address</label>
                        <input
                          className="ct-input"
                          type="email"
                          name="email"
                          placeholder="john@email.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="ct-row">
                      <div className="ct-field">
                        <label className="ct-label">Phone (Optional)</label>
                        <input
                          className="ct-input"
                          type="tel"
                          name="phone"
                          placeholder="+1 (555) 000-0000"
                          value={form.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="ct-field">
                        <label className="ct-label">Subject</label>
                        <select
                          className="ct-select"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          required
                        >
                          <option value="" disabled>
                            Select a topic…
                          </option>
                          <option value="booking">Booking Inquiry</option>
                          <option value="support">Customer Support</option>
                          <option value="fleet">Fleet & Pricing</option>
                          <option value="partnership">Partnership</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="ct-field">
                      <label className="ct-label">Your Message</label>
                      <textarea
                        className="ct-textarea"
                        name="message"
                        placeholder="Tell us how we can help…"
                        value={form.message}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button type="submit" className="ct-submit">
                      Send Message
                      <IconArrow />
                    </button>
                  </form>

                  <p className="ct-privacy">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Your information is secure and never shared.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
