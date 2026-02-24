"use client";

import { useState, useEffect } from "react";

const IconArrowUp = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setIsVisible(scrollY > 400);
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // SVG circle progress ring
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      <style>{`
        .btt-btn {
          position: fixed;
          bottom: 1.75rem;
          right: 1.75rem;
          z-index: 50;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          background: none;
           border-radius: 100% !important;
          padding: 0;
          transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.34, 1.4, 0.64, 1);
        }

        .btt-btn.hidden {
          opacity: 0;
          transform: translateY(16px) scale(0.85);
          pointer-events: none;
        }

        .btt-btn.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        /* Outer progress ring SVG */
        .btt-ring {
          position: absolute;
          inset: 0;
          transform: rotate(-90deg);
        }

        .btt-ring-track {
          fill: none;
          stroke: rgba(220, 38, 38, 0.15);
          stroke-width: 2.5;
        }

        .btt-ring-progress {
          fill: none;
          stroke: url(#btt-gradient);
          stroke-width: 2.5;
          stroke-linecap: round;
           border-radius: 100% !important;
          transition: stroke-dashoffset 0.15s ease;
        }

        /* Inner circle */
        .btt-inner {
          position: relative;
          z-index: 1;
          width: 38px;
          height: 38px;
          border-radius: 100% !important;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 20px rgba(220, 38, 38, 0.45);
          transition: box-shadow 0.25s ease, filter 0.25s ease, transform 0.25s ease;
        }

        .btt-btn:hover .btt-inner {
          box-shadow: 0 10px 28px rgba(220, 38, 38, 0.6);
          filter: brightness(1.08);
          transform: scale(1.06);
        }

        .btt-btn:active .btt-inner {
          transform: scale(0.96);
        }
      `}</style>

      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`btt-btn ${isVisible ? "visible" : "hidden"}`}
      >
        {/* Progress ring */}
        <svg className="btt-ring" viewBox="0 0 52 52">
          <defs>
            <linearGradient
              id="btt-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#b91c1c" />
            </linearGradient>
          </defs>
          <circle className="btt-ring-track" cx="26" cy="26" r={radius} />
          <circle
            className="btt-ring-progress"
            cx="26"
            cy="26"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        {/* Icon */}
        <div className="btt-inner">
          <IconArrowUp />
        </div>
      </button>
    </>
  );
};

export default BackToTop;
