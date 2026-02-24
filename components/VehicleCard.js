"use client";

import { useState } from "react";

// ── Swiper imports (install: npm i swiper) ──────────────────────────
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// ── Icons (inline SVG — no react-icons needed) ───────────────────────
const IconUsers = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const IconCog = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
const IconBolt = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const IconStar = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="#f59e0b"
    stroke="#f59e0b"
    strokeWidth="1"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const IconClose = () => (
  <svg
    width="20"
    height="20"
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
const IconChevL = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const IconChevR = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const IconSpeed = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 2a10 10 0 0 1 7.38 16.75" />
    <path d="M12 2a10 10 0 0 0-7.38 16.75" />
    <line x1="12" y1="12" x2="15.5" y2="8" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);
const IconShield = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const IconMap = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
);

// ── Mock extra images per vehicle ─────────────────────────────────────
const EXTRA_IMAGES = [
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80",
  "https://images.unsplash.com/photo-1541348263662-e068662d82af?w=800&q=80",
];

// ── VehicleCard ───────────────────────────────────────────────────────
const VehicleCard = ({ vehicle = {} }) => {
  const [open, setOpen] = useState(false);
  const {
    name = "Vehicle",
    type = "Car",
    price = 0,
    image = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
    seats = 5,
    transmission = "Auto",
    fuel = "Petrol",
    badge = "",
    badgeColor = "",
    featured = false,
    rating = 4.8,
    reviews = 124,
    year = 2024,
    mileage = "Unlimited",
    description = "",
  } = vehicle;

  const badgeBg =
    badgeColor === "crimson"
      ? "#dc2626"
      : badgeColor === "green"
        ? "#16a34a"
        : "#0f172a";

  const allImages = [image, ...EXTRA_IMAGES].slice(0, 4);

  return (
    <>
      <style>{`
        .vc-root { font-family: var(--font-poppins), sans-serif; }

        /* ── Card ── */
        .vc-card {
          background: #fff;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
          border: 1px solid #f0f0f0;
        }
        .vc-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.12);
        }

        .vc-img-wrap {
          height: 200px;
          position: relative;
          overflow: hidden;
        }
        .vc-img-wrap img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .vc-card:hover .vc-img-wrap img {
          transform: scale(1.05);
        }

        .vc-badge {
          position: absolute;
          top: 12px; left: 12px;
          color: #fff;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 100px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .vc-overlay-hint {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 14px;
          color: #fff;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.03em;
          gap: 6px;
        }
        .vc-card:hover .vc-overlay-hint { opacity: 1; }

        .vc-body { padding: 1.1rem 1.25rem 1.25rem; }

        .vc-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; }

        .vc-name { font-size: 1rem; font-weight: 700; color: #0f172a; margin: 0; line-height: 1.2; }
        .vc-type { font-size: 0.78rem; color: #94a3b8; margin-top: 2px; }

        .vc-price-wrap { text-align: right; }
        .vc-price { font-size: 1.45rem; font-weight: 800; color: #dc2626; line-height: 1; }
        .vc-price-unit { font-size: 0.75rem; color: #94a3b8; }

        .vc-rating { display: flex; align-items: center; gap: 4px; margin-bottom: 0.75rem; }
        .vc-rating-val { font-size: 0.78rem; font-weight: 600; color: #0f172a; }
        .vc-rating-count { font-size: 0.72rem; color: #94a3b8; }

        .vc-specs {
          display: flex; gap: 0; 
          border-top: 1px solid #f1f5f9;
          padding-top: 0.75rem;
          margin-bottom: 0.85rem;
        }
        .vc-spec {
          display: flex; flex-direction: column; align-items: center;
          gap: 3px; flex: 1;
          font-size: 0.72rem; color: #64748b;
          border-right: 1px solid #f1f5f9;
          padding: 0 8px;
        }
        .vc-spec:last-child { border-right: none; }
        .vc-spec-icon { color: #94a3b8; }
        .vc-spec-val { font-weight: 600; color: #334155; font-size: 0.73rem; }

        .vc-btn {
          width: 100%;
          padding: 10px;
          border-radius: 12px;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 2px solid #dc2626;
          letter-spacing: 0.01em;
        }
        .vc-btn-featured {
          background: #dc2626;
          color: #fff;
          box-shadow: 0 4px 14px rgba(220,38,38,0.3);
        }
        .vc-btn-featured:hover {
          background: #b91c1c;
          box-shadow: 0 6px 20px rgba(220,38,38,0.45);
          transform: translateY(-1px);
        }
        .vc-btn-outline {
          background: transparent;
          color: #dc2626;
        }
        .vc-btn-outline:hover {
          background: #dc2626;
          color: #fff;
          transform: translateY(-1px);
        }

        /* ── Modal Overlay ── */
        .vc-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(8, 12, 26, 0.75);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: vc-fade-in 0.2s ease;
        }

        @keyframes vc-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .vc-modal {
          background: #fff;
          border-radius: 24px;
          width: 100%;
          max-width: 860px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 40px 100px rgba(0,0,0,0.4);
          animation: vc-slide-up 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
        }

        @keyframes vc-slide-up {
          from { opacity: 0; transform: translateY(30px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        .vc-modal-close {
          position: absolute;
          top: 16px; right: 16px;
          z-index: 10;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.9);
          border: 1px solid #e2e8f0;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .vc-modal-close:hover { background: #fee2e2; transform: rotate(90deg); }

        /* Swiper in modal */
        .vc-swiper-wrap {
          border-radius: 24px 24px 0 0;
          overflow: hidden;
          position: relative;
        }
        .vc-swiper-wrap .swiper { height: 300px; }
        @media (min-width: 640px) { .vc-swiper-wrap .swiper { height: 380px; } }

        .vc-swiper-wrap .swiper-slide img {
          width: 100%; height: 100%;
          object-fit: cover;
          display: block;
        }

        .vc-swiper-wrap .swiper-button-prev,
        .vc-swiper-wrap .swiper-button-next {
          display: none;
        }

        .vc-nav-btn {
          position: absolute;
          top: 50%; transform: translateY(-50%);
          z-index: 10;
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.9);
          border: none;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(0,0,0,0.15);
          transition: background 0.2s, transform 0.2s;
          color: #0f172a;
        }
        .vc-nav-btn:hover { background: #fff; transform: translateY(-50%) scale(1.08); }
        .vc-nav-prev { left: 12px; }
        .vc-nav-next { right: 12px; }

        .vc-swiper-wrap .swiper-pagination-bullet { background: #fff; opacity: 0.6; }
        .vc-swiper-wrap .swiper-pagination-bullet-active { opacity: 1; background: #dc2626; }

        /* Modal body */
        .vc-modal-body { padding: 1.5rem; }
        @media (min-width: 640px) { .vc-modal-body { padding: 2rem; } }

        .vc-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .vc-modal-name { font-size: 1.5rem; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.02em; }
        .vc-modal-type { font-size: 0.85rem; color: #64748b; margin-top: 4px; font-weight: 500; }

        .vc-modal-price { font-size: 2rem; font-weight: 800; color: #dc2626; line-height: 1; }
        .vc-modal-price-unit { font-size: 0.8rem; color: #94a3b8; font-weight: 500; }

        .vc-modal-rating { display: flex; align-items: center; gap: 5px; margin-bottom: 1.25rem; }

        .vc-modal-desc {
          font-size: 0.88rem;
          color: #475569;
          line-height: 1.7;
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid #f1f5f9;
        }

        /* Detail specs grid */
        .vc-detail-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        @media (min-width: 480px) {
          .vc-detail-grid { grid-template-columns: repeat(3, 1fr); }
        }

        .vc-detail-item {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .vc-detail-label { font-size: 0.67rem; text-transform: uppercase; letter-spacing: 0.07em; color: #94a3b8; font-weight: 600; }
        .vc-detail-val { font-size: 0.9rem; font-weight: 700; color: #0f172a; }
        .vc-detail-icon { color: #dc2626; margin-bottom: 2px; }

        .vc-modal-actions {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .vc-modal-btn-primary {
          flex: 1;
          min-width: 140px;
          padding: 13px 20px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          border: none;
          border-radius: 14px;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(220,38,38,0.35);
          transition: transform 0.18s, box-shadow 0.18s;
          letter-spacing: 0.01em;
        }
        .vc-modal-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(220,38,38,0.5);
        }

        .vc-modal-btn-secondary {
          padding: 13px 20px;
          background: #f8fafc;
          color: #0f172a;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: background 0.18s, border-color 0.18s;
        }
        .vc-modal-btn-secondary:hover { background: #f1f5f9; border-color: #cbd5e1; }
      `}</style>

      {/* ── Card ─────────────────────────────────────────────────── */}
      <div className="vc-root vc-card" onClick={() => setOpen(true)}>
        <div className="vc-img-wrap">
          <img src={image} alt={name} loading="lazy" />
          {badge && (
            <span className="vc-badge" style={{ background: badgeBg }}>
              {badge}
            </span>
          )}
          <div className="vc-overlay-hint">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            View Details
          </div>
        </div>

        <div className="vc-body">
          <div className="vc-header">
            <div>
              <h3 className="vc-name">{name}</h3>
              <p className="vc-type">
                {type} · {year}
              </p>
            </div>
            <div className="vc-price-wrap">
              <div className="vc-price">${price}</div>
              <div className="vc-price-unit">/day</div>
            </div>
          </div>

          <div className="vc-rating">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                style={{ opacity: i < Math.floor(rating) ? 1 : 0.3 }}
              >
                <IconStar />
              </span>
            ))}
            <span className="vc-rating-val">{rating}</span>
            <span className="vc-rating-count">({reviews})</span>
          </div>

          <div className="vc-specs">
            <div className="vc-spec">
              <span className="vc-spec-icon">
                <IconUsers />
              </span>
              <span className="vc-spec-val">{seats}</span>
              <span>Seats</span>
            </div>
            <div className="vc-spec">
              <span className="vc-spec-icon">
                <IconCog />
              </span>
              <span className="vc-spec-val">{transmission}</span>
              <span>Trans.</span>
            </div>
            <div className="vc-spec">
              <span className="vc-spec-icon">
                <IconBolt />
              </span>
              <span className="vc-spec-val">{fuel}</span>
              <span>Fuel</span>
            </div>
          </div>

          <button
            className={`vc-btn ${featured ? "vc-btn-featured" : "vc-btn-outline"}`}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
          >
            Rent Now
          </button>
        </div>
      </div>

      {/* ── Modal ────────────────────────────────────────────────── */}
      {open && (
        <div
          className="vc-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="vc-modal vc-root">
            {/* Close */}
            <button
              className="vc-modal-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <IconClose />
            </button>

            {/* Swiper */}
            <div className="vc-swiper-wrap">
              <Swiper
                modules={[Navigation, Pagination, Keyboard]}
                pagination={{ clickable: true }}
                keyboard={{ enabled: true }}
                loop
                navigation={{ prevEl: ".vc-nav-prev", nextEl: ".vc-nav-next" }}
              >
                {allImages.map((src, i) => (
                  <SwiperSlide key={i}>
                    <img src={src} alt={`${name} view ${i + 1}`} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <button className="vc-nav-btn vc-nav-prev">
                <IconChevL />
              </button>
              <button className="vc-nav-btn vc-nav-next">
                <IconChevR />
              </button>
            </div>

            {/* Body */}
            <div className="vc-modal-body">
              {/* Header */}
              <div className="vc-modal-header">
                <div>
                  <h2 className="vc-modal-name">{name}</h2>
                  <p className="vc-modal-type">
                    {type} · {year}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="vc-modal-price">${price}</div>
                  <div className="vc-modal-price-unit">per day</div>
                </div>
              </div>

              {/* Rating */}
              <div className="vc-modal-rating">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    style={{ opacity: i < Math.floor(rating) ? 1 : 0.3 }}
                  >
                    <IconStar />
                  </span>
                ))}
                <span
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "#0f172a",
                    marginLeft: 4,
                  }}
                >
                  {rating}
                </span>
                <span style={{ fontSize: "0.78rem", color: "#94a3b8" }}>
                  ({reviews} reviews)
                </span>
              </div>

              {/* Description */}
              <p className="vc-modal-desc">
                {description ||
                  `The ${name} offers an exceptional driving experience with a perfect blend of performance and comfort. Ideal for both city driving and long road trips, it comes fully loaded with modern amenities to make every journey memorable.`}
              </p>

              {/* Detail grid */}
              <div className="vc-detail-grid">
                {[
                  {
                    icon: <IconUsers />,
                    label: "Passengers",
                    val: `${seats} Seats`,
                  },
                  {
                    icon: <IconCog />,
                    label: "Transmission",
                    val: transmission,
                  },
                  { icon: <IconBolt />, label: "Fuel Type", val: fuel },
                  { icon: <IconSpeed />, label: "Year", val: year },
                  { icon: <IconMap />, label: "Mileage", val: mileage },
                  { icon: <IconShield />, label: "Insurance", val: "Included" },
                ].map(({ icon, label, val }) => (
                  <div className="vc-detail-item" key={label}>
                    <span className="vc-detail-icon">{icon}</span>
                    <span className="vc-detail-label">{label}</span>
                    <span className="vc-detail-val">{val}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="vc-modal-actions">
                <button className="vc-modal-btn-primary">
                  Book Now — ${price}/day
                </button>
                <button
                  className="vc-modal-btn-secondary"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VehicleCard;
