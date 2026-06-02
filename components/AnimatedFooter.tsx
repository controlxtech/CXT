"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

const STYLES = `
  .site-footer {
    position: relative;
    background: #07070A;
    overflow: hidden;
    z-index: 1;
    font-family: var(--font-body);
  }
  .footer-blob {
    position: absolute;
    width: 560px; height: 560px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.032) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
    will-change: transform;
  }
  .footer-grain {
    position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 1;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }
  .footer-inner {
    position: relative; z-index: 2;
    padding: 72px 64px 52px;
    max-width: 1440px; margin: 0 auto;
  }
  .footer-topbar {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 64px;
  }
  .footer-brand {
    font-size: 12px; font-weight: 700;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: #fff; cursor: default;
  }
  .footer-topbar-right {
    display: flex; align-items: center; gap: 40px;
  }
  .footer-availability {
    display: flex; align-items: center; gap: 8px;
    font-size: 11px; color: rgba(255,255,255,0.35); letter-spacing: 0.08em;
  }
  .footer-availability-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #4ADE80;
    box-shadow: 0 0 8px rgba(74,222,128,0.6);
    animation: pulse-dot 2s ease-in-out infinite;
  }
  @keyframes pulse-dot {
    0%,100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(0.85); }
  }
  .footer-year {
    font-size: 11px; font-weight: 500;
    letter-spacing: 0.12em; color: rgba(255,255,255,0.2);
  }

  .footer-mid {
    display: grid;
    grid-template-columns: 1.4fr 1fr 1fr 1fr;
    gap: 48px;
    margin-bottom: 80px;
    align-items: start;
  }
  .footer-cta-col { display: flex; flex-direction: column; gap: 20px; }
  .footer-cta-desc {
    font-size: 14px; line-height: 1.72;
    color: rgba(255,255,255,0.45);
    max-width: 260px; letter-spacing: 0.03em;
  }
  .footer-cta-btn {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 15px 36px;
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: 100px;
    font-size: 11px; font-weight: 700;
    letter-spacing: 0.15em; text-transform: uppercase;
    color: #fff; cursor: pointer; text-decoration: none;
    width: fit-content;
    transition: background 0.35s ease, border-color 0.35s ease, color 0.35s ease, transform 0.25s ease;
  }
  .footer-cta-btn:hover {
    background: #fff; border-color: #fff; color: #000; transform: translateY(-1px);
  }
  .footer-nav-col h4 {
    font-size: 10px; font-weight: 700;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    margin-bottom: 22px;
  }
  .footer-nav-col ul { list-style: none; display: flex; flex-direction: column; gap: 13px; }
  .footer-nav-col ul li a {
    font-size: 14px; font-weight: 400;
    color: rgba(255,255,255,0.55);
    text-decoration: none;
    transition: color 0.25s ease;
    display: inline-block;
    position: relative;
    letter-spacing: 0.03em;
  }
  .footer-nav-col ul li a::after {
    content: '';
    position: absolute; bottom: -1px; left: 0;
    width: 0; height: 1px;
    background: rgba(255,255,255,0.5);
    transition: width 0.3s ease;
  }
  .footer-nav-col ul li a:hover { color: #fff; }
  .footer-nav-col ul li a:hover::after { width: 100%; }

  .footer-divider {
    height: 1px; background: rgba(255,255,255,0.08);
    margin-bottom: 32px;
    transform: scaleX(0); transform-origin: left;
    transition: transform 1.5s cubic-bezier(0.16,1,0.3,1);
  }
  .footer-divider.in { transform: scaleX(1); }

  .footer-bottom {
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;
  }
  .footer-bottom-left {
    display: flex; align-items: center; gap: 24px; flex-wrap: wrap;
  }
  .footer-copy {
    font-size: 11px; color: rgba(255,255,255,0.22); letter-spacing: 0.04em;
  }
  .footer-legal {
    display: flex; align-items: center; gap: 20px;
  }
  .footer-legal a {
    font-size: 10px; color: rgba(255,255,255,0.2); letter-spacing: 0.06em;
    text-decoration: none; transition: color 0.22s ease;
  }
  .footer-legal a:hover { color: rgba(255,255,255,0.55); }
  .footer-social {
    display: flex; align-items: center; gap: 26px;
  }
  .footer-social a {
    font-size: 10px; font-weight: 700;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.32); text-decoration: none;
    transition: color 0.25s ease;
  }
  .footer-social a:hover { color: #fff; }
  .footer-brand-x {
    background: linear-gradient(160deg, #6B0E0E 0%, #C41A00 38%, #E84000 62%, #F5960A 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  @media (max-width: 1024px) {
    .footer-inner { padding: 60px 40px 44px; }
    .footer-mid { grid-template-columns: 1fr 1fr; }
    .footer-cta-col { grid-column: span 2; flex-direction: row; align-items: center; flex-wrap: wrap; }
    .footer-cta-desc { max-width: 100%; }
  }
  @media (max-width: 640px) {
    .footer-inner { padding: 48px 24px 36px; }
    .footer-topbar { margin-bottom: 56px; }
    .footer-topbar-right { gap: 20px; }
    .footer-availability { display: none; }
    .footer-mid { grid-template-columns: 1fr 1fr; gap: 32px; }
    .footer-cta-col { grid-column: span 2; }
    .footer-cta-desc { font-size: 13px; }
  }
`;

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";

export default function AnimatedFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    // ── Cursor blob — skip on touch devices (no mouse to follow) ───────────
    const blob = blobRef.current;
    let bx = 0, by = 0, tx = 0, ty = 0;
    let bRaf = 0;
    const hasHover = window.matchMedia("(hover: hover)").matches;

    if (hasHover) {
      const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
      const onMove = (e: MouseEvent) => {
        const rect = footer.getBoundingClientRect();
        tx = e.clientX - rect.left - 280;
        ty = e.clientY - rect.top - 280;
      };
      footer.addEventListener("mousemove", onMove);

      const animBlob = () => {
        bx = lerp(bx, tx, 0.08);
        by = lerp(by, ty, 0.08);
        if (blob) blob.style.transform = `translate(${bx}px, ${by}px)`;
        bRaf = requestAnimationFrame(animBlob);
      };
      bRaf = requestAnimationFrame(animBlob);

      // Store for cleanup
      (footer as unknown as Record<string, unknown>)._blobMove = onMove;
    } else if (blob) {
      // Hide blob entirely on touch — saves compositor layer
      blob.style.display = "none";
    }

    // ── Scroll reveal ─────────────────────────────────────────────────────────
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.15 }
    );
    footer.querySelectorAll(".footer-divider").forEach(el => obs.observe(el));

    // ── Brand name scramble on hover ──────────────────────────────────────────
    const brandEl = footer.querySelector<HTMLElement>(".footer-brand");
    let scramRaf = 0;
    if (brandEl) {
      const originalHTML = brandEl.innerHTML;
      const plainText = brandEl.textContent ?? "";

      const scramble = () => {
        let frame = 0;
        cancelAnimationFrame(scramRaf);
        const tick = () => {
          const pct = frame / 18;
          // Rebuild as HTML — X slot always wrapped in gradient span
          const built = plainText.split("").map((ch, i) => {
            if (ch === " ") return " ";
            const resolved = i / plainText.length < pct
              ? ch
              : CHARS[Math.floor(Math.random() * CHARS.length)];
            return ch === "X"
              ? `<span class="footer-brand-x">${resolved}</span>`
              : resolved;
          }).join("");
          brandEl.innerHTML = built;
          frame++;
          if (frame <= 18) scramRaf = requestAnimationFrame(tick);
          else brandEl.innerHTML = originalHTML;
        };
        tick();
      };
      brandEl.addEventListener("mouseenter", scramble);
    }

    return () => {
      const storedMove = (footer as unknown as Record<string, unknown>)._blobMove as EventListener | undefined;
      if (storedMove) footer.removeEventListener("mousemove", storedMove);
      obs.disconnect();
      cancelAnimationFrame(bRaf);
      cancelAnimationFrame(scramRaf);
    };
  }, []);

  return (
    <footer ref={footerRef} className="site-footer">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div ref={blobRef} className="footer-blob" />
      <div className="footer-grain" />

      <div className="footer-inner">
        {/* Top bar */}
        <div className="footer-topbar">
          <span className="footer-brand">Control <span className="footer-brand-x">X</span> Tech</span>
        </div>

        {/* Mid grid */}
        <div className="footer-mid">
          <div className="footer-cta-col">
            <p className="footer-cta-desc">
              We craft digital experiences that move people from brand identity to engineered interfaces.
            </p>
            <Link href="/contact" className="footer-cta-btn">
              Start a project ↗
            </Link>
          </div>
          <div className="footer-nav-col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/services/seo">SEO</Link></li>
              <li><Link href="/services/smm-ads">SMM / Ads</Link></li>
              <li><Link href="/services/web-development">Web Dev</Link></li>
              <li><Link href="/services/branding">Branding</Link></li>
              <li><Link href="/services/ui-ux-design">UI/UX</Link></li>
              <li><Link href="/services/automation">Automation</Link></li>
            </ul>
          </div>
          <div className="footer-nav-col">
            <h4>Work</h4>
            <ul>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/services">Services</Link></li>
            </ul>
          </div>
          <div className="footer-nav-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/people">People</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/services">Services</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" />

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p className="footer-copy">
              © 2026 Control X Tech · All rights reserved
            </p>
            <nav className="footer-legal">
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
            </nav>
          </div>
          <nav className="footer-social">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="Behance">Behance</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
