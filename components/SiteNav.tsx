"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ALL_SERVICES } from "@/lib/services";

const SERVICES = ALL_SERVICES.map(s => ({
  href: `/services/${s.slug}`,
  label: s.label,
  color: s.color,
  icon: s.navIcon,
}));

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="9" height="6" viewBox="0 0 9 6" fill="none"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        transition: "transform 0.3s cubic-bezier(0.34,1.4,0.64,1)",
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
      }}
    >
      <path d="M1 1L4.5 5L8 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}


export default function SiteNav() {
  const path       = usePathname();
  const navRef     = useRef<HTMLElement>(null);
  const svcRef     = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const svcOpenRef = useRef(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [svcOpen,   setSvcOpen]   = useState(false);
  const [drawerSvc, setDrawerSvc] = useState(false);

  useEffect(() => { svcOpenRef.current = svcOpen; }, [svcOpen]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("nav-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset menus on route change — intentional setState in effect
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMenuOpen(false); setSvcOpen(false); setDrawerSvc(false); }, [path]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    document.body.classList.toggle("menu-open", menuOpen);
    return () => { document.body.style.overflow = ""; document.body.classList.remove("menu-open"); };
  }, [menuOpen]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const wasOpen = svcOpenRef.current;
        setSvcOpen(false); setMenuOpen(false); setDrawerSvc(false);
        if (wasOpen) triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isServiceActive = path.startsWith("/services");

  return (
    <>
      <style>{`
        /* ── Dropdown container ─────────────────────────────── */
        .nav-svc-group {
          position: relative;
          /* own stacking context so dropdown sits above siblings */
          isolation: isolate;
        }

        /* ── Services link-trigger ─────────────────────────── */
        .nav-svc-trigger {
          pointer-events: all;
          font-family: var(--font-body);
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          display: flex; align-items: center; gap: 7px;
          transition: color 0.22s ease;
          line-height: 1;
          cursor: pointer;
        }
        .nav-svc-trigger:hover,
        .nav-svc-trigger.active { color: #fff; }

        /* ── Dropdown panel ─────────────────────────────────── */
        .nav-dropdown {
          position: absolute;
          top: calc(100% + 18px);
          left: -12px;          /* left-align with Services text */
          transform: translateY(-8px) scale(0.97);
          transform-origin: top left;
          background: rgba(10,10,12,0.96);
          backdrop-filter: blur(28px) saturate(1.5);
          -webkit-backdrop-filter: blur(28px) saturate(1.5);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 6px;
          min-width: 218px;
          box-shadow:
            0 2px 6px rgba(0,0,0,0.4),
            0 16px 48px rgba(0,0,0,0.65),
            inset 0 0 0 0.5px rgba(255,255,255,0.04);
          opacity: 0;
          pointer-events: none;
          transition:
            opacity 0.18s ease,
            transform 0.26s cubic-bezier(0.34,1.4,0.64,1);
          z-index: 9500;
        }
        .nav-dropdown.open {
          opacity: 1;
          pointer-events: all;
          transform: translateY(0) scale(1);
        }

        /* ── Dropdown rows ──────────────────────────────────── */
        .nav-dd-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px;
          border-radius: 9px;
          font-family: var(--font-body);
          font-size: 13px; font-weight: 500;
          letter-spacing: 0.01em; text-transform: none;
          color: rgba(255,255,255,0.58);
          text-decoration: none;
          transition: color 0.14s ease, background 0.14s ease;
          opacity: 0;
          transform: translateY(4px);
        }
        .nav-dropdown.open .nav-dd-item {
          animation: dd-in 0.28s cubic-bezier(0.16,1,0.3,1) both;
        }
        .nav-dropdown.open .nav-dd-item:nth-child(1) { animation-delay: 0.02s; }
        .nav-dropdown.open .nav-dd-item:nth-child(2) { animation-delay: 0.05s; }
        .nav-dropdown.open .nav-dd-item:nth-child(3) { animation-delay: 0.08s; }
        .nav-dropdown.open .nav-dd-item:nth-child(4) { animation-delay: 0.11s; }
        .nav-dropdown.open .nav-dd-item:nth-child(5) { animation-delay: 0.14s; }
        .nav-dropdown.open .nav-dd-item:nth-child(6) { animation-delay: 0.17s; }
        @keyframes dd-in {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: none; }
        }
        .nav-dd-item:hover {
          color: var(--sc, #fff);
          background: rgba(255,255,255,0.05);
        }
        .nav-dd-item.active { color: #fff; }

        .nav-dd-icon {
          font-size: 14px;
          color: var(--sc);
          flex-shrink: 0; width: 16px; text-align: center;
          opacity: 0.65;
          transition: opacity 0.14s ease, transform 0.22s cubic-bezier(0.34,1.56,0.64,1);
        }
        .nav-dd-item:hover .nav-dd-icon {
          opacity: 1;
          transform: scale(1.18);
        }

        /* ── Mobile drawer ──────────────────────────────────── */
        .mobile-drawer {
          position: fixed; inset: 0;
          background: rgba(8,8,10,0.97);
          backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
          z-index: 9300;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 0; padding: 80px 32px 60px;
          opacity: 0; pointer-events: none;
          transition: opacity 0.32s ease;
          overflow-y: auto;
        }
        .mobile-drawer.open { opacity: 1; pointer-events: all; }

        .drawer-close-btn {
          position: absolute; top: 16px; right: 20px;
          background: none; border: none; cursor: pointer;
          color: rgba(255,255,255,0.4); padding: 8px;
          display: flex; align-items: center; justify-content: center;
          width: 40px; height: 40px; border-radius: 50%;
          transition: color 0.2s ease, background 0.2s ease;
        }
        .drawer-close-btn:hover { color: #fff; background: rgba(255,255,255,0.06); }

        .ssp-back { transition: opacity 0.22s ease; }
        body.menu-open .ssp-back {
          opacity: 0 !important;
          pointer-events: none !important;
        }

        .drawer-nav-link {
          font-family: var(--font-body);
          font-size: clamp(28px, 7vw, 46px);
          font-weight: 700; letter-spacing: -0.02em;
          color: rgba(255,255,255,0.38);
          text-decoration: none; padding: 9px 0;
          transition: color 0.2s ease; display: block; text-align: center;
        }
        .drawer-nav-link.active, .drawer-nav-link:hover { color: #fff; }

        .drawer-svc-toggle {
          font-family: var(--font-body);
          font-size: clamp(28px, 7vw, 46px);
          font-weight: 700; letter-spacing: -0.02em;
          color: rgba(255,255,255,0.38);
          background: none; border: none; cursor: pointer; padding: 9px 0;
          display: flex; align-items: center; gap: 14px;
          transition: color 0.2s ease;
        }
        .drawer-svc-toggle.active, .drawer-svc-toggle:hover { color: #fff; }

        .drawer-svc-list {
          overflow: hidden; max-height: 0;
          transition: max-height 0.42s cubic-bezier(0.16,1,0.3,1);
          width: 100%; text-align: center;
        }
        .drawer-svc-list.dopen { max-height: 420px; }
        .drawer-svc-list a {
          display: block; padding: 7px 0;
          font-family: var(--font-body);
          font-size: 16px; font-weight: 500;
          color: rgba(255,255,255,0.38);
          text-decoration: none; transition: color 0.18s;
        }
        .drawer-svc-list a:hover { color: #fff; }

        .drawer-cta {
          margin-top: 40px;
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 40px; background: #fff; color: #000;
          border-radius: 100px;
          font-size: 12px; font-weight: 700;
          letter-spacing: 0.14em; text-transform: uppercase;
          text-decoration: none; font-family: var(--font-body);
        }

        /* ── Hamburger ──────────────────────────────────────── */
        .hamburger {
          display: none; pointer-events: all;
          width: 40px; height: 40px;
          flex-direction: column; align-items: center; justify-content: center;
          gap: 5px; cursor: pointer; background: none; border: none; padding: 4px;
        }
        .hamburger span {
          display: block; width: 22px; height: 1.5px;
          background: #fff; border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
        @media (max-width: 1024px) {
          .hamburger { display: flex; }
          .nav-logo img { width: 96px !important; height: auto !important; }
        }
        @media (max-width: 768px) {
          .nav-logo img { width: 88px !important; height: auto !important; }
        }

        /* ── Drawer services row ────────────────────────────── */
        .drawer-svc-row {
          display: flex; align-items: center; gap: 8px;
        }
        .drawer-svc-expand {
          background: none; border: none; cursor: pointer;
          color: rgba(255,255,255,0.4); padding: 6px 4px;
          display: flex; align-items: center;
          transition: color 0.2s ease;
          flex-shrink: 0;
        }
        .drawer-svc-expand:hover,
        .drawer-svc-expand.xopen { color: #fff; }
      `}</style>

      <nav ref={navRef} className="site-nav">
        {/* Logo */}
        <Link href="/" className="nav-logo" aria-label="Control X Tech home">
          <Image
            src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/cxt-removebg.webp"
            alt="Control X Tech"
            height={38}
            width={120}
            style={{ objectFit: "contain", objectPosition: "left center" }}
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="nav-links">
          <Link href="/" className={path === "/" ? "active" : ""}>Home</Link>

          {/* Services — click navigates, hover shows dropdown */}
          <div className="nav-svc-group" ref={svcRef}>
            <Link
              ref={triggerRef}
              href="/services"
              className={`nav-svc-trigger${isServiceActive ? " active" : ""}`}
              onMouseEnter={() => setSvcOpen(true)}
              aria-haspopup="true"
              aria-expanded={svcOpen}
            >
              Services
              <Chevron open={svcOpen} />
            </Link>

            <div
              role="menu"
              className={`nav-dropdown${svcOpen ? " open" : ""}`}
              onMouseLeave={() => setSvcOpen(false)}
            >
              {SERVICES.map(s => (
                <Link
                  key={s.href}
                  href={s.href}
                  role="menuitem"
                  className={`nav-dd-item${path === s.href ? " active" : ""}`}
                  style={{ "--sc": s.color } as React.CSSProperties}
                  onClick={() => setSvcOpen(false)}
                >
                  <i className={`${s.icon} nav-dd-icon`} />
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/portfolio" className={path === "/portfolio" ? "active" : ""}>Portfolio</Link>
          <Link href="/people"    className={path === "/people"    ? "active" : ""}>People</Link>
          <Link href="/blog"      className={path === "/blog"      ? "active" : ""}>Blog</Link>
          <Link href="/contact"   className={path === "/contact"   ? "active" : ""}>Contact</Link>
        </div>

        {/* Desktop CTA */}
        <Link href="/contact" className="nav-cta">
          Start a Project <span style={{ fontSize: "13px", lineHeight: 1 }}>↗</span>
        </Link>

        {/* Mobile hamburger */}
        <button
          className={`hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      <div className={`mobile-drawer${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen} style={{ position: "fixed" }}>
        <button className="drawer-close-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <Link href="/" className={`drawer-nav-link${path === "/" ? " active" : ""}`} onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <div className="drawer-svc-row">
          <Link
            href="/services"
            className={`drawer-nav-link${isServiceActive ? " active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <button
            className={`drawer-svc-expand${drawerSvc ? " xopen" : ""}`}
            onClick={() => setDrawerSvc(o => !o)}
            aria-label="Show service list"
          >
            <Chevron open={drawerSvc} />
          </button>
        </div>
        <div className={`drawer-svc-list${drawerSvc ? " dopen" : ""}`}>
          {SERVICES.map(s => (
            <Link key={s.href} href={s.href} onClick={() => setMenuOpen(false)}>{s.label}</Link>
          ))}
        </div>

        <Link href="/portfolio" className={`drawer-nav-link${path === "/portfolio" ? " active" : ""}`} onClick={() => setMenuOpen(false)}>
          Portfolio
        </Link>
        <Link href="/people" className={`drawer-nav-link${path === "/people" ? " active" : ""}`} onClick={() => setMenuOpen(false)}>
          People
        </Link>
        <Link href="/blog" className={`drawer-nav-link${path === "/blog" ? " active" : ""}`} onClick={() => setMenuOpen(false)}>
          Blog
        </Link>
        <Link href="/contact" className={`drawer-nav-link${path === "/contact" ? " active" : ""}`} onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

        <Link href="/contact" className="drawer-cta" onClick={() => setMenuOpen(false)}>
          Start a Project ↗
        </Link>
      </div>
    </>
  );
}
