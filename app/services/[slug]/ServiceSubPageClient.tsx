"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SERVICES_MAP } from "@/lib/services";
import { SERVICE_IMAGES } from "@/lib/service-images";

/* ─── Styles ─────────────────────────────────────────────────────────────────── */

const STYLES = `
  .ssp { background: #0B0B0D; color: #fff; font-family: var(--font-body); overflow-x: clip; }

  /* reveal */
  .reveal { opacity: 0; transform: translateY(48px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }
  .reveal-delay-4 { transition-delay: 0.4s; }
  .reveal-delay-5 { transition-delay: 0.5s; }
  .reveal-delay-6 { transition-delay: 0.6s; }
  .reveal-delay-7 { transition-delay: 0.7s; }

  /* back nav */
  .ssp-back { position: fixed; top: 0; left: 0; right: 0; z-index: 9100; height: 82px; padding: 0 52px 0 196px; display: flex; align-items: center; pointer-events: none; }
  .ssp-back a { pointer-events: all; display: inline-flex; align-items: center; gap: 8px; color: rgba(255,255,255,0.35); font-size: 10px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; text-decoration: none; transition: color 0.2s; }
  .ssp-back a:hover { color: #fff; }
  @media (max-width: 1024px) { .ssp-back { height: 66px; padding: 0 32px 0 168px; } }
  @media (max-width: 768px)  { .ssp-back { height: 56px; padding: 0 24px 0 148px; } }

  /* ── HERO ──────────────────────────────────────────────────────────── */
  .ssp-hero { min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; justify-content: flex-end; padding: 0 52px 80px; position: relative; overflow: hidden; }
  .hero-eyebrow { font-size: 12px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 24px; display: block; }
  .hero-h1 { font-size: clamp(48px, 8vw, 124px); font-weight: 800; line-height: 0.95; letter-spacing: 0.1em; color: #fff; margin-bottom: 0; font-family: var(--font-heading); }
  .hero-h1 span { display: block; }
  .hero-h1 .accent { color: var(--svc-color); }
  .hero-desc { max-width: 540px; font-size: clamp(15px, 1.3vw, 18px); font-weight: 300; line-height: 1.8; color: rgba(255,255,255,0.65); margin-top: 40px; letter-spacing: 0.03em; }
  .hero-rule { width: 100%; height: 1px; background: rgba(255,255,255,0.07); margin-top: 64px; }
  @media (max-width: 1024px) {
    .hero-h1 { font-size: clamp(38px, 5.5vw, 68px); }
    .hero-desc { margin-top: 28px; font-size: clamp(14px, 1.8vw, 17px); }
    .hero-rule { margin-top: 44px; }
    .hero-eyebrow { margin-bottom: 18px; }
  }
  @media (max-width: 768px) {
    .hero-h1 { font-size: clamp(34px, 8vw, 52px); letter-spacing: 0.06em; }
    .hero-desc { margin-top: 20px; max-width: 100%; }
    .hero-rule { margin-top: 36px; }
  }
  .hero-meta { display: flex; justify-content: space-between; align-items: center; padding-top: 28px; }
  .hero-meta-label { font-size: 11px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.3); }
  .hero-scroll-indicator { display: flex; align-items: center; gap: 10px; font-size: 11px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.3); }
  .hero-scroll-line { width: 40px; height: 1px; background: rgba(255,255,255,0.15); }
  .hero-bg-img { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
  .hero-bg-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(11,11,13,0.72) 0%, rgba(11,11,13,0.18) 50%, rgba(11,11,13,0.06) 100%); }
  .ssp-hero > *:not(.hero-bg-img) { position: relative; z-index: 2; }
  @media (max-width: 1024px) { .ssp-hero { padding: 0 40px 72px; } }
  @media (max-width: 768px)  { .ssp-hero { padding: 0 24px 56px; } }

  /* ── SECTION COMMON ────────────────────────────────────────────────── */
  .ssp-section { padding: 120px 52px; border-top: 1px solid rgba(255,255,255,0.06); }
  .ssp-section-inner { max-width: 1200px; margin: 0 auto; }
  .section-label { font-size: 11px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-bottom: 20px; display: block; }
  .section-heading { font-size: clamp(32px, 4vw, 58px); font-weight: 700; line-height: 1.05; letter-spacing: 0.04em; color: #fff; font-family: var(--font-heading); }
  @media (max-width: 1024px) { .ssp-section { padding: 96px 40px; } }
  @media (max-width: 768px)  { .ssp-section { padding: 72px 24px; } }

  /* ── PAIN POINTS ────────────────────────────────────────────────────── */
  .pain-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-top: 64px; }
  .pain-card { background: #111114; padding: 48px 40px; position: relative; overflow: hidden; }
  .pain-card::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 2px; background: var(--svc-color); transform: scaleX(0); transform-origin: left; transition: transform 0.4s cubic-bezier(0.16,1,0.3,1); }
  .pain-card:hover::after { transform: scaleX(1); }
  .pain-num { font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(255,255,255,0.3); margin-bottom: 28px; display: block; }
  .pain-title { font-size: clamp(18px, 1.8vw, 24px); font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; color: #fff; margin-bottom: 16px; }
  .pain-body { font-size: 15px; font-weight: 300; line-height: 1.8; color: rgba(255,255,255,0.62); letter-spacing: 0.03em; }
  @media (max-width: 1024px) { .pain-grid { grid-template-columns: 1fr; gap: 2px; } .pain-card { padding: 40px 32px; } }

  /* ── PROCESS ────────────────────────────────────────────────────────── */
  /* align-items intentionally omitted — steps col uses align-self:start,
     visual-col defaults to stretch so sticky has the full row height to travel */
  .process-layout { display: grid; grid-template-columns: 1fr 2fr; gap: 80px; margin-top: 64px; }
  .process-steps { display: flex; flex-direction: column; gap: 0; align-self: start; }
  .process-visual-col { /* stretches to row height by default */ }
  .process-step { display: flex; gap: 28px; padding: 32px 0; border-bottom: 1px solid rgba(255,255,255,0.06); cursor: pointer; transition: opacity 0.3s; }
  .process-step:first-child { padding-top: 0; }
  .process-step:last-child { border-bottom: none; }
  .process-step.dim { opacity: 0.3; }
  .process-step-num { font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: var(--svc-color); min-width: 32px; padding-top: 3px; }
  .process-step-content { flex: 1; }
  .process-step-title { font-size: 17px; font-weight: 600; color: #fff; margin-bottom: 8px; }
  .process-step-body { font-size: 15px; font-weight: 300; line-height: 1.8; color: rgba(255,255,255,0.62); letter-spacing: 0.03em; }
  .process-visual { position: sticky; top: 120px; background: #111114; border-radius: 20px; padding: 60px; display: flex; align-items: center; justify-content: center; min-height: 380px; overflow: hidden; }
  .process-vis-img-stack { position: absolute; inset: 0; border-radius: 20px; overflow: hidden; }
  .process-vis-img { position: absolute; inset: 0; opacity: 0; transition: opacity 0.55s cubic-bezier(0.16,1,0.3,1); object-fit: cover; width: 100%; height: 100%; }
  .process-vis-img.active { opacity: 1; }
  .process-vis-label { position: absolute; bottom: 0; left: 0; right: 0; padding: 20px 32px; font-size: 15px; font-weight: 600; color: #fff; text-align: left; z-index: 2; letter-spacing: -0.01em; background: linear-gradient(to top, rgba(11,11,13,0.78) 0%, transparent 100%); border-radius: 0 0 20px 20px; }
  /* Inline step image — hidden on desktop (sticky panel handles it), shown on tablet/mobile */
  .process-step-img { display: none; margin-top: 18px; border-radius: 14px; overflow: hidden; position: relative; height: clamp(180px, 48vw, 280px); }
  @media (max-width: 1024px) {
    /* Mobile/tablet: pin the visual "camera" below the heading and let the
       steps scroll past it. The COLUMN is sticky (its containing block spans
       the whole layout) so the panel travels the full step list. */
    .process-layout { display: flex; flex-direction: column; gap: 0; margin-top: 44px; }
    .process-visual-col {
      display: block; order: -1;
      position: sticky; top: 78px; z-index: 5;
      margin-bottom: 24px;
    }
    .process-visual {
      position: relative; top: 0;
      min-height: 0; height: clamp(220px, 42vh, 360px);
      padding: 0; border-radius: 16px;
    }
    .process-step-img { display: none; }
    /* Tail spacer so the final step can reach the active zone before the
       sticky panel releases. */
    .process-steps::after { content: ''; display: block; height: 26vh; }
    .process-step.dim { opacity: 0.3; }
  }
  @media (max-width: 768px) {
    .process-visual-col { top: 64px; }
    .process-visual { height: clamp(200px, 40vh, 320px); border-radius: 14px; }
    .process-step { padding: 26px 0; }
  }

  /* ── CAPABILITIES ────────────────────────────────────────────────────── */
  .cap-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px; margin-top: 64px; }
  .cap-card { background: #111114; padding: 52px 48px; position: relative; overflow: hidden; transition: background 0.3s; }
  .cap-card:hover { background: #16161A; }
  .cap-icon {
    font-size: 22px; margin-bottom: 28px; display: block;
    color: var(--svc-color);
    opacity: 0.75;
    transition: opacity 0.2s ease;
  }
  .cap-card:hover .cap-icon { opacity: 1; }
  .cap-title { font-size: clamp(18px, 1.6vw, 22px); font-weight: 600; letter-spacing: -0.02em; color: #fff; margin-bottom: 14px; }
  .cap-body { font-size: 15px; font-weight: 300; line-height: 1.8; color: rgba(255,255,255,0.62); letter-spacing: 0.03em; }
  @media (max-width: 1024px) { .cap-card { padding: 40px 36px; } }
  @media (max-width: 768px)  { .cap-grid { grid-template-columns: 1fr; } .cap-card { padding: 32px 24px; } }

  /* ── RESULTS ────────────────────────────────────────────────────────── */
  .results-section { background: var(--svc-color); }
  .results-section .section-label { color: rgba(0,0,0,0.4); }
  .results-section .section-heading { color: #000; }
  .results-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; margin-top: 64px; background: rgba(0,0,0,0.1); }
  .result-card { background: var(--svc-color); padding: 52px 40px; }
  .result-val { font-size: clamp(44px, 6vw, 88px); font-weight: 900; letter-spacing: -0.05em; color: #000; line-height: 1; margin-bottom: 12px; }
  .result-label { font-size: 14px; font-weight: 700; color: rgba(0,0,0,0.65); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px; }
  .result-sub { font-size: 13px; font-weight: 400; color: rgba(0,0,0,0.5); line-height: 1.55; }
  @media (max-width: 1024px) { .results-grid { grid-template-columns: 1fr; } .result-card { padding: 40px 32px; } }
  @media (max-width: 768px)  { .result-card { padding: 32px 24px; } }

  /* ── TECH ────────────────────────────────────────────────────────────── */
  .tech-grid { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 56px; }
  .tech-chip { display: flex; flex-direction: column; gap: 4px; padding: 16px 22px; background: #111114; border: 1px solid rgba(255,255,255,0.07); border-radius: 10px; transition: border-color 0.2s, background 0.2s; }
  .tech-chip:hover { background: #16161A; border-color: rgba(255,255,255,0.14); }
  .tech-chip-name { font-size: 14px; font-weight: 600; color: #fff; }
  .tech-chip-cat { font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.38); }

  /* ── WHY US ──────────────────────────────────────────────────────────── */
  .why-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 48px 80px; margin-top: 64px; }
  .why-item-num { font-size: 11px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--svc-color); margin-bottom: 16px; display: block; }
  .why-item-title { font-size: clamp(17px, 1.6vw, 21px); font-weight: 600; letter-spacing: -0.01em; color: #fff; margin-bottom: 10px; }
  .why-item-body { font-size: 15px; font-weight: 300; line-height: 1.75; color: rgba(255,255,255,0.55); }
  @media (max-width: 1024px) { .why-grid { gap: 32px 48px; } }
  @media (max-width: 768px)  { .why-grid { grid-template-columns: 1fr; gap: 32px; } }

  /* ── FAQ ──────────────────────────────────────────────────────────────── */
  .faq-list { margin-top: 64px; }
  .faq-item { border-bottom: 1px solid rgba(255,255,255,0.07); }
  .faq-question { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 28px 0; background: none; border: none; color: #fff; font-size: clamp(16px, 1.4vw, 19px); font-weight: 500; letter-spacing: -0.01em; text-align: left; cursor: pointer; gap: 24px; transition: color 0.2s; }
  .faq-question:hover { color: rgba(255,255,255,0.8); }
  .faq-arrow { width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 14px; transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), background 0.2s, border-color 0.2s; }
  .faq-item.open .faq-arrow { transform: rotate(45deg); background: var(--svc-color); border-color: var(--svc-color); color: #000; }
  .faq-answer { overflow: hidden; max-height: 0; transition: max-height 0.4s cubic-bezier(0.16,1,0.3,1); }
  .faq-answer-inner { padding-bottom: 28px; font-size: 16px; font-weight: 300; line-height: 1.82; color: rgba(255,255,255,0.62); max-width: 640px; letter-spacing: 0.03em; }

  /* ── CTA ──────────────────────────────────────────────────────────────── */
  .ssp-cta { padding: 160px 52px; text-align: center; border-top: 1px solid rgba(255,255,255,0.06); position: relative; overflow: hidden; }
  .cta-bg-img { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
  .cta-bg-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(11,11,13,0.52) 0%, rgba(11,11,13,0.38) 50%, rgba(11,11,13,0.65) 100%); z-index: 1; }
  .cta-label { font-size: 12px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.45); margin-bottom: 24px; display: block; position: relative; z-index: 2; }
  .cta-headline { font-size: clamp(34px, 5.5vw, 88px); font-weight: 800; letter-spacing: 0.1em; line-height: 0.97; color: #fff; margin-bottom: 48px; position: relative; z-index: 2; font-family: var(--font-heading); }
  .cta-btn { display: inline-flex; align-items: center; gap: 12px; padding: 20px 52px; background: #fff; color: #000; border-radius: 100px; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none; transition: transform 0.3s, box-shadow 0.3s; position: relative; z-index: 2; }
  .cta-btn:hover { transform: translateY(-3px); box-shadow: 0 24px 64px rgba(255,255,255,0.15); }
  .cta-note { margin-top: 20px; font-size: 13px; color: rgba(255,255,255,0.35); position: relative; z-index: 2; }
  @media (max-width: 1024px) { .ssp-cta { padding: 120px 40px; } }
  @media (max-width: 768px)  { .ssp-cta { padding: 88px 24px; } }
`;

/* ─── FAQ Component ──────────────────────────────────────────────────────────── */

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (answerRef.current) {
      answerRef.current.style.maxHeight = open ? `${answerRef.current.scrollHeight}px` : "0";
    }
  }, [open]);

  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span className="faq-arrow">+</span>
      </button>
      <div className="faq-answer" ref={answerRef}>
        <p className="faq-answer-inner">{a}</p>
      </div>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────────────────────────── */

export default function ServiceSubPageClient({ slug }: { slug: string }) {
  const service = SERVICES_MAP[slug];
  const [activeStep, setActiveStep] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!service) return;

    // Lenis smooth scroll — skip on touch-primary devices (native scroll is smooth enough)
    let lenis: InstanceType<typeof import("lenis").default> | null = null;
    let rafId = 0;
    const hasHover = window.matchMedia("(hover: hover)").matches;
    if (hasHover) {
      import("lenis").then((mod) => {
        const Lenis = mod.default;
        lenis = new Lenis({ duration: 1.4, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        const tick = (time: number) => { lenis!.raf(time); rafId = requestAnimationFrame(tick); };
        rafId = requestAnimationFrame(tick);
      });
    }

    // Scroll reveal via IntersectionObserver
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { (e.target as HTMLElement).classList.add("visible"); } }),
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );
    const container = rootRef.current ?? document;
    container.querySelectorAll<HTMLElement>(".reveal").forEach(el => revealObserver.observe(el));

    // Auto-advance process image as user scrolls through steps.
    // On mobile/tablet the visual is pinned at the top, so the "active" reading
    // zone sits lower in the viewport (below the pinned panel).
    const isCompact = window.matchMedia("(max-width: 1024px)").matches;
    const stepRootMargin = isCompact ? "-55% 0px -35% 0px" : "-25% 0px -65% 0px";
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.stepIdx);
            if (!isNaN(idx)) setActiveStep(idx);
          }
        });
      },
      { threshold: 0, rootMargin: stepRootMargin }
    );
    container.querySelectorAll<HTMLElement>(".process-step[data-step-idx]").forEach(el => stepObserver.observe(el));

    return () => {
      cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
      revealObserver.disconnect();
      stepObserver.disconnect();
    };
  }, [service]);

  if (!service) notFound();

  const color = service.color;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <div className="ssp" ref={rootRef} style={{ "--svc-color": color } as React.CSSProperties}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Back nav */}
      <div className="ssp-back">
        <Link href="/services">← All Services</Link>
      </div>

      {/* ── 1. HERO ────────────────────────────────────────────────── */}
      <section className="ssp-hero">
        {SERVICE_IMAGES[slug] && (
          <div className="hero-bg-img">
            <Image
              src={SERVICE_IMAGES[slug].hero}
              alt=""
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover" }}
              aria-hidden
            />
          </div>
        )}
        <span className="hero-eyebrow reveal">{service.tagline}</span>
        <h1 className="hero-h1">
          <span className="reveal reveal-delay-1">{service.heroLine1}</span>
          <span className="reveal reveal-delay-2 accent">{service.heroLine2}</span>
        </h1>
        <p className="hero-desc reveal reveal-delay-3">{service.heroDesc}</p>

      </section>

      {/* ── 2. PAIN POINTS ─────────────────────────────────────────── */}
      <section className="ssp-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">The problem</span>
          <h2 className="section-heading reveal reveal-delay-1">What&apos;s holding you back.</h2>
          <div className="pain-grid">
            {service.painPoints.map((p, i) => (
              <div key={i} className={`pain-card reveal reveal-delay-${i + 2}`}>
                <span className="pain-num">0{i + 1}</span>
                <h3 className="pain-title">{p.title}</h3>
                <p className="pain-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. PROCESS ─────────────────────────────────────────────── */}
      <section className="ssp-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">Our process</span>
          <h2 className="section-heading reveal reveal-delay-1">How we get there.</h2>
          <div className="process-layout">
            <div className="process-steps reveal reveal-delay-2">
              {service.process.map((s, i) => (
                <div
                  key={i}
                  data-step-idx={i}
                  className={`process-step${i !== activeStep ? " dim" : ""}`}
                  onMouseEnter={() => setActiveStep(i)}
                  onClick={() => setActiveStep(i)}
                >
                  <span className="process-step-num">{s.step}</span>
                  <div className="process-step-content">
                    <div className="process-step-title">{s.title}</div>
                    <div className="process-step-body">{s.body}</div>
                    {SERVICE_IMAGES[slug]?.steps[i] && (
                      <div className="process-step-img">
                        <Image
                          src={SERVICE_IMAGES[slug].steps[i]}
                          alt={s.title}
                          fill
                          style={{ objectFit: "cover" }}
                          sizes="(max-width: 768px) 85vw, (max-width: 1024px) 88vw, 0px"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="process-visual-col">
            <div className="process-visual">
              {SERVICE_IMAGES[slug] && (
                <div className="process-vis-img-stack">
                  {SERVICE_IMAGES[slug].steps.map((src, i) => (
                    <Image
                      key={i}
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className={`process-vis-img object-cover${i === activeStep ? " active" : ""}`}
                      aria-hidden
                    />
                  ))}
                </div>
              )}
              <span className="process-vis-label">{service.process[activeStep]?.title}</span>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. CAPABILITIES ────────────────────────────────────────── */}
      <section className="ssp-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">What we deliver</span>
          <h2 className="section-heading reveal reveal-delay-1">Capabilities.</h2>
          <div className="cap-grid">
            {service.capabilities.map((c, i) => (
              <div key={i} className={`cap-card reveal reveal-delay-${i + 2}`}>
                <i className={`${c.icon} cap-icon`} />
                <h3 className="cap-title">{c.title}</h3>
                <p className="cap-body">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. RESULTS ─────────────────────────────────────────────── */}
      <section className="ssp-section results-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">Proof of work</span>
          <h2 className="section-heading reveal reveal-delay-1">Numbers that matter.</h2>
          <div className="results-grid">
            {service.results.map((r, i) => (
              <div key={i} className={`result-card reveal reveal-delay-${i + 2}`}>
                <div className="result-val">{r.value}</div>
                <div className="result-label">{r.label}</div>
                <div className="result-sub">{r.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TECH ECOSYSTEM ──────────────────────────────────────── */}
      <section className="ssp-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">Technology</span>
          <h2 className="section-heading reveal reveal-delay-1">Our stack.</h2>
          <div className="tech-grid">
            {service.tech.map((t, i) => (
              <div key={i} className={`tech-chip reveal reveal-delay-${Math.min(i + 2, 7)}`}>
                <span className="tech-chip-name">{t.name}</span>
                <span className="tech-chip-cat">{t.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. WHY US ──────────────────────────────────────────────── */}
      <section className="ssp-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">Why us</span>
          <h2 className="section-heading reveal reveal-delay-1">What makes us different.</h2>
          <div className="why-grid">
            {service.why.map((w, i) => (
              <div key={i} className={`why-item reveal reveal-delay-${i + 2}`}>
                <span className="why-item-num">0{i + 1}</span>
                <h3 className="why-item-title">{w.title}</h3>
                <p className="why-item-body">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. FAQ ─────────────────────────────────────────────────── */}
      <section className="ssp-section">
        <div className="ssp-section-inner">
          <span className="section-label reveal">Questions</span>
          <h2 className="section-heading reveal reveal-delay-1">Common questions.</h2>
          <div className="faq-list reveal reveal-delay-2">
            {service.faq.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. CTA ─────────────────────────────────────────────────── */}
      <section className="ssp-cta">
        {SERVICE_IMAGES[slug] && (
          <div className="cta-bg-img">
            <Image
              src={SERVICE_IMAGES[slug].cta}
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: "cover" }}
              aria-hidden
            />
          </div>
        )}
        <span className="cta-label reveal">Get started</span>
        <h2 className="cta-headline reveal reveal-delay-1">{service.ctaLine}</h2>
        <Link href="/contact" className="cta-btn reveal reveal-delay-2">
          Start a project ↗
        </Link>
      </section>
    </div>
  );
}
