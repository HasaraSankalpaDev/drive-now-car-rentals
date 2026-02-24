"use client";

import { useEffect, useRef, useState } from "react";

const IconCar = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 17H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1l3-5h10l3 5h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
    <circle cx="7.5" cy="17.5" r="2.5" />
    <circle cx="16.5" cy="17.5" r="2.5" />
  </svg>
);

const IconArrow = () => (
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
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

function useInView() {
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
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const CTAStrip = () => {
  const [ref, inView] = useInView();

  return (
    <>
      <style>{`
        .cta-root {
          font-family: var(--font-poppins), sans-serif;
          background: #f8fafc;
          padding: 0 1.5rem 6rem;
        }

        .cta-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* Main card */
        .cta-card {
          position: relative;
          background: linear-gradient(155deg, #0f172a 0%, #1e293b 100%);
          border-radius: 28px;
          padding: 5rem 3rem;
          text-align: center;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(15, 23, 42, 0.3);

          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.2, 0.64, 1);
        }

        .cta-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Decorative blobs inside card */
        .cta-blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .cta-blob-1 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.18) 0%, transparent 65%);
          top: -120px;
          right: -80px;
        }

        .cta-blob-2 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.1) 0%, transparent 65%);
          bottom: -80px;
          left: -60px;
        }

        /* Decorative grid lines */
        .cta-grid-lines {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
        }

        /* Eyebrow */
        .cta-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid rgba(220, 38, 38, 0.3);
          color: #f87171;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 100px;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .cta-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #f87171;
          animation: cta-pulse 2s ease-in-out infinite;
        }

        @keyframes cta-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        /* Heading */
        .cta-h2 {
          font-size: clamp(2rem, 4.5vw, 3.5rem);
          font-weight: 800;
          color: #fff;
          margin: 0 0 1rem;
          letter-spacing: -0.03em;
          line-height: 1.1;
          position: relative;
          z-index: 1;
        }

        .cta-h2 span {
          color: #dc2626;
          position: relative;
          display: inline-block;
        }

        /* Underline accent on span */
        .cta-h2 span::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #dc2626, #b91c1c);
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.6s ease 0.4s;
        }

        .cta-card.visible .cta-h2 span::after {
          transform: scaleX(1);
        }

        /* Sub text */
        .cta-sub {
          color: rgba(255, 255, 255, 0.55);
          font-size: 1rem;
          line-height: 1.7;
          max-width: 480px;
          margin: 0 auto 2.5rem;
          position: relative;
          z-index: 1;
        }

        /* Stats row */
        .cta-stats {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
          position: relative;
          z-index: 1;
        }

        .cta-stat {
          padding: 0 2rem;
          border-right: 1px solid rgba(255,255,255,0.1);
        }

        .cta-stat:last-child {
          border-right: none;
        }

        .cta-stat-val {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.03em;
          line-height: 1;
          margin-bottom: 3px;
        }

        .cta-stat-label {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.4);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        /* Button group */
        .cta-buttons {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }

        /* Primary button */
        .cta-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 15px 32px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
          box-shadow: 0 8px 28px rgba(220, 38, 38, 0.5);
          letter-spacing: 0.01em;
        }

        .cta-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 36px rgba(220, 38, 38, 0.65);
          filter: brightness(1.08);
        }

        .cta-btn-primary:active {
          transform: translateY(-1px);
        }

        /* Secondary button */
        .cta-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: rgba(255,255,255,0.7);
          font-family: var(--font-poppins), sans-serif;
          font-weight: 600;
          font-size: 0.88rem;
          padding: 15px 24px;
          border-radius: 14px;
          border: 1.5px solid rgba(255,255,255,0.12);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
          letter-spacing: 0.01em;
        }

        .cta-btn-secondary:hover {
          border-color: rgba(255,255,255,0.3);
          color: #fff;
          background: rgba(255,255,255,0.05);
          transform: translateY(-2px);
        }

        /* Corner decorations */
        .cta-corner {
          position: absolute;
          width: 80px;
          height: 80px;
          pointer-events: none;
          opacity: 0.12;
        }

        .cta-corner-tl {
          top: 24px;
          left: 24px;
          border-top: 2px solid #dc2626;
          border-left: 2px solid #dc2626;
          border-radius: 4px 0 0 0;
        }

        .cta-corner-br {
          bottom: 24px;
          right: 24px;
          border-bottom: 2px solid #dc2626;
          border-right: 2px solid #dc2626;
          border-radius: 0 0 4px 0;
          opacity: 0.08;
        }

        @media (max-width: 600px) {
          .cta-card { padding: 3.5rem 1.75rem; }
          .cta-stat { padding: 0 1rem; }
          .cta-stat-val { font-size: 1.2rem; }
        }
      `}</style>

      <section id="cta" className="cta-root">
        <div className="cta-inner">
          <div className={`cta-card ${inView ? "visible" : ""}`} ref={ref}>
            {/* Decorative layers */}
            <div className="cta-blob cta-blob-1" />
            <div className="cta-blob cta-blob-2" />
            <div className="cta-grid-lines" />
            <div className="cta-corner cta-corner-tl" />
            <div className="cta-corner cta-corner-br" />

            {/* Eyebrow */}
            <div className="cta-eyebrow">
              <span className="cta-eyebrow-dot" />
              Start Your Journey
            </div>

            {/* Heading */}
            <h2 className="cta-h2">
              Ready to Hit the <span>Road?</span>
            </h2>

            {/* Sub */}
            <p className="cta-sub">
              Join over 50,000 satisfied customers. Book your perfect car today
              and make every journey unforgettable.
            </p>

            {/* Stats */}
            <div className="cta-stats">
              {[
                { val: "50K+", label: "Happy Drivers" },
                { val: "4.9★", label: "Avg. Rating" },
                { val: "200+", label: "Vehicles" },
                { val: "24/7", label: "Support" },
              ].map(({ val, label }) => (
                <div key={label} className="cta-stat">
                  <span className="cta-stat-val">{val}</span>
                  <span className="cta-stat-label">{label}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="cta-buttons">
              <a href="#booking" className="cta-btn-primary">
                <IconCar />
                Book Your Car Now
                <IconArrow />
              </a>
              <a href="#pricing" className="cta-btn-secondary">
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTAStrip;
