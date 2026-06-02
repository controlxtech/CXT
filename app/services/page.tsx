"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_SERVICES } from "@/lib/services";

const STYLES = `
  .services-page {
    font-family: var(--font-body);
    background: #000;
    color: #fff;
    overflow-x: clip;
    min-height: 100vh;
  }
  .bg-marquee-container {
    position: fixed; top: 0; left: 0;
    width: 100vw; height: 100vh;
    z-index: 0;
    display: flex; flex-direction: column; justify-content: center;
    background: #000; overflow: hidden; pointer-events: none;
    transition: opacity 0.4s ease;
  }
  .bg-marquee-row {
    display: flex; white-space: nowrap; width: max-content;
    font-family: var(--font-body);
    font-size: 32vw; font-weight: 900; line-height: 0.9;
    color: #fff; text-transform: uppercase;
    animation: svc-bg-scroll 36s linear infinite;
    will-change: transform;
  }
  @media (max-width: 1024px) { .bg-marquee-row { font-size: 24vw; } }
  @media (max-width: 768px)  { .bg-marquee-row { font-size: 28vw; } }
  @keyframes svc-bg-scroll {
    0%   { transform: translate3d(0, 0, 0); }
    100% { transform: translate3d(-50%, 0, 0); }
  }
  .svc-svg-filters { position: absolute; width: 0; height: 0; pointer-events: none; }
  .services-container {
    position: relative; width: 100%;
    margin-top: 100vh; padding-bottom: 20vh;
    z-index: 1;
    display: flex; flex-direction: column; align-items: center; gap: 15vh;
  }
  @media (max-width: 768px) { .services-container { gap: 10vh; } }
  .svc-card-positioner { perspective: 1500px; }
  .svc-card-reveal {
    opacity: 0;
    transform: translateY(var(--drop, 150px)) scale(0.9);
    transition: opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1),
                transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
  }
  .svc-card-reveal.in-view { opacity: 1; transform: translateY(0) scale(1); }
  .svc-card-seep {
    position: absolute; top: 5%; left: 5%; right: 5%; bottom: 5%;
    background-color: var(--card-color);
    border-radius: 32px;
    /* blur removed — 24-32px blur on a ~90% surface area triggers continuous paint (§7).
       SVG displacement filter kept; opacity+transform are compositor-only. */
    filter: url(#liquid-seep);
    opacity: 0; z-index: 1;
    transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    pointer-events: none; transform: scale(0.85);
    will-change: transform, opacity;
  }
  .svc-card-reveal:hover .svc-card-seep {
    opacity: 0.55; transform: scale(1.15);
  }
  .svc-card-glass {
    position: relative; width: 320px; height: 400px;
    border-radius: 32px;
    overflow: hidden;
    border: 1px solid rgba(255,255,255,0.18);
    box-shadow: 0 30px 60px rgba(0,0,0,0.6);
    z-index: 2; cursor: pointer;
    transform-origin: center center; will-change: transform;
  }
  .svc-card-img {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    object-fit: cover; object-position: center;
    z-index: 0;
    transition: transform 0.6s cubic-bezier(0.16,1,0.3,1);
  }
  .svc-card-reveal:hover .svc-card-img { transform: scale(1.06); }
  .svc-card-img-overlay {
    position: absolute; inset: 0; z-index: 1;
    background: linear-gradient(to top, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 50%, transparent 100%);
  }
  .svc-card-glass-footer {
    position: absolute; bottom: 5%; left: 50%; transform: translateX(-50%);
    z-index: 2;
    width: calc(100% - 24px);
    padding: 14px 22px;
    border-radius: 20px;
    background: rgba(255,255,255,0.11);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255,255,255,0.22);
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.28), 0 4px 24px rgba(0,0,0,0.28);
    display: flex; align-items: center; justify-content: center;
  }
  .svc-card-glass-footer h3 {
    font-size: 16px; font-weight: 600;
    letter-spacing: 0.06em; text-transform: uppercase;
    color: #fff; margin: 0;
    text-shadow: 0 1px 8px rgba(0,0,0,0.4);
  }
  .svc-card-glass::before {
    content: ''; position: absolute; inset: 0; border-radius: 32px;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 40%);
    pointer-events: none; z-index: 3;
  }
  @media (max-width: 1024px) {
    .svc-card-glass { width: 260px; height: 330px; }
    .svc-card-glass-footer h3 { font-size: 14px; }
  }
  @media (max-width: 768px) {
    .svc-card-glass { width: min(220px, 56vw); height: min(280px, 68vw); border-radius: 24px; }
    .svc-card-glass-footer h3 { font-size: 13px; }
    .svc-card-glass-footer { padding: 11px 16px; border-radius: 16px; }
    .services-container { gap: 8vh; margin-top: 100vh; }
    .bg-marquee-row { font-size: 40vw; }
  }
  @media (max-width: 480px) {
    .svc-card-glass { width: min(180px, 62vw); height: min(230px, 72vw); border-radius: 20px; }
    .svc-card-glass-footer h3 { font-size: 12px; }
  }
`;

const ALIGNMENTS = [-25, 25, -15, 20, -30, 15];

export default function ServicesPage() {
  useEffect(() => { document.title = "Services — Control X Tech"; }, []);

  useEffect(() => {
    let lenisRafId = 0;
    let observer: IntersectionObserver | null = null;
    const liquidCards: { destroy: () => void }[] = [];
    let lenis: InstanceType<typeof import("lenis").default> | null = null;

    // ── Lenis smooth scroll — skip on touch-primary devices ───────────────────
    const hasHover = window.matchMedia("(hover: hover)").matches;
    if (hasHover) {
      import("lenis").then((mod) => {
        const Lenis = mod.default;
        lenis = new Lenis({
          duration: 1.8,
          wheelMultiplier: 0.6,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        function tick(time: number) { lenis!.raf(time); lenisRafId = requestAnimationFrame(tick); }
        lenisRafId = requestAnimationFrame(tick);
      });
    }

    // ── Hide marquee when footer enters viewport ───────────────────────────────
    const marqueeEl = document.querySelector<HTMLElement>(".bg-marquee-container");
    let footerObs: IntersectionObserver | null = null;
    const footerEl = document.querySelector("footer");
    if (footerEl && marqueeEl) {
      footerObs = new IntersectionObserver(
        ([entry]) => { marqueeEl.style.opacity = entry.isIntersecting ? "0" : "1"; },
        { threshold: 0 }
      );
      footerObs.observe(footerEl);
    }

    // ── Desktop horizontal offsets ─────────────────────────────────────────────
    const positioners = document.querySelectorAll<HTMLElement>(".svc-card-positioner");
    if (window.innerWidth > 768) {
      positioners.forEach((el, i) => {
        el.style.transform = `translateX(${ALIGNMENTS[i % ALIGNMENTS.length]}vw)`;
      });
    }

    // ── Scroll-reveal ─────────────────────────────────────────────────────────
    observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add("in-view"); }),
      { threshold: 0.1, rootMargin: "0px 0px -15% 0px" }
    );
    document.querySelectorAll<HTMLElement>(".svc-card-reveal").forEach(el => {
      el.style.setProperty("--drop", `${60 + Math.random() * 60}px`);
      observer!.observe(el);
    });

    // ── LiquidCard — dt-normalised spring physics ──────────────────────────────
    // Visibility-gated: RAF only runs when card is in viewport.
    // On touch-only devices: skip RAF entirely (no hover shake, idle bob via CSS).
    class LiquidCard {
      private el: HTMLElement;
      private time = Math.random() * 100;
      private timeSpeed = 0.015 + Math.random() * 0.01;
      private lastFrameTime = 0;
      private rafId = 0;
      private shakeMag = 0;
      private shakeT = 0;
      private shakeX = 0;
      private visible = false;
      private running = false;

      constructor(el: HTMLElement) {
        this.el = el;
        this.el.addEventListener("mouseenter", this.onEnter);
      }

      setVisible(v: boolean) {
        this.visible = v;
        if (v && !this.running) { this.running = true; this.lastFrameTime = 0; this.rafId = requestAnimationFrame(this.animate); }
        if (!v && this.running) { this.running = false; cancelAnimationFrame(this.rafId); }
      }

      private onEnter = () => {
        this.shakeMag = 10;
        this.shakeT = 0;
      };

      private animate = (ts: number) => {
        if (!this.visible) { this.running = false; return; }
        const dt = this.lastFrameTime ? Math.min((ts - this.lastFrameTime) / 16.667, 3) : 1;
        this.lastFrameTime = ts;

        this.time += this.timeSpeed * dt;
        const idleY    = Math.sin(this.time) * 15;
        const idleRotZ = Math.cos(this.time * 0.8) * 1.5;

        if (this.shakeMag > 0.3) {
          this.shakeT += dt * 0.016;
          this.shakeMag *= Math.pow(0.93, dt);
          this.shakeX = Math.sin(this.shakeT * 40) * this.shakeMag;
        } else {
          this.shakeMag = 0;
          this.shakeX = 0;
        }

        this.el.style.transform =
          `translate3d(${this.shakeX}px, ${idleY}px, 0) rotateZ(${idleRotZ}deg)`;
        this.rafId = requestAnimationFrame(this.animate);
      };

      destroy() {
        this.running = false;
        cancelAnimationFrame(this.rafId);
        this.el.removeEventListener("mouseenter", this.onEnter);
      }
    }

    // On hover-capable devices: use JS physics. On touch: skip (cards are static).
    let liquidObs: IntersectionObserver | null = null;
    if (hasHover) {
      const cardEls = document.querySelectorAll<HTMLElement>(".svc-card-glass");
      const cardMap = new Map<Element, LiquidCard>();
      cardEls.forEach(el => {
        const lc = new LiquidCard(el);
        liquidCards.push(lc);
        cardMap.set(el, lc);
      });
      // Gate RAF: only animate cards visible in viewport
      liquidObs = new IntersectionObserver((entries) => {
        entries.forEach(e => cardMap.get(e.target)?.setVisible(e.isIntersecting));
      }, { rootMargin: "100px 0px" });
      cardEls.forEach(el => liquidObs!.observe(el));
    }

    return () => {
      liquidCards.forEach(c => c.destroy());
      if (liquidObs) liquidObs.disconnect();
      cancelAnimationFrame(lenisRafId);
      if (lenis) lenis.destroy();
      if (observer) observer.disconnect();
      if (footerObs) footerObs.disconnect();
    };
  }, []);

  return (
    <div className="services-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <svg className="svc-svg-filters" aria-hidden="true">
        <defs>
          <filter id="liquid-seep">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise">
              <animate attributeName="baseFrequency" values="0.02;0.03;0.02" dur="6s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="bg-marquee-container" aria-hidden="true">
        <div className="bg-marquee-row">
          <span>SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;</span>
          <span>SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;SERVICES&nbsp;&nbsp;</span>
        </div>
      </div>

      <main className="services-container">
        {ALL_SERVICES.map((svc) => (
          <div key={svc.slug} className="svc-card-positioner">
            <Link href={`/services/${svc.slug}`} style={{ textDecoration: "none", display: "block" }}>
              <div className="svc-card-reveal">
                <div className="svc-card-seep" style={{ "--card-color": svc.color } as React.CSSProperties} />
                <div className="svc-card-glass">
                  <Image
                    src={`https://pub-84052cf4219a416594275a7673b2d234.r2.dev/servicecards/${svc.slug}.webp`}
                    alt={svc.label}
                    fill
                    className="svc-card-img"
                    sizes="(max-width: 480px) 62vw, (max-width: 768px) 56vw, (max-width: 1024px) 260px, 320px"
                  />
                  <div className="svc-card-img-overlay" />
                  <div className="svc-card-glass-footer">
                    <h3>{svc.label}</h3>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </main>
    </div>
  );
}
