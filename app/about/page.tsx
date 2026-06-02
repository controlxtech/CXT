"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const STYLES = `
  .about-page {
    background: #0B0B0D;
    color: #fff;
    font-family: var(--font-body);
    overflow-x: clip;
  }

  /* ── HERO ─────────────────────────────────────────────────── */
  .about-hero {
    min-height: 100vh;
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 0 52px 80px;
    position: relative; overflow: hidden;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .about-hero > * { position: relative; z-index: 1; }
  .about-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.38);
    margin-bottom: 28px; display: block;
  }
  .about-h1 {
    font-family: var(--font-heading);
    font-size: clamp(44px, 7.5vw, 116px);
    font-weight: 800; line-height: 0.95; letter-spacing: 0.1em;
    color: #fff;
  }
  .about-h1 span { display: block; }
  .about-h1 .dim { color: #fff; }
  .about-hero-desc {
    max-width: 560px;
    font-size: clamp(15px, 1.3vw, 18px); font-weight: 300;
    line-height: 1.8; color: rgba(255,255,255,0.62);
    margin-top: 48px; letter-spacing: 0.03em;
  }
  .about-hero-rule {
    width: 100%; height: 1px;
    background: rgba(255,255,255,0.07); margin-top: 64px;
  }
  .about-hero-meta {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 28px;
  }
  .about-hero-label {
    font-size: 11px; font-weight: 600; letter-spacing: 0.18em;
    text-transform: uppercase; color: rgba(255,255,255,0.28);
  }
  @media (max-width: 768px) { .about-hero { padding: 0 24px 60px; } .about-hero-bg { font-size: 38vw; } }
  @media (max-width: 480px) { .about-h1 { font-size: clamp(28px, 9vw, 40px); letter-spacing: 0.04em; } }

  /* ── STATS BAR ─────────────────────────────────────────────── */
  .stats-bar {
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .stat-item {
    padding: 56px 48px;
    border-right: 1px solid rgba(255,255,255,0.06);
  }
  .stat-item:last-child { border-right: none; }
  .stat-value {
    font-family: var(--font-heading);
    font-size: clamp(40px, 5.5vw, 72px);
    font-weight: 900; letter-spacing: -0.04em;
    color: #fff; line-height: 1; margin-bottom: 10px;
  }
  .stat-label {
    font-size: 13px; font-weight: 500;
    color: rgba(255,255,255,0.38); letter-spacing: 0.06em;
  }
  @media (max-width: 1024px) {
    .stats-bar { grid-template-columns: repeat(2, 1fr); }
    .stat-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.06); }
    .stat-item:nth-child(odd) { border-right: 1px solid rgba(255,255,255,0.06); }
    .stat-item:last-child { border-bottom: none; }
    .stat-item:nth-last-child(2) { border-bottom: none; }
  }
  @media (max-width: 640px) {
    .stats-bar { grid-template-columns: repeat(2, 1fr); }
    .stat-item { padding: 36px 24px; }
  }

  /* ── SECTION COMMON ──────────────────────────────────────── */
  .about-section {
    padding: 120px 52px;
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .about-section-inner { max-width: 1200px; margin: 0 auto; }
  .section-kicker {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.35);
    display: block; margin-bottom: 20px;
  }
  .section-h2 {
    font-family: var(--font-heading);
    font-size: clamp(32px, 4.5vw, 64px);
    font-weight: 700; line-height: 1.02; letter-spacing: 0.04em; color: #fff;
  }
  @media (max-width: 768px) { .about-section { padding: 80px 24px; } }

  /* ── MISSION ─────────────────────────────────────────────── */
  .mission-layout {
    display: grid; grid-template-columns: 1fr 1.8fr;
    gap: 80px; align-items: start; margin-top: 72px;
  }
  .mission-sticky { position: sticky; top: 120px; }
  .mission-body {
    font-size: clamp(15px, 1.3vw, 18px);
    font-weight: 300; line-height: 1.85;
    color: rgba(255,255,255,0.65); letter-spacing: 0.03em;
  }
  .mission-body strong { font-weight: 600; color: #fff; }
  .mission-body p + p { margin-top: 28px; }
  @media (max-width: 1024px) { .mission-layout { grid-template-columns: 1fr; gap: 40px; } .mission-sticky { position: static; } }

  /* ── VALUES ──────────────────────────────────────────────── */
  .values-grid {
    display: grid; grid-template-columns: repeat(2, 1fr);
    gap: 2px; margin-top: 72px;
  }
  .value-card {
    background: #111114; padding: 56px 52px;
    position: relative; overflow: hidden;
  }
  .value-num {
    font-size: 11px; font-weight: 700; letter-spacing: 0.22em;
    text-transform: uppercase; color: rgba(255,255,255,0.28);
    margin-bottom: 24px; display: block;
  }
  .value-title {
    font-family: var(--font-heading);
    font-size: clamp(20px, 2vw, 28px);
    font-weight: 700; letter-spacing: -0.02em;
    color: #fff; margin-bottom: 18px; line-height: 1.1;
  }
  .value-body {
    font-size: 15px; font-weight: 300; line-height: 1.82;
    color: rgba(255,255,255,0.58); letter-spacing: 0.03em;
  }
  @media (max-width: 768px) { .values-grid { grid-template-columns: 1fr; } .value-card { padding: 40px 32px; } }

  /* ── APPROACH ────────────────────────────────────────────── */
  .approach-layout {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 2px; margin-top: 72px;
  }
  .approach-card {
    background: #0e0e10;
    padding: 48px 40px;
    border: 1px solid rgba(255,255,255,0.06);
    position: relative;
  }
  .approach-icon {
    font-size: 22px; color: rgba(255,255,255,0.55);
    margin-bottom: 28px; display: block;
  }
  .approach-title {
    font-family: var(--font-heading);
    font-size: clamp(17px, 1.6vw, 22px);
    font-weight: 700; letter-spacing: -0.02em;
    color: #fff; margin-bottom: 14px;
  }
  .approach-body {
    font-size: 14px; font-weight: 300;
    line-height: 1.82; color: rgba(255,255,255,0.58); letter-spacing: 0.03em;
  }
  @media (max-width: 1024px) { .approach-layout { grid-template-columns: 1fr; } }

  /* ── CTA ─────────────────────────────────────────────────── */
  .about-cta {
    padding: 160px 52px; text-align: center;
    border-top: 1px solid rgba(255,255,255,0.06);
    position: relative; overflow: hidden;
  }
  .about-cta-kicker {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.35);
    margin-bottom: 28px; display: block;
  }
  .about-cta-h2 {
    font-family: var(--font-heading);
    font-size: clamp(38px, 6.5vw, 100px);
    font-weight: 800; letter-spacing: 0.1em; line-height: 0.95;
    color: #fff; margin-bottom: 52px;
  }
  .about-cta-actions {
    display: flex; align-items: center; justify-content: center;
    gap: 16px; flex-wrap: wrap;
  }
  .about-btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 18px 52px; background: #fff; color: #000;
    border-radius: 100px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    text-decoration: none;
    transition: transform 0.28s ease, box-shadow 0.28s ease;
  }
  .about-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 20px 56px rgba(255,255,255,0.16); }
  .about-btn-outline {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 18px 52px; background: transparent; color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 100px; font-size: 11px; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase;
    text-decoration: none;
    transition: border-color 0.28s ease, color 0.28s ease;
  }
  .about-btn-outline:hover { border-color: rgba(255,255,255,0.55); color: rgba(255,255,255,0.88); }
  @media (max-width: 768px) { .about-cta { padding: 100px 24px; } .about-cta-actions { flex-direction: column; } }

  /* ── REVEAL ──────────────────────────────────────────────── */
  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }
  .reveal-delay-4 { transition-delay: 0.4s; }
`;

const VALUES = [
  {
    num: "01", title: "Craft before output.",
    body: "We obsess over the details most people skip — because quality compounds. A pixel-perfect button signals the same care you'll get in strategy.",
  },
  {
    num: "02", title: "Honest over impressive.",
    body: "We'd rather tell you something won't work than charge you for it. Every recommendation we make is one we'd make if it were our own business.",
  },
  {
    num: "03", title: "Systems, not one-offs.",
    body: "Everything we deliver is designed to scale. A brand that breaks at new touchpoints, or a site you can't edit — that's not a deliverable, it's a liability.",
  },
  {
    num: "04", title: "You own it after.",
    body: "All files, all code, all accounts — in your hands when the project closes. No lock-in, no dependency, no monthly fees on work we already did.",
  },
];

const APPROACH = [
  {
    icon: "ri-compass-3-line",
    title: "Discovery first.",
    body: "Every engagement starts with a deep-dive into your business, audience, and goals. We ask uncomfortable questions so we build the right thing.",
  },
  {
    icon: "ri-layout-masonry-line",
    title: "Design as strategy.",
    body: "We don't separate design from business. Every visual decision is tied to a conversion goal, a user behaviour, or a brand principle.",
  },
  {
    icon: "ri-line-chart-line",
    title: "Measured always.",
    body: "If it can't be tracked, it can't be improved. We build reporting into every project so you always know what's working and why.",
  },
];

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => { document.title = "About — Control X Tech"; }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add("visible"); }),
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    rootRef.current?.querySelectorAll<HTMLElement>(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page" ref={rootRef}>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="about-hero">
        <span className="about-eyebrow reveal">About Control X Tech</span>
        <h1 className="about-h1">
          <span className="reveal reveal-delay-1">We build what</span>
          <span className="reveal reveal-delay-2 dim">others only imagine.</span>
        </h1>
        <p className="about-hero-desc reveal reveal-delay-3">
          Control X Tech is a full-service digital studio. We combine brand strategy, design,
          engineering, and growth into one team — so nothing gets lost in the handoff.
        </p>
      </section>

      {/* ── STATS ─────────────────────────────────────────── */}
      <div className="stats-bar">
        {[
          { value: "6+",   label: "Services delivered" },
          { value: "40+",  label: "Projects shipped"   },
          { value: "3+",   label: "Years of craft"     },
          { value: "100%", label: "Client retention"   },
        ].map((s, i) => (
          <div key={i} className="stat-item reveal">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── MISSION ───────────────────────────────────────── */}
      <section className="about-section">
        <div className="about-section-inner">
          <div className="mission-layout">
            <div className="mission-sticky">
              <span className="section-kicker reveal">Our mission</span>
              <h2 className="section-h2 reveal reveal-delay-1">Why we exist.</h2>
            </div>
            <div className="mission-body reveal reveal-delay-2">
              <p>
                Most businesses work with three or four agencies to cover what they need — a branding studio,
                a dev shop, an ads agency, an SEO consultant. <strong>Each one speaks a different language,
                bills independently, and has no stake in how the others are performing.</strong>
              </p>
              <p>
                We built Control X Tech to close that gap. Design, engineering, marketing, and automation
                under one roof means nothing falls through the cracks — and everything we build actually
                connects to everything else.
              </p>
              <p>
                We&apos;re not a big agency trying to be boutique. We&apos;re a small, focused team that takes
                on fewer clients so we can go deeper on each one. <strong>Every project gets our best work,
                not our available resource.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────────── */}
      <section className="about-section">
        <div className="about-section-inner">
          <span className="section-kicker reveal">How we operate</span>
          <h2 className="section-h2 reveal reveal-delay-1">What we stand for.</h2>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div key={i} className={`value-card reveal reveal-delay-${i + 2}`} data-num={v.num}>
                <span className="value-num">{v.num}</span>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-body">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH ──────────────────────────────────────── */}
      <section className="about-section">
        <div className="about-section-inner">
          <span className="section-kicker reveal">How we work</span>
          <h2 className="section-h2 reveal reveal-delay-1">Our approach.</h2>
          <div className="approach-layout">
            {APPROACH.map((a, i) => (
              <div key={i} className={`approach-card reveal reveal-delay-${i + 2}`}>
                <i className={`${a.icon} approach-icon`} />
                <h3 className="approach-title">{a.title}</h3>
                <p className="approach-body">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="about-cta">
        <span className="about-cta-kicker reveal">Ready when you are</span>
        <h2 className="about-cta-h2 reveal reveal-delay-1">
          Let&apos;s build<br />something real.
        </h2>
        <div className="about-cta-actions reveal reveal-delay-2">
          <Link href="/contact" className="about-btn-primary">Start a project ↗</Link>
          <Link href="/services" className="about-btn-outline">See our services</Link>
        </div>
      </section>
    </div>
  );
}
