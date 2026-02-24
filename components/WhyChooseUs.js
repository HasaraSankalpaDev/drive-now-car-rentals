"use client";

import { useEffect, useRef, useState } from "react";

const IconHeadset = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
    <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

const IconDollar = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const IconShield = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const IconMobile = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const advantages = [
  {
    Icon: IconHeadset,
    title: "24/7 Support",
    description:
      "Round-the-clock customer support ready to assist you wherever your journey takes you.",
    stat: "< 2min",
    statLabel: "Avg. response",
  },
  {
    Icon: IconDollar,
    title: "Affordable Rates",
    description:
      "Competitive pricing with transparent costs. No surprise charges when you return the vehicle.",
    stat: "0 fees",
    statLabel: "Hidden charges",
  },
  {
    Icon: IconShield,
    title: "Well-Maintained Fleet",
    description:
      "Every vehicle undergoes rigorous safety checks and maintenance before every rental.",
    stat: "100%",
    statLabel: "Safety checked",
  },
  {
    Icon: IconMobile,
    title: "Easy Online Booking",
    description:
      "Book in minutes from any device. Instant confirmation with all the details you need.",
    stat: "2 min",
    statLabel: "To book",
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
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const WhyChooseUs = () => {
  const [sectionRef, inView] = useInView();

  return (
    <>
      <style>{`
        .wcu-root {
          font-family: var(--font-poppins), sans-serif;
          background: #fff;
          padding: 6rem 1.5rem;
          overflow: hidden;
        }

        .wcu-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* ── Layout: text left, cards right ── */
        .wcu-layout {
          display: grid;
          gap: 3.5rem;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .wcu-layout {
            grid-template-columns: 1fr 1.6fr;
            gap: 5rem;
          }
        }

        /* ── Left side ── */
        .wcu-left {}

        .wcu-eyebrow {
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
          margin-bottom: 1.1rem;
        }

        .wcu-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #dc2626;
        }

        .wcu-h2 {
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 1.1rem;
          letter-spacing: -0.025em;
          line-height: 1.12;
        }

        .wcu-h2 span { color: #dc2626; }

        .wcu-desc {
          color: #64748b;
          font-size: 0.95rem;
          line-height: 1.75;
          margin-bottom: 2rem;
          max-width: 380px;
        }

        /* Big stat */
        .wcu-big-stat {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.25rem 1.5rem;
          background: #0f172a;
          border-radius: 16px;
          width: fit-content;
        }

        .wcu-big-stat-val {
          font-size: 2.2rem;
          font-weight: 800;
          color: #fff;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .wcu-big-stat-val span { color: #f87171; }

        .wcu-big-stat-label {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
          font-weight: 500;
          line-height: 1.4;
          max-width: 110px;
        }

        .wcu-divider-v {
          width: 1px;
          height: 36px;
          background: rgba(255,255,255,0.1);
        }

        /* ── Right: cards grid ── */
        .wcu-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.1rem;
        }

        @media (max-width: 480px) {
          .wcu-grid { grid-template-columns: 1fr; }
        }

        /* Card */
        .wcu-card {
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 20px;
          padding: 1.6rem 1.4rem;
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, background 0.28s ease;
          cursor: default;
          position: relative;
          overflow: hidden;

          opacity: 0;
          transform: translateY(24px);
        }

        .wcu-card.visible {
          animation: wcu-in 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
        }
        .wcu-card.visible:nth-child(2) { animation-delay: 0.1s; }
        .wcu-card.visible:nth-child(3) { animation-delay: 0.2s; }
        .wcu-card.visible:nth-child(4) { animation-delay: 0.3s; }

        @keyframes wcu-in {
          to { opacity: 1; transform: translateY(0); }
        }

        /* Hover glow */
        .wcu-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 20% 20%, rgba(220,38,38,0.07) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .wcu-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.08);
          border-color: #fecaca;
          background: #fff;
        }

        .wcu-card:hover::before { opacity: 1; }

        /* Icon */
        .wcu-icon-wrap {
          width: 52px; height: 52px;
          border-radius: 14px;
          background: #fee2e2;
          color: #dc2626;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 1rem;
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
          position: relative;
          z-index: 1;
        }

        .wcu-card:hover .wcu-icon-wrap {
          background: #dc2626;
          color: #fff;
          transform: rotate(-6deg) scale(1.08);
        }

        /* Mini stat pill */
        .wcu-mini-stat {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #0f172a;
          color: #fff;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 100px;
          margin-bottom: 0.6rem;
          letter-spacing: 0.04em;
          position: relative;
          z-index: 1;
        }

        .wcu-mini-stat-label {
          color: rgba(255,255,255,0.45);
          font-weight: 500;
        }

        .wcu-card-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.45rem;
          letter-spacing: -0.01em;
          position: relative;
          z-index: 1;
        }

        .wcu-card-desc {
          font-size: 0.8rem;
          color: #64748b;
          line-height: 1.65;
          margin: 0;
          position: relative;
          z-index: 1;
        }
      `}</style>

      <section className="wcu-root">
        <div className="wcu-inner">
          <div className="wcu-layout">
            {/* ── Left ── */}
            <div className="wcu-left">
              <div className="wcu-eyebrow">
                <span className="wcu-eyebrow-dot" />
                Our Advantage
              </div>
              <h2 className="wcu-h2">
                Why Choose <span>DriveNow?</span>
              </h2>
              <p className="wcu-desc">
                We're not just a car rental service — we're your travel partner.
                Built around transparency, reliability, and your comfort.
              </p>

              {/* Big stat block */}
              <div className="wcu-big-stat">
                <div>
                  <div className="wcu-big-stat-val">
                    50<span>K+</span>
                  </div>
                </div>
                <div className="wcu-divider-v" />
                <div className="wcu-big-stat-label">
                  Happy drivers and counting
                </div>
              </div>
            </div>

            {/* ── Right: 2×2 grid ── */}
            <div className="wcu-grid" ref={sectionRef}>
              {advantages.map(
                ({ Icon, title, description, stat, statLabel }, i) => (
                  <div
                    key={i}
                    className={`wcu-card ${inView ? "visible" : ""}`}
                  >
                    <div className="wcu-icon-wrap">
                      <Icon />
                    </div>
                    <div className="wcu-mini-stat">
                      {stat}{" "}
                      <span className="wcu-mini-stat-label">· {statLabel}</span>
                    </div>
                    <h3 className="wcu-card-title">{title}</h3>
                    <p className="wcu-card-desc">{description}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
