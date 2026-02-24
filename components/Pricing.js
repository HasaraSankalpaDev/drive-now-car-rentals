"use client";

import { useEffect, useRef, useState } from "react";

const IconCheck = () => (
  <svg
    width="14"
    height="14"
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

const IconX = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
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

const plans = [
  {
    name: "Economy",
    price: 39,
    description: "Perfect for budget-conscious travelers",
    features: [
      { text: "Economy & compact cars", included: true },
      { text: "200 km/day included", included: true },
      { text: "Basic insurance", included: true },
      { text: "Roadside assistance", included: false },
      { text: "GPS navigation", included: false },
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    name: "Standard",
    price: 79,
    description: "For most travelers seeking comfort",
    features: [
      { text: "Sedans & SUVs", included: true },
      { text: "Unlimited kilometers", included: true },
      { text: "Full insurance coverage", included: true },
      { text: "24/7 roadside assistance", included: true },
      { text: "GPS navigation included", included: true },
    ],
    buttonText: "Book Standard",
    popular: true,
  },
  {
    name: "Premium",
    price: 149,
    description: "The ultimate luxury experience",
    features: [
      { text: "Luxury & sport cars", included: true },
      { text: "Unlimited kilometers", included: true },
      { text: "Zero deductible insurance", included: true },
      { text: "Priority roadside assistance", included: true },
      { text: "Chauffeur delivery option", included: true },
    ],
    buttonText: "Go Premium",
    popular: false,
  },
];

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
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const Pricing = () => {
  const [sectionRef, inView] = useInView();
  const [billing, setBilling] = useState("daily"); // daily | weekly

  const getPrice = (base) =>
    billing === "weekly" ? Math.round(base * 6.5) : base;

  return (
    <>
      <style>{`
        .pr-root {
          font-family: var(--font-poppins), sans-serif;
          background: #f8fafc;
          padding: 6rem 1.5rem;
        }

        .pr-inner {
          max-width: 1100px;
          margin: 0 auto;
        }

        /* Header */
        .pr-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .pr-eyebrow {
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

        .pr-eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #dc2626;
        }

        .pr-h2 {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 0.75rem;
          letter-spacing: -0.025em;
          line-height: 1.1;
        }

        .pr-h2 span { color: #dc2626; }

        .pr-sub {
          color: #64748b;
          font-size: 0.95rem;
          line-height: 1.7;
          max-width: 400px;
          margin: 0 auto 1.75rem;
        }

        /* Toggle */
        .pr-toggle {
          display: inline-flex;
          align-items: center;
          background: #e2e8f0;
          border-radius: 100px;
          padding: 4px;
          gap: 2px;
        }

        .pr-toggle-btn {
          font-family: var(--font-poppins), sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 7px 18px;
          border-radius: 100px;
          border: none;
          cursor: pointer;
          transition: background 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
          background: transparent;
          color: #64748b;
        }

        .pr-toggle-btn.active {
          background: #fff;
          color: #0f172a;
          box-shadow: 0 1px 6px rgba(0,0,0,0.1);
        }

        .pr-save-badge {
          display: inline-flex;
          align-items: center;
          background: #dcfce7;
          color: #16a34a;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 100px;
          margin-left: 6px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        /* Grid */
        .pr-grid {
          display: grid;
          gap: 1.5rem;
          align-items: stretch;
        }

        @media (min-width: 768px) {
          .pr-grid {
            grid-template-columns: repeat(3, 1fr);
            align-items: center;
          }
        }

        /* Card */
        .pr-card {
          position: relative;
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 22px;
          padding: 2rem 1.75rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          display: flex;
          flex-direction: column;

          opacity: 0;
          transform: translateY(30px);
        }

        .pr-card.visible {
          animation: pr-card-in 0.5s cubic-bezier(0.34, 1.3, 0.64, 1) forwards;
        }
        .pr-card.visible:nth-child(2) { animation-delay: 0.12s; }
        .pr-card.visible:nth-child(3) { animation-delay: 0.24s; }

        @keyframes pr-card-in {
          to { opacity: 1; transform: translateY(0); }
        }

        .pr-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.08);
          border-color: #fecaca;
        }

        /* Popular card */
        .pr-card.popular {
          background: linear-gradient(155deg, #0f172a 0%, #1e293b 100%);
          border-color: transparent;
          box-shadow: 0 20px 60px rgba(15,23,42,0.3);
          transform: scale(1.03);
          z-index: 2;
        }

        @media (min-width: 768px) {
          .pr-card.popular {
            transform: scale(1.04);
          }
        }

        .pr-card.popular:hover {
          transform: scale(1.04) translateY(-5px);
          box-shadow: 0 30px 70px rgba(15,23,42,0.35);
          border-color: transparent;
        }

        /* Popular badge */
        .pr-popular-badge {
          position: absolute;
          top: -14px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 16px;
          border-radius: 100px;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(220,38,38,0.4);
        }

        /* Card header */
        .pr-card-name {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #94a3b8;
          margin-bottom: 0.75rem;
        }
        .pr-card.popular .pr-card-name { color: rgba(255,255,255,0.45); }

        .pr-card-price-row {
          display: flex;
          align-items: flex-end;
          gap: 4px;
          margin-bottom: 0.4rem;
        }

        .pr-card-price {
          font-size: 3rem;
          font-weight: 800;
          color: #0f172a;
          line-height: 1;
          letter-spacing: -0.03em;
          transition: all 0.25s ease;
        }
        .pr-card.popular .pr-card-price { color: #fff; }

        .pr-card-per {
          font-size: 0.85rem;
          color: #94a3b8;
          margin-bottom: 6px;
          font-weight: 500;
        }
        .pr-card.popular .pr-card-per { color: rgba(255,255,255,0.4); }

        .pr-card-desc {
          font-size: 0.82rem;
          color: #64748b;
          margin: 0 0 1.5rem;
          line-height: 1.55;
        }
        .pr-card.popular .pr-card-desc { color: rgba(255,255,255,0.5); }

        /* Divider */
        .pr-divider {
          height: 1px;
          background: #f1f5f9;
          margin-bottom: 1.25rem;
        }
        .pr-card.popular .pr-divider { background: rgba(255,255,255,0.1); }

        /* Feature list */
        .pr-features {
          list-style: none;
          padding: 0;
          margin: 0 0 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          flex: 1;
        }

        .pr-feature {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          color: #475569;
        }
        .pr-card.popular .pr-feature { color: rgba(255,255,255,0.75); }
        .pr-feature.excluded { color: #cbd5e1; }
        .pr-card.popular .pr-feature.excluded { color: rgba(255,255,255,0.25); }

        .pr-feature-icon {
          width: 22px; height: 22px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .pr-feature-icon.yes {
          background: #dcfce7;
          color: #16a34a;
        }
        .pr-card.popular .pr-feature-icon.yes {
          background: rgba(220,38,38,0.2);
          color: #f87171;
        }

        .pr-feature-icon.no {
          background: #f1f5f9;
          color: #cbd5e1;
        }
        .pr-card.popular .pr-feature-icon.no {
          background: rgba(255,255,255,0.05);
          color: rgba(255,255,255,0.2);
        }

        /* Button */
        .pr-btn {
          width: 100%;
          padding: 13px;
          border-radius: 14px;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.875rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.22s ease;
          letter-spacing: 0.01em;
        }

        .pr-btn-outline {
          background: transparent;
          border: 1.5px solid #e2e8f0;
          color: #0f172a;
        }
        .pr-btn-outline:hover {
          border-color: #dc2626;
          color: #dc2626;
          background: #fff5f5;
          transform: translateY(-1px);
        }

        .pr-btn-solid {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          border: none;
          color: #fff;
          box-shadow: 0 6px 20px rgba(220,38,38,0.4);
        }
        .pr-btn-solid:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(220,38,38,0.55);
          filter: brightness(1.05);
        }

        /* Bottom note */
        .pr-note {
          text-align: center;
          margin-top: 2.5rem;
          font-size: 0.82rem;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }
      `}</style>

      <section id="pricing" className="pr-root">
        <div className="pr-inner" ref={sectionRef}>
          {/* Header */}
          <div className="pr-header">
            <div className="pr-eyebrow">
              <span className="pr-eyebrow-dot" />
              Transparent Plans
            </div>
            <h2 className="pr-h2">
              Simple <span>Pricing</span>
            </h2>
            <p className="pr-sub">
              Choose the plan that fits your journey. No surprises, no hidden
              charges.
            </p>

            {/* Billing toggle */}
            <div className="pr-toggle">
              <button
                className={`pr-toggle-btn ${billing === "daily" ? "active" : ""}`}
                onClick={() => setBilling("daily")}
              >
                Daily
              </button>
              <button
                className={`pr-toggle-btn ${billing === "weekly" ? "active" : ""}`}
                onClick={() => setBilling("weekly")}
              >
                Weekly
                <span className="pr-save-badge">Save 35%</span>
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="pr-grid">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`pr-card ${plan.popular ? "popular" : ""} ${inView ? "visible" : ""}`}
              >
                {plan.popular && (
                  <div className="pr-popular-badge">⭐ Most Popular</div>
                )}

                <div className="pr-card-name">{plan.name}</div>

                <div className="pr-card-price-row">
                  <span className="pr-card-price">${getPrice(plan.price)}</span>
                  <span className="pr-card-per">
                    /{billing === "weekly" ? "week" : "day"}
                  </span>
                </div>

                <p className="pr-card-desc">{plan.description}</p>

                <div className="pr-divider" />

                <ul className="pr-features">
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      className={`pr-feature ${!f.included ? "excluded" : ""}`}
                    >
                      <span
                        className={`pr-feature-icon ${f.included ? "yes" : "no"}`}
                      >
                        {f.included ? <IconCheck /> : <IconX />}
                      </span>
                      {f.text}
                    </li>
                  ))}
                </ul>

                <button
                  className={`pr-btn ${plan.popular ? "pr-btn-solid" : "pr-btn-outline"}`}
                >
                  {plan.buttonText}
                  <IconArrow />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <p className="pr-note">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            All plans include free cancellation up to 24 hours before pickup. No
            credit card required.
          </p>
        </div>
      </section>
    </>
  );
};

export default Pricing;
