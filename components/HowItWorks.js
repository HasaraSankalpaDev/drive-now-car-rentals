"use client";

import { useEffect, useRef, useState } from "react";

const IconClipboard = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    <line x1="9" y1="12" x2="15" y2="12" />
    <line x1="9" y1="16" x2="13" y2="16" />
  </svg>
);

const IconCard = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
    <line x1="6" y1="15" x2="9" y2="15" />
    <line x1="12" y1="15" x2="15" y2="15" />
  </svg>
);

const IconCar = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 11l1.5-4.5h11L19 11M5 11H3v3h1m1-3h16m0 0h1v3h-1m-1 0v2H6v-2m1 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm10 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
  </svg>
);

const steps = [
  {
    Icon: IconClipboard,
    title: "Choose Your Car",
    description:
      "Browse our extensive fleet and filter by type, price, or features to find your perfect match.",
    color: "#dc2626",
    lightColor: "#fee2e2",
  },
  {
    Icon: IconCard,
    title: "Book Online",
    description:
      "Complete your reservation securely online in minutes. Instant confirmation sent to your email.",
    color: "#dc2626",
    lightColor: "#fee2e2",
  },
  {
    Icon: IconCar,
    title: "Pick Up & Drive",
    description:
      "Collect your keys at our convenient location or opt for delivery. Hit the road and enjoy!",
    color: "#dc2626",
    lightColor: "#fee2e2",
  },
];

// ── Hook: trigger animation when element enters viewport ──────────────
function useInView(options = {}) {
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
      { threshold: 0.2, ...options },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const HowItWorks = () => {
  const [sectionRef, sectionInView] = useInView();

  return (
    <>
      <style>{`
        .hiw-root {
          font-family: var(--font-poppins), sans-serif;
          background: #fff;
          padding: 6rem 1.5rem;
          overflow: hidden;
        }

        .hiw-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .hiw-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .hiw-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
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

        .hiw-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #dc2626;
        }

        .hiw-h2 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 1rem;
          letter-spacing: -0.025em;
          line-height: 1.1;
        }

        .hiw-h2 span {
          color: #dc2626;
        }

        .hiw-sub {
          color: #64748b;
          font-size: 1rem;
          line-height: 1.7;
          max-width: 420px;
          margin: 0 auto;
        }

        /* ── Grid ── */
        .hiw-grid {
          display: grid;
          gap: 2rem;
          position: relative;
        }

        @media (min-width: 768px) {
          .hiw-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
          }
        }

        /* ── Connector line (desktop only) ── */
        .hiw-connector {
          display: none;
        }

        @media (min-width: 768px) {
          .hiw-connector {
            display: block;
            position: absolute;
            top: 52px;
            left: calc(16.66% + 48px);
            right: calc(16.66% + 48px);
            height: 2px;
            z-index: 0;
            overflow: hidden;
          }

          .hiw-connector-track {
            width: 100%;
            height: 100%;
            background: #f1f5f9;
            border-radius: 2px;
          }

          .hiw-connector-fill {
            height: 100%;
            background: linear-gradient(90deg, #dc2626, #f87171);
            border-radius: 2px;
            width: 0%;
            transition: width 1.4s cubic-bezier(0.4, 0, 0.2, 1) 0.3s;
          }

          .hiw-connector-fill.active {
            width: 100%;
          }

          /* Arrow dots */
          .hiw-connector-arrow {
            position: absolute;
            right: -5px;
            top: 50%;
            transform: translateY(-50%);
            width: 10px; height: 10px;
            border-top: 2px solid #dc2626;
            border-right: 2px solid #dc2626;
            transform: translateY(-50%) rotate(45deg);
          }
        }

        /* ── Step Card ── */
        .hiw-card {
          position: relative;
          z-index: 1;
          background: #fff;
          border: 1px solid #f1f5f9;
          border-radius: 20px;
          padding: 2rem 1.75rem;
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          cursor: default;

          /* Entry animation */
          opacity: 0;
          transform: translateY(28px);
        }

        .hiw-card.visible {
          animation: hiw-card-in 0.55s cubic-bezier(0.34, 1.3, 0.64, 1) forwards;
        }

        .hiw-card:nth-child(2).visible { animation-delay: 0.15s; }
        .hiw-card:nth-child(3).visible { animation-delay: 0.3s; }

        @keyframes hiw-card-in {
          to { opacity: 1; transform: translateY(0); }
        }

        .hiw-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(220,38,38,0.1), 0 4px 16px rgba(0,0,0,0.06);
          border-color: #fecaca;
        }

        /* Icon circle */
        .hiw-icon-wrap {
          width: 88px; height: 88px;
          border-radius: 22px;
          background: #fee2e2;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
          position: relative;
          transition: background 0.3s ease, transform 0.3s ease;
          color: #dc2626;
        }

        .hiw-card:hover .hiw-icon-wrap {
          background: #dc2626;
          color: #fff;
          transform: scale(1.06) rotate(-3deg);
        }

        /* Sparkle on hover */
        .hiw-icon-wrap::after {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 25px;
          border: 2px dashed #fca5a5;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .hiw-card:hover .hiw-icon-wrap::after { opacity: 1; }

        /* Step number badge */
        .hiw-step-num {
          position: absolute;
          top: -8px; right: -8px;
          width: 26px; height: 26px;
          border-radius: 50%;
          background: #0f172a;
          color: #fff;
          font-size: 0.72rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }

        .hiw-card:hover .hiw-step-num {
          background: #dc2626;
        }

        .hiw-card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.6rem;
          letter-spacing: -0.01em;
        }

        .hiw-card-desc {
          font-size: 0.875rem;
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }

        /* ── Bottom CTA strip ── */
        .hiw-cta {
          margin-top: 3.5rem;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .hiw-cta-text h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #fff;
          margin: 0 0 4px;
          letter-spacing: -0.01em;
        }

        .hiw-cta-text p {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.55);
          margin: 0;
        }

        .hiw-cta-btn {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.875rem;
          padding: 12px 24px;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 4px 16px rgba(220,38,38,0.4);
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .hiw-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(220,38,38,0.5);
        }
      `}</style>

      <section id="how-it-works" className="hiw-root">
        <div className="hiw-inner" ref={sectionRef}>
          {/* ── Header ── */}
          <div className="hiw-header">
            <div className="hiw-eyebrow">
              <span className="hiw-eyebrow-dot" />
              Simple Process
            </div>
            <h2 className="hiw-h2">
              How It <span>Works</span>
            </h2>
            <p className="hiw-sub">
              Renting a car has never been this simple. Get on the road in three
              easy steps.
            </p>
          </div>

          {/* ── Steps ── */}
          <div className="hiw-grid">
            {/* Animated connector line */}
            <div className="hiw-connector">
              <div className="hiw-connector-track">
                <div
                  className={`hiw-connector-fill ${sectionInView ? "active" : ""}`}
                />
              </div>
              <div className="hiw-connector-arrow" />
            </div>

            {steps.map(({ Icon, title, description }, i) => (
              <div
                key={i}
                className={`hiw-card ${sectionInView ? "visible" : ""}`}
              >
                <div className="hiw-icon-wrap">
                  <Icon />
                  <span className="hiw-step-num">{i + 1}</span>
                </div>
                <h3 className="hiw-card-title">{title}</h3>
                <p className="hiw-card-desc">{description}</p>
              </div>
            ))}
          </div>

          {/* ── Bottom CTA ── */}
          <div className="hiw-cta">
            <div className="hiw-cta-text">
              <h3>Ready to hit the road?</h3>
              <p>Join 50,000+ happy drivers. Book in under 2 minutes.</p>
            </div>
            <button className="hiw-cta-btn">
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
                <rect x="1" y="4" width="22" height="16" rx="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
              Book Now — It's Free
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
