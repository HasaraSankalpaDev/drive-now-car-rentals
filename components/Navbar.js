"use client";

import { useState, useEffect, useRef } from "react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#vehicles", label: "Vehicles" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [hoverStyle, setHoverStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const navRef = useRef(null);

  // Scroll shadow
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-active link via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observers = [];
    // Track which sections are visible and pick the topmost one
    const visibleSections = new Map();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visibleSections.set(id, entry.boundingClientRect.top);
          } else {
            visibleSections.delete(id);
          }
          // Pick the section closest to top of viewport
          if (visibleSections.size > 0) {
            const topmost = [...visibleSections.entries()].reduce((a, b) =>
              Math.abs(a[1]) < Math.abs(b[1]) ? a : b,
            );
            setActiveLink(`#${topmost[0]}`);
          }
        },
        {
          rootMargin: "-20% 0px -60% 0px",
          threshold: 0,
        },
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Close on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLinkHover = (e) => {
    const target = e.currentTarget;
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = target.getBoundingClientRect();
    setHoverStyle({
      left: linkRect.left - navRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  };

  const handleNavLeave = () => {
    setHoverStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <style>{`
        .nav-root {
          font-family: var(--font-poppins), sans-serif;
          background:#fff !important;
        }
        .nav-brand {
          font-family: var(--font-poppins), sans-serif;
          font-weight: 800;
        }
        .nav-link-item {
          position: relative;
          font-size: 0.875rem;
          font-weight: 500;
          color: #4b5563;
          padding: 0.35rem 0.75rem;
          border-radius: 8px;
          transition: color 0.2s ease;
          text-decoration: none;
          z-index: 1;
          white-space: nowrap;
        }
        .nav-link-item:hover {
          color: #0f172a;
        }
        .nav-link-item.active {
          color: #dc2626;
          font-weight: 600;
        }

        /* Sliding pill hover background */
        .nav-hover-pill {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          height: 34px;
          background: #f3f4f6;
          border-radius: 8px;
          pointer-events: none;
          transition:
            left 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94),
            width 0.22s cubic-bezier(0.25, 0.46, 0.45, 0.94),
            opacity 0.18s ease;
          z-index: 0;
        }

        /* Active underline dot */
        .link-dot {
          display: inline-block;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #dc2626;
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%) scale(0);
          transition: transform 0.2s ease;
        }
        .nav-link-item:hover .link-dot,
        .nav-link-item.active .link-dot {
          transform: translateX(-50%) scale(1);
        }

        /* Active indicator bar under active link */
        .nav-link-item.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 1.5rem);
          height: 2px;
          background: linear-gradient(90deg, #dc2626, #b91c1c);
          border-radius: 2px;
          animation: nav-underline-in 0.25s ease forwards;
        }
        @keyframes nav-underline-in {
          from { width: 0; opacity: 0; }
          to { width: calc(100% - 1.5rem); opacity: 1; }
        }

        /* CTA Button */
        .cta-btn {
          position: relative;
          background: #dc2626;
          color: white;
          font-family: var(--font-poppins), sans-serif;
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 0.6rem 1.25rem;
          border-radius: 10px;
          text-decoration: none;
          overflow: hidden;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
        }
        .cta-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #b91c1c;
          transform: translateY(100%);
          transition: transform 0.22s ease;
          z-index: -1;
        }
        .cta-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
        }
        .cta-btn:hover::after { transform: translateY(0); }
        .cta-btn:active { transform: translateY(0); }

        /* Hamburger */
        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
          background: none;
          border: none;
          cursor: pointer;
        }
        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #1e293b;
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); width: 22px; }
        .hamburger span:nth-child(3) { width: 14px; }

        /* Mobile menu */
        .mobile-menu {
          overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
        }
        .mobile-menu.closed { max-height: 0; opacity: 0; }
        .mobile-menu.open { max-height: 500px; opacity: 1; }

        .mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.9rem;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          padding: 0.7rem 0;
          border-bottom: 1px solid #f3f4f6;
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .mobile-link:hover { color: #dc2626; padding-left: 0.4rem; }
        .mobile-link.active { color: #dc2626; font-weight: 600; }
        .mobile-link:last-of-type { border-bottom: none; }

        .mobile-link-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #dc2626;
          opacity: 0;
          transition: opacity 0.2s ease;
          flex-shrink: 0;
        }
        .mobile-link.active .mobile-link-dot { opacity: 1; }

        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: inline-flex !important; }
          .mobile-hamburger { display: none !important; }
          .mobile-menu-container { display: none !important; }
        }
        @media (max-width: 1023px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
        }
      `}</style>

      <nav
        className="nav-root"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "all 0.3s ease",
          background: isScrolled
            ? "rgba(255,255,255,0.97)"
            : "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: isScrolled
            ? "0 1px 0 rgba(0,0,0,0.08), 0 4px 20px rgba(0,0,0,0.06)"
            : "0 1px 0 rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "68px",
            }}
          >
            {/* Logo */}
            <a
              href="#home"
              onClick={() => handleLinkClick("#home")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: "linear-gradient(135deg, #dc2626, #b91c1c)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 3px 10px rgba(220,38,38,0.35)",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="white"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="2.5"
                    stroke="white"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M12 9.5V4"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9.5 13.5L4.5 16.5"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14.5 13.5L19.5 16.5"
                    stroke="white"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span
                className="nav-brand"
                style={{ fontSize: "1.15rem", color: "#0f172a" }}
              >
                Drive<span style={{ color: "#dc2626" }}>Now</span>
              </span>
            </a>

            {/* Desktop Nav — centered */}
            <div
              ref={navRef}
              onMouseLeave={handleNavLeave}
              className="desktop-nav"
              style={{
                alignItems: "center",
                gap: "0.1rem",
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              <div
                className="nav-hover-pill"
                style={{
                  left: hoverStyle.left,
                  width: hoverStyle.width,
                  opacity: hoverStyle.opacity,
                }}
              />
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link-item ${activeLink === link.href ? "active" : ""}`}
                  onMouseEnter={handleLinkHover}
                  onClick={() => handleLinkClick(link.href)}
                >
                  {link.label}
                  <span className="link-dot" />
                </a>
              ))}
            </div>

            {/* Right side */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <a href="#booking" className="cta-btn desktop-cta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Book Now
              </a>

              <button
                className={`hamburger ${isMobileMenuOpen ? "open" : ""} mobile-hamburger`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`mobile-menu ${isMobileMenuOpen ? "open" : "closed"} mobile-menu-container`}
        >
          <div
            style={{
              padding: "0.75rem 1.5rem 1.25rem",
              borderTop: "1px solid #f1f5f9",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`mobile-link ${activeLink === link.href ? "active" : ""}`}
                onClick={() => handleLinkClick(link.href)}
              >
                {link.label}
                <span className="mobile-link-dot" />
              </a>
            ))}
            <a
              href="#booking"
              className="cta-btn"
              style={{
                marginTop: "1rem",
                width: "100%",
                justifyContent: "center",
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Book Now
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
