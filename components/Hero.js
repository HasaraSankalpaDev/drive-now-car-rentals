"use client";

const Hero = () => {
  return (
    <>
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
        }

        .hero-section {
          font-family: var(--font-poppins), sans-serif;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 80px;
          position: relative;
          overflow-x: hidden;
          background: #0a0f1e;
          width: 100%;
        }

        .hero-bg-img {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(135deg, rgba(8,12,26,0.92) 0%, rgba(8,12,26,0.65) 60%, rgba(8,12,26,0.85) 100%),
            url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80');
          background-size: cover;
          background-position: center 40%;
          z-index: 0;
        }

        .hero-grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
          z-index: 1;
        }

        .hero-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(220,38,38,0.12) 0%, transparent 70%);
          top: -100px;
          right: -100px;
          z-index: 1;
          pointer-events: none;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 1280px;
          margin: 0 auto;
          padding: 5rem 1.25rem;
          width: 100%;
        }

        @media (min-width: 640px) {
          .hero-content {
            padding: 5rem 1.5rem;
          }
        }

        .hero-grid {
          display: grid;
          gap: 2.5rem;
          align-items: center;
          width: 100%;
        }

        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }
        }

        /* Badge */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(10px);
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 0.78rem;
          color: rgba(255,255,255,0.75);
          margin-bottom: 1.5rem;
          width: fit-content;
          letter-spacing: 0.02em;
        }

        .badge-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px rgba(74,222,128,0.7);
          animation: pulse-dot 2s infinite;
          flex-shrink: 0;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.85); }
        }

        .hero-h1 {
          font-size: clamp(2.2rem, 8vw, 4.2rem);
          font-weight: 800;
          line-height: 1.08;
          color: #ffffff;
          margin: 0 0 1.25rem;
          letter-spacing: -0.02em;
        }

        .hero-h1 .accent {
          color: #ef4444;
          position: relative;
          display: inline-block;
        }

        .hero-h1 .accent::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #ef4444, #f97316);
          border-radius: 2px;
          opacity: 0.6;
        }

        .hero-desc {
          color: rgba(255,255,255,0.6);
          font-size: 1rem;
          line-height: 1.75;
          margin-bottom: 2rem;
          max-width: 420px;
          font-weight: 400;
        }

        .hero-checks {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem 1.5rem;
          margin-bottom: 2.5rem;
        }

        .check-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: rgba(255,255,255,0.65);
          font-weight: 500;
        }

        .check-icon {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: rgba(239,68,68,0.2);
          border: 1px solid rgba(239,68,68,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .hero-stats {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }

        .stat-item { text-align: left; }

        .stat-value {
          font-size: 1.4rem;
          font-weight: 700;
          color: #fff;
          line-height: 1;
          margin-bottom: 2px;
        }

        .stat-label {
          font-size: 0.7rem;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 500;
        }

        .stat-divider {
          width: 1px;
          height: 36px;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }

        /* ---- Booking Card ---- */
        .booking-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 1.5rem;
          box-shadow: 0 25px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08);
          width: 100%;
          min-width: 0;
        }

        @media (min-width: 480px) {
          .booking-card {
            padding: 2rem;
          }
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 1.25rem;
          letter-spacing: -0.01em;
        }

        .form-group {
          margin-bottom: 0.9rem;
          width: 100%;
          min-width: 0;
        }

        .form-label {
          display: block;
          font-size: 0.67rem;
          font-weight: 600;
          color: rgba(255,255,255,0.45);
          text-transform: uppercase;
          letter-spacing: 0.09em;
          margin-bottom: 5px;
        }

        .input-wrap {
          position: relative;
          width: 100%;
        }

        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255,255,255,0.35);
          pointer-events: none;
          line-height: 0;
        }

        .form-input {
          width: 100%;
          min-width: 0;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          color: #fff;
          border-radius: 12px;
          padding: 11px 12px;
          font-size: 0.85rem;
          font-family: var(--font-poppins), sans-serif;
          transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
          outline: none;
          box-sizing: border-box;
          display: block;
        }

        .form-input.has-icon {
          padding-left: 36px;
        }

        .form-input::placeholder {
          color: rgba(255,255,255,0.3);
        }

        .form-input:focus {
          border-color: rgba(239,68,68,0.6);
          background: rgba(255,255,255,0.1);
          box-shadow: 0 0 0 3px rgba(239,68,68,0.1);
        }

        .form-input option {
          background: #1e2535;
          color: #fff;
        }

        /* Date grid — stacks on very small screens */
        .date-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.65rem;
          width: 100%;
          min-width: 0;
        }

        @media (max-width: 359px) {
          .date-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Date input fix — prevent overflow from calendar icon */
        input[type="date"].form-input {
          padding-right: 8px;
        }

        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.5);
          cursor: pointer;
          width: 14px;
          opacity: 0.6;
        }

        /* Search button */
        .search-btn {
          width: 100%;
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          color: #fff;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 13px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 0.4rem;
          transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
          letter-spacing: 0.01em;
          box-shadow: 0 6px 20px rgba(220,38,38,0.35);
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        .search-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%);
        }

        .search-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(220,38,38,0.5);
          filter: brightness(1.05);
        }

        .search-btn:active { transform: translateY(0); }

        /* Card footer */
        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1.1rem;
          padding-top: 1.1rem;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .trust-item {
          text-align: center;
          flex: 1;
          min-width: 0;
        }

        .trust-value {
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          line-height: 1.1;
          white-space: nowrap;
        }

        .trust-label {
          font-size: 0.62rem;
          color: rgba(255,255,255,0.4);
          margin-top: 2px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
          white-space: nowrap;
        }

        .trust-divider {
          width: 1px;
          height: 32px;
          background: rgba(255,255,255,0.08);
          flex-shrink: 0;
        }
      `}</style>

      <section id="home" className="hero-section">
        <div className="hero-bg-img" />
        <div className="hero-grid-overlay" />
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="hero-grid">
            {/* ── Left: Hero Text ── */}
            <div>
              <div className="hero-badge">
                <span className="badge-dot" />
                500+ Vehicles Available Now
              </div>

              <h1 className="hero-h1">
                Rent Your <br />
                <span className="accent">Perfect Car</span>
                <br />
                Today
              </h1>

              <p className="hero-desc">
                Experience the freedom of the open road with our premium fleet.
                Transparent pricing, no hidden fees — just great drives.
              </p>

              <div className="hero-checks">
                {["Free Cancellation", "No Hidden Fees", "24/7 Support"].map(
                  (item) => (
                    <div className="check-item" key={item}>
                      <div className="check-icon">
                        <svg
                          width="9"
                          height="9"
                          viewBox="0 0 10 10"
                          fill="none"
                        >
                          <path
                            d="M2 5l2.5 2.5L8 3"
                            stroke="#ef4444"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      {item}
                    </div>
                  ),
                )}
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-value">4.9 ★</div>
                  <div className="stat-label">Rating</div>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <div className="stat-value">50K+</div>
                  <div className="stat-label">Happy Clients</div>
                </div>
                <div className="stat-divider" />
                <div className="stat-item">
                  <div className="stat-value">500+</div>
                  <div className="stat-label">Fleet Size</div>
                </div>
              </div>
            </div>

            {/* ── Right: Booking Card ── */}
            <div id="booking" className="booking-card">
              <div className="card-title">Search Available Cars</div>

              <div className="form-group">
                <label className="form-label">Pick-up Location</label>
                <div className="input-wrap">
                  <span className="input-icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="City, Airport, or Address"
                    className="form-input has-icon"
                  />
                </div>
              </div>

              <div className="date-grid form-group">
                <div>
                  <label className="form-label">Pick-up Date</label>
                  <input type="date" className="form-input" />
                </div>
                <div>
                  <label className="form-label">Return Date</label>
                  <input type="date" className="form-input" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Car Type</label>
                <select
                  className="form-input"
                  style={{ appearance: "none", cursor: "pointer" }}
                >
                  <option value="">All Types</option>
                  <option value="economy">Economy</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="luxury">Luxury</option>
                  <option value="van">Van</option>
                </select>
              </div>

              <button className="search-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 21l-4.35-4.35M17 11A6 6 0 111 11a6 6 0 0116 0z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                Search Available Cars
              </button>

              <div className="card-footer">
                <div className="trust-item">
                  <div className="trust-value">4.9 ★</div>
                  <div className="trust-label">Rating</div>
                </div>
                <div className="trust-divider" />
                <div className="trust-item">
                  <div className="trust-value">50K+</div>
                  <div className="trust-label">Happy Clients</div>
                </div>
                <div className="trust-divider" />
                <div className="trust-item">
                  <div className="trust-value">500+</div>
                  <div className="trust-label">Fleet Size</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
