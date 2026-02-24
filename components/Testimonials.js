"use client";

import { useEffect, useRef, useState } from "react";

const IconStar = ({ filled = true }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill={filled ? "#f59e0b" : "none"}
    stroke="#f59e0b"
    strokeWidth="1.5"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconQuote = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Business Traveler",
    content:
      "Absolutely seamless experience from booking to drop-off. The BMW I rented was spotless and the staff were incredibly professional. Will definitely return!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    car: "BMW M4",
    location: "Dubai, UAE",
  },
  {
    name: "James Kowalski",
    role: "Family Traveler",
    content:
      "Booked an SUV for a family road trip and it could not have been better. Spacious, clean, and the price was very fair. The 24/7 support gave us real peace of mind.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    car: "Mercedes GLE",
    location: "London, UK",
  },
  {
    name: "Leila Ahmadi",
    role: "Luxury Enthusiast",
    content:
      "Rented the Porsche 911 for a special occasion and it was a dream. The booking process was instant and the car was delivered right to my hotel. Outstanding service!",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    car: "Porsche 911",
    location: "Paris, France",
  },
];

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const Testimonials = () => {
  const [sectionRef, inView] = useInView();
  const [active, setActive] = useState(null);

  return (
    <>
      <style>{`
        .tm-root {
          font-family: var(--font-poppins), sans-serif;
          background: #f8fafc;
          padding: 6rem 1.5rem;
          overflow: hidden;
          position: relative;
        }

        /* Decorative bg blobs */
        .tm-blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }
        .tm-blob-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(220,38,38,0.05) 0%, transparent 70%);
          top: -150px; right: -150px;
        }
        .tm-blob-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(15,23,42,0.04) 0%, transparent 70%);
          bottom: -100px; left: -100px;
        }

        .tm-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* Header */
        .tm-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-bottom: 3.5rem;
        }

        .tm-header-left {}

        .tm-eyebrow {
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

        .tm-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #dc2626;
        }

        .tm-h2 {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.025em;
          line-height: 1.1;
        }

        .tm-h2 span { color: #dc2626; }

        /* Aggregate rating chip */
        .tm-agg {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 4px;
        }

        .tm-agg-stars {
          display: flex;
          gap: 3px;
        }

        .tm-agg-val {
          font-size: 2rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .tm-agg-sub {
          font-size: 0.75rem;
          color: #94a3b8;
          font-weight: 500;
        }

        /* Grid */
        .tm-grid {
          display: grid;
          gap: 1.25rem;
        }

        @media (min-width: 768px) {
          .tm-grid { grid-template-columns: repeat(3, 1fr); }
        }

        /* Card */
        .tm-card {
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 22px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
          cursor: default;
          position: relative;
          overflow: hidden;

          opacity: 0;
          transform: translateY(28px);
        }

        .tm-card.visible {
          animation: tm-in 0.55s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
        }
        .tm-card.visible:nth-child(2) { animation-delay: 0.12s; }
        .tm-card.visible:nth-child(3) { animation-delay: 0.24s; }

        @keyframes tm-in {
          to { opacity: 1; transform: translateY(0); }
        }

        .tm-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.08);
          border-color: #fecaca;
        }

        /* Quote icon top-right */
        .tm-quote-icon {
          position: absolute;
          top: 1.25rem; right: 1.25rem;
          color: #f1f5f9;
          line-height: 0;
          transition: color 0.3s ease;
        }
        .tm-card:hover .tm-quote-icon { color: #fee2e2; }

        /* Stars */
        .tm-stars {
          display: flex;
          gap: 3px;
        }

        /* Car tag */
        .tm-car-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #475569;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 100px;
          width: fit-content;
        }

        .tm-car-tag-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #dc2626;
        }

        /* Content */
        .tm-content {
          font-size: 0.88rem;
          color: #475569;
          line-height: 1.75;
          font-style: italic;
          flex: 1;
          position: relative;
          z-index: 1;
        }

        /* Divider */
        .tm-divider {
          height: 1px;
          background: #f1f5f9;
        }

        /* Author */
        .tm-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .tm-avatar-wrap {
          position: relative;
          flex-shrink: 0;
        }

        .tm-avatar {
          width: 46px; height: 46px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #fecaca;
          display: block;
        }

        .tm-avatar-ring {
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          border: 1.5px dashed #fca5a5;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .tm-card:hover .tm-avatar-ring { opacity: 1; }

        .tm-author-name {
          font-size: 0.9rem;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.2;
        }

        .tm-author-role {
          font-size: 0.75rem;
          color: #94a3b8;
          font-weight: 500;
        }

        .tm-author-location {
          font-size: 0.7rem;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 3px;
          margin-top: 1px;
        }

        /* Bottom trust bar */
        .tm-trust {
          margin-top: 3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2rem;
          padding: 1.5rem 2rem;
          background: #0f172a;
          border-radius: 18px;
        }

        .tm-trust-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.6);
          font-size: 0.82rem;
          font-weight: 500;
        }

        .tm-trust-icon {
          width: 34px; height: 34px;
          border-radius: 10px;
          background: rgba(255,255,255,0.07);
          display: flex; align-items: center; justify-content: center;
          color: #f87171;
          flex-shrink: 0;
        }

        .tm-trust-val {
          font-size: 1rem;
          font-weight: 800;
          color: #fff;
          display: block;
          line-height: 1;
        }

        .tm-trust-sep {
          width: 1px;
          height: 32px;
          background: rgba(255,255,255,0.1);
        }
      `}</style>

      <section id="testimonials" className="tm-root">
        <div className="tm-blob tm-blob-1" />
        <div className="tm-blob tm-blob-2" />

        <div className="tm-inner">
          {/* Header */}
          <div className="tm-header">
            <div className="tm-header-left">
              <div className="tm-eyebrow">
                <span className="tm-eyebrow-dot" />
                Customer Reviews
              </div>
              <h2 className="tm-h2">
                What Our <span>Clients</span> Say
              </h2>
            </div>

            {/* Aggregate rating */}
            <div className="tm-agg">
              <div className="tm-agg-stars">
                {[...Array(5)].map((_, i) => (
                  <IconStar key={i} />
                ))}
              </div>
              <div className="tm-agg-val">4.9</div>
              <div className="tm-agg-sub">Based on 2,400+ reviews</div>
            </div>
          </div>

          {/* Cards */}
          <div className="tm-grid" ref={sectionRef}>
            {testimonials.map(
              ({ name, role, content, image, rating, car, location }, i) => (
                <div key={i} className={`tm-card ${inView ? "visible" : ""}`}>
                  {/* Quote watermark */}
                  <div className="tm-quote-icon">
                    <IconQuote />
                  </div>

                  {/* Stars + car tag */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div className="tm-stars">
                      {[...Array(5)].map((_, j) => (
                        <IconStar key={j} filled={j < rating} />
                      ))}
                    </div>
                    <div className="tm-car-tag">
                      <span className="tm-car-tag-dot" />
                      {car}
                    </div>
                  </div>

                  {/* Review text */}
                  <p className="tm-content">"{content}"</p>

                  <div className="tm-divider" />

                  {/* Author */}
                  <div className="tm-author">
                    <div className="tm-avatar-wrap">
                      <img src={image} alt={name} className="tm-avatar" />
                      <div className="tm-avatar-ring" />
                    </div>
                    <div>
                      <div className="tm-author-name">{name}</div>
                      <div className="tm-author-role">{role}</div>
                      <div className="tm-author-location">
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                          <circle cx="12" cy="9" r="2.5" />
                        </svg>
                        {location}
                      </div>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>

          {/* Trust bar */}
          <div className="tm-trust">
            {[
              {
                icon: (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ),
                val: "4.9 / 5",
                label: "Average rating",
              },
              {
                icon: (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                val: "50,000+",
                label: "Happy customers",
              },
              {
                icon: (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                val: "100%",
                label: "Verified reviews",
              },
            ].map(({ icon, val, label }, i) => (
              <div key={i} style={{ display: "contents" }}>
                {i > 0 && <div className="tm-trust-sep" />}
                <div className="tm-trust-item">
                  <div className="tm-trust-icon">{icon}</div>
                  <div>
                    <span className="tm-trust-val">{val}</span>
                    {label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
