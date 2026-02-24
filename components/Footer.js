"use client";

// SVG Icons — no external deps, matching site icon style
const IconCar = () => (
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
    <path d="M5 17H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1l3-5h10l3 5h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
    <circle cx="7.5" cy="17.5" r="2.5" />
    <circle cx="16.5" cy="17.5" r="2.5" />
  </svg>
);

const IconFacebook = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const IconTwitter = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const IconInstagram = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconTiktok = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.13a8.16 8.16 0 0 0 4.77 1.52V7.21a4.85 4.85 0 0 1-1-.52z" />
  </svg>
);

const IconMapPin = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const IconPhone = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.42 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2z" />
  </svg>
);

const IconMail = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 7l-10 7L2 7" />
  </svg>
);

const IconExternalLink = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const IconCode = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

// ─── Data ───────────────────────────────────────────────────────────────────

const socialLinks = [
  { Icon: IconFacebook, href: "#", label: "Facebook" },
  { Icon: IconTwitter, href: "#", label: "Twitter" },
  { Icon: IconInstagram, href: "#", label: "Instagram" },
  { Icon: IconTiktok, href: "#", label: "TikTok" },
];

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#vehicles", label: "Our Fleet" },
  { href: "#pricing", label: "Pricing Plans" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#contact", label: "Contact" },
];

const carTypes = [
  { href: "#", label: "Economy Cars" },
  { href: "#", label: "Sedans" },
  { href: "#", label: "SUVs & 4x4" },
  { href: "#", label: "Luxury Cars" },
  { href: "#", label: "Vans & Minivans" },
];

const contactItems = [
  { Icon: IconMapPin, text: "1234 Motor Blvd, Los Angeles, CA" },
  { Icon: IconPhone, text: "+1 (800) 374-8366" },
  { Icon: IconMail, text: "hello@drivenow.com" },
];

const legalLinks = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Cookie Policy" },
];

// ─── Component ───────────────────────────────────────────────────────────────

const Footer = () => {
  return (
    <>
      <style>{`
        .ft-root {
          font-family: var(--font-poppins), sans-serif;
          background: linear-gradient(175deg, #0f172a 0%, #0a1020 100%);
          color: #fff;
          position: relative;
          overflow: hidden;
        }

        /* Top red accent line */
        .ft-top-line {
          height: 3px;
          background: linear-gradient(90deg, transparent, #dc2626 30%, #b91c1c 70%, transparent);
        }

        /* Decorative bg */
        .ft-blob {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .ft-blob-1 {
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(220,38,38,0.06) 0%, transparent 65%);
          top: -150px; right: -100px;
        }
        .ft-blob-2 {
          width: 350px; height: 350px;
          background: radial-gradient(circle, rgba(220,38,38,0.04) 0%, transparent 65%);
          bottom: -80px; left: -60px;
        }
        .ft-grid-lines {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .ft-main {
          max-width: 1100px;
          margin: 0 auto;
          padding: 4rem 1.5rem 0;
          position: relative;
          z-index: 1;
        }

        /* ── Top grid ── */
        .ft-grid {
          display: grid;
          gap: 2.5rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        @media (min-width: 640px) {
          .ft-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .ft-grid { grid-template-columns: 1.6fr 1fr 1fr 1fr; }
        }

        /* Brand col */
        .ft-brand-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 1.1rem;
          text-decoration: none;
        }

        .ft-brand-icon {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          box-shadow: 0 4px 14px rgba(220,38,38,0.4);
          flex-shrink: 0;
        }

        .ft-brand-name {
          font-size: 1.2rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.02em;
        }

        .ft-brand-name span { color: #f87171; }

        .ft-brand-desc {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.7;
          margin-bottom: 1.4rem;
        }

        /* Socials */
        .ft-socials {
          display: flex;
          gap: 8px;
        }

        .ft-social-btn {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.5);
          display: flex; align-items: center; justify-content: center;
          text-decoration: none;
          transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease, transform 0.22s ease;
        }

        .ft-social-btn:hover {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          color: #fff;
          border-color: transparent;
          transform: translateY(-3px);
        }

        /* Column headings */
        .ft-col-title {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(255,255,255,0.3);
          margin-bottom: 1.1rem;
        }

        /* Link lists */
        .ft-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }

        .ft-link {
          font-size: 0.84rem;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          transition: color 0.2s ease, gap 0.2s ease;
        }

        .ft-link::before {
          content: '';
          width: 4px; height: 4px;
          border-radius: 50%;
          background: #dc2626;
          opacity: 0;
          transition: opacity 0.2s ease;
          flex-shrink: 0;
        }

        .ft-link:hover {
          color: #fff;
          gap: 8px;
        }

        .ft-link:hover::before { opacity: 1; }

        /* Contact list */
        .ft-contact-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .ft-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.5);
          line-height: 1.5;
        }

        .ft-contact-icon {
          color: #f87171;
          margin-top: 2px;
          flex-shrink: 0;
        }

        /* ── Bottom bar ── */
        .ft-bottom {
          max-width: 1100px;
          margin: 0 auto;
          padding: 1.5rem 1.5rem 0;
          position: relative;
          z-index: 1;
        }

        .ft-bottom-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          padding-bottom: 1.5rem;
        }

        @media (min-width: 640px) {
          .ft-bottom-inner {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        .ft-copyright {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.3);
        }

        .ft-legal {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .ft-legal-link {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.3);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .ft-legal-link:hover { color: rgba(255,255,255,0.7); }

        /* ── Dev credit strip ── */
        .ft-dev-strip {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ft-dev-credit {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.74rem;
          color: rgba(255,255,255,0.25);
          text-decoration: none;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(255,255,255,0.03);
          padding: 6px 14px;
          border-radius: 100px;
          transition: color 0.22s ease, border-color 0.22s ease, background 0.22s ease;
        }

        .ft-dev-credit:hover {
          color: #f87171;
          border-color: rgba(220,38,38,0.3);
          background: rgba(220,38,38,0.06);
        }

        .ft-dev-credit-icon {
          color: #dc2626;
          display: flex;
          align-items: center;
        }

        .ft-dev-name {
          font-weight: 700;
          color: rgba(255,255,255,0.5);
          transition: color 0.22s ease;
        }

        .ft-dev-credit:hover .ft-dev-name { color: #f87171; }

        .ft-dev-ext {
          opacity: 0.5;
          display: flex;
          align-items: center;
        }
      `}</style>

      <footer className="ft-root">
        {/* Red accent top line */}
        <div className="ft-top-line" />

        {/* Decorative bg */}
        <div className="ft-blob ft-blob-1" />
        <div className="ft-blob ft-blob-2" />
        <div className="ft-grid-lines" />

        {/* Main content */}
        <div className="ft-main">
          <div className="ft-grid">
            {/* Brand */}
            <div>
              <a href="#home" className="ft-brand-logo">
                <div className="ft-brand-icon">
                  <IconCar />
                </div>
                <span className="ft-brand-name">
                  Drive<span>Now</span>
                </span>
              </a>
              <p className="ft-brand-desc">
                Your trusted partner for premium car rentals. Explore the world
                in comfort and style.
              </p>
              <div className="ft-socials">
                {socialLinks.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="ft-social-btn"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <div className="ft-col-title">Quick Links</div>
              <ul className="ft-links">
                {quickLinks.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href} className="ft-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Car Types */}
            <div>
              <div className="ft-col-title">Car Types</div>
              <ul className="ft-links">
                {carTypes.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href} className="ft-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div className="ft-col-title">Contact Info</div>
              <ul className="ft-contact-list">
                {contactItems.map(({ Icon, text }) => (
                  <li key={text} className="ft-contact-item">
                    <span className="ft-contact-icon">
                      <Icon />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="ft-bottom">
          <div className="ft-bottom-inner">
            <p className="ft-copyright">
              © 2025 DriveNow Rentals. All rights reserved.
            </p>
            <div className="ft-legal">
              {legalLinks.map(({ href, label }) => (
                <a key={label} href={href} className="ft-legal-link">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Developer credit */}
        <div className="ft-dev-strip">
          <a
            href="https://lanka-web-solutions.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-dev-credit"
          >
            <span className="ft-dev-credit-icon">
              <IconCode />
            </span>
            Developed by&nbsp;
            <span className="ft-dev-name">LankaWebSolutions</span>
            <span className="ft-dev-ext">
              <IconExternalLink />
            </span>
          </a>
        </div>
      </footer>
    </>
  );
};

export default Footer;
