"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

/* ─── Data ─────────────────────────────────────────────────────────────── */
const TEAM = [
  { name: "Fahad Khan",  role: "CEO",                              initials: "AM", bio: "Leads the vision, sets the standard, and shapes every client relationship." },
  { name: "Shahryar Duggal",   role: "COO",                              initials: "OO", bio: "Keeps operations precise so the creative side can breathe." },
  { name: "Badia Khalid",   role: "Art Director",                     initials: "AD", bio: "Translates briefs into visual languages clients didn't know they needed." },
  { name: "Muneeb Waheed",   role: "Video Editor",                     initials: "VE", bio: "Finds the story in every frame and makes it move." },
  { name: "Aadil Ali",   role: "Sales Director",                  initials: "S1", bio: "Builds pipelines and relationships with the same precision." },
  { name: "Ahmed Ejaz ",   role: "Sales Associate",                  initials: "S2", bio: "Turns first conversations into long-term partnerships." },
  { name: "Mutahir",   role: "Sales Intern",                     initials: "SI", bio: "Learning fast. Already adding real value." },
  { name: "Awais Ashraf",   role: "Website Director",                 initials: "WD", bio: "Architects digital experiences that perform as well as they look." },
  { name: "Awab ul Mujtaba",   role: "Associate Website Developer",      initials: "AW", bio: "Writes the code that brings designs to life." },
];

const DISCIPLINES = ["Design", "Sales", "Direction", "Video", "Branding", "Development", "Operations", "Web", "Strategy"];

/* ─── Styles ────────────────────────────────────────────────────────────── */
const STYLES = `
  /* ── Base ───────────────────────────────────────────────────── */
  .ppl-page {
    background: #0B0B0D; color: #fff;
    font-family: var(--font-body); overflow-x: clip;
  }

  /* ── Hero ───────────────────────────────────────────────────── */
  .ppl-hero {
    min-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end;
    padding: 0 80px 80px; position: relative; overflow: hidden;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .ppl-hero-bg { position: absolute; inset: 0; z-index: 0; }
  .ppl-hero-bg::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(11,11,13,0.82) 0%, rgba(11,11,13,0.32) 50%, rgba(11,11,13,0.12) 100%);
  }
  .ppl-hero-content { position: relative; z-index: 1; }
  .ppl-eyebrow {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.3);
    display: block; margin-bottom: 36px;
    opacity: 0;
  }
  .ppl-h1 {
    font-family: var(--font-heading);
    font-size: clamp(48px, 8vw, 118px);
    font-weight: 800; line-height: 0.95; letter-spacing: 0.1em;
  }
  .ppl-line { overflow: hidden; }
  .ppl-line-inner { display: block; }
  .ppl-dim { color: #fff; }
  .ppl-hero-meta {
    position: relative; z-index: 1; margin-top: 64px;
    display: flex; align-items: center; gap: 0;
    font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
    color: rgba(255,255,255,0.25); opacity: 0;
  }
  .ppl-hero-meta-item { padding-right: 32px; }
  .ppl-hero-meta-item + .ppl-hero-meta-item { padding-left: 32px; border-left: 1px solid rgba(255,255,255,0.1); }
  .ppl-hero-scroll { margin-left: auto; padding-right: 0; }
  @media (max-width: 768px) {
    .ppl-hero { padding: 0 24px 56px; }
    .ppl-hero-scroll { display: none; }
  }

  /* ── Marquee ─────────────────────────────────────────────────── */
  .ppl-marquee {
    overflow: hidden; padding: 18px 0;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    background: rgba(255,255,255,0.018);
  }
  .ppl-marquee-inner {
    display: flex; align-items: center; white-space: nowrap; width: max-content;
  }
  .ppl-mq-item {
    font-size: 11px; font-weight: 600; letter-spacing: 0.22em;
    text-transform: uppercase; color: rgba(255,255,255,0.28); padding: 0 28px;
  }
  .ppl-mq-sep { color: rgba(255,255,255,0.12); }

  /* ── Team section ────────────────────────────────────────────── */
  .ppl-team {
    padding: 96px 0 0; overflow: hidden;
  }
  .ppl-team-hdr {
    padding: 0 80px 72px;
    display: flex; align-items: flex-end; justify-content: space-between;
  }
  .ppl-team-hdr-left { display: flex; flex-direction: column; }
  .ppl-kicker {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.3);
    display: block; margin-bottom: 16px;
  }
  .ppl-h2 {
    font-family: var(--font-heading);
    font-size: clamp(36px, 4.5vw, 64px);
    font-weight: 700; letter-spacing: 0.04em; line-height: 1; color: #fff;
  }
  .ppl-team-hint {
    font-size: 11px; color: rgba(255,255,255,0.22); letter-spacing: 0.06em;
    text-transform: uppercase; align-self: flex-end; padding-bottom: 4px;
  }
  @media (max-width: 768px) { .ppl-team-hint { display: none; } }

  /* ── Horizontal track ────────────────────────────────────────── */
  .ppl-h-track {
    display: flex; gap: 20px; padding: 0 80px 96px; will-change: transform;
  }

  /* ── Card ────────────────────────────────────────────────────── */
  .ppl-card {
    flex-shrink: 0; width: 360px;
    display: flex; flex-direction: column;
    will-change: transform;
  }
  .ppl-illus {
    border-radius: 6px; overflow: hidden;
    background: #0d0d10;
    border: 1px solid rgba(255,255,255,0.07);
    aspect-ratio: 360 / 308;
    width: 100%; will-change: transform;
    transition: border-color 0.35s ease;
  }
  .ppl-card:hover .ppl-illus { border-color: rgba(255,255,255,0.16); }
  .ppl-illus-svg { width: 100%; height: 100%; display: block; }
  .ppl-card-info { padding: 20px 2px 0; }
  .ppl-card-name {
    font-family: var(--font-heading);
    font-size: clamp(16px, 1.5vw, 20px);
    font-weight: 700; letter-spacing: 0.04em; color: #fff; margin-bottom: 5px;
  }
  .ppl-card-role {
    font-size: 11px; font-weight: 400; letter-spacing: 0.1em;
    color: rgba(255,255,255,0.45); margin-bottom: 10px;
  }
  .ppl-card-bio {
    font-size: 13px; font-weight: 300; line-height: 1.75;
    color: rgba(255,255,255,0.52); letter-spacing: 0.03em;
  }

  /* Mobile: wrap */
  @media (max-width: 1023px) {
    .ppl-h-track { flex-wrap: wrap; padding: 0 24px 56px; gap: 28px 16px; }
    .ppl-card { width: calc(50% - 8px); }
    .ppl-team { padding: 64px 0 0; }
    .ppl-team-hdr { padding: 0 24px 48px; }
  }
  @media (max-width: 540px) {
    .ppl-card { width: 100%; }
  }

  /* ── Progress bar (desktop only) ─────────────────────────────── */
  .ppl-progress {
    height: 1px; background: rgba(255,255,255,0.06);
    position: relative; display: none;
  }
  .ppl-progress-fill {
    position: absolute; inset: 0;
    background: rgba(255,255,255,0.35);
    transform-origin: left; transform: scaleX(0);
  }
  @media (min-width: 1024px) { .ppl-progress { display: block; } }

  /* ── Stats ───────────────────────────────────────────────────── */
  .ppl-stats {
    display: grid; grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .ppl-stat {
    padding: 72px 80px;
    border-right: 1px solid rgba(255,255,255,0.06);
    display: flex; flex-direction: column; gap: 10px;
  }
  .ppl-stat:last-child { border-right: none; }
  .ppl-stat-val {
    font-family: var(--font-heading);
    font-size: clamp(52px, 7vw, 96px);
    font-weight: 900; letter-spacing: -0.04em; color: #fff; line-height: 1;
  }
  .ppl-stat-lbl {
    font-size: 13px; font-weight: 400; color: rgba(255,255,255,0.35);
  }
  @media (max-width: 1024px) {
    .ppl-stats { grid-template-columns: 1fr; }
    .ppl-stat { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.06); padding: 48px 24px; }
    .ppl-stat:last-child { border-bottom: none; }
  }

  /* ── Ethos ───────────────────────────────────────────────────── */
  .ppl-ethos {
    padding: 120px 80px;
    border-top: 1px solid rgba(255,255,255,0.06);
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: start;
    max-width: 1440px; margin: 0 auto;
  }
  .ppl-ethos-h2 {
    font-family: var(--font-heading);
    font-size: clamp(36px, 4.5vw, 64px);
    font-weight: 700; letter-spacing: 0.04em; line-height: 1; color: #fff;
    margin-top: 20px;
  }
  .ppl-ethos-p {
    font-size: 17px; font-weight: 300; line-height: 1.8;
    color: rgba(255,255,255,0.58); margin-bottom: 24px; letter-spacing: 0.03em;
  }
  .ppl-ethos-link {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 11px; font-weight: 700; letter-spacing: 0.16em;
    text-transform: uppercase; color: #fff; text-decoration: none;
    border-bottom: 1px solid rgba(255,255,255,0.18); padding-bottom: 4px;
    transition: border-color 0.25s;
  }
  .ppl-ethos-link:hover { border-color: #fff; }
  @media (max-width: 1024px) {
    .ppl-ethos { grid-template-columns: 1fr; gap: 40px; padding: 80px 24px; }
  }

  /* ── CTA ─────────────────────────────────────────────────────── */
  .ppl-cta {
    padding: 160px 80px; text-align: center;
    border-top: 1px solid rgba(255,255,255,0.06); overflow: hidden;
    position: relative;
  }
  .ppl-cta-bg { position: absolute; inset: 0; z-index: 0; }
  .ppl-cta-bg::after {
    content: ''; position: absolute; inset: 0;
    background: rgba(11,11,13,0.72);
  }
  .ppl-cta > *:not(.ppl-cta-bg) { position: relative; z-index: 1; }
  .ppl-cta-kicker {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.3);
    display: block; margin-bottom: 36px; opacity: 0;
  }
  .ppl-cta-h2 {
    font-family: var(--font-heading);
    font-size: clamp(44px, 7.5vw, 108px);
    font-weight: 800; letter-spacing: 0.1em; line-height: 0.95;
    color: #fff; margin-bottom: 48px;
  }
  .ppl-cta-line { overflow: hidden; }
  .ppl-cta-line-inner { display: block; }
  .ppl-cta-sub {
    font-size: 17px; font-weight: 300; line-height: 1.7;
    color: rgba(255,255,255,0.55); margin-bottom: 52px; opacity: 0; letter-spacing: 0.03em;
  }
  .ppl-cta-btns {
    display: flex; align-items: center; justify-content: center;
    gap: 16px; flex-wrap: wrap; opacity: 0;
  }
  .ppl-btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 18px 52px; background: #fff; color: #000;
    border-radius: 100px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase; text-decoration: none;
    transition: transform 0.28s ease, box-shadow 0.28s ease;
  }
  .ppl-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 20px 56px rgba(255,255,255,0.16); }
  .ppl-btn-outline {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 18px 52px; background: transparent; color: #fff;
    border: 1px solid rgba(255,255,255,0.2); border-radius: 100px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    text-decoration: none; transition: border-color 0.28s ease;
  }
  .ppl-btn-outline:hover { border-color: rgba(255,255,255,0.55); }
  @media (max-width: 768px) { .ppl-cta { padding: 100px 24px; } .ppl-cta-btns { flex-direction: column; } }
  @media (max-width: 480px) {
    .ppl-h1 { font-size: clamp(32px, 10vw, 48px); letter-spacing: 0.04em; }
    .ppl-cta-h2 { font-size: clamp(30px, 9vw, 44px); letter-spacing: 0.04em; }
  }
`;

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function PeoplePage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const magCleanup: Array<() => void> = [];
    let ctx: { revert: () => void } | null = null;

    import("gsap").then(async (gsapMod) => {
      if (cancelled) return;
      const gsap = gsapMod.default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

    /* Magnetic card hover — skip on touch devices (no mouse) */
    const hasHover = window.matchMedia("(hover: hover)").matches;
    if (hasHover) {
      document.querySelectorAll<HTMLElement>(".ppl-card").forEach(card => {
        const inner = card.querySelector<SVGElement>(".ppl-illus-svg");
        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.1;
          const dy = (e.clientY - r.top - r.height / 2) * 0.1;
          gsap.to(card, { x: dx, y: dy, duration: 0.5, ease: "power2.out" });
          if (inner) gsap.to(inner, { x: -dx * 0.4, y: -dy * 0.4, duration: 0.6, ease: "power2.out" });
        };
        const onLeave = () => {
          gsap.to(card, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
          if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
        };
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        magCleanup.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    /* GSAP context — all scroll/tween cleanup */
    ctx = gsap.context(() => {
      /* ── Hero entrance ── */
      gsap.to(".ppl-eyebrow", { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.1 });
      gsap.set(".ppl-line-inner", { y: "110%" });
      gsap.to(".ppl-line-inner", {
        y: "0%", duration: 1.3, stagger: 0.14,
        ease: "power4.out", delay: 0.2,
      });
      gsap.to(".ppl-hero-meta", { opacity: 1, duration: 0.8, ease: "power2.out", delay: 1.5 });



      /* ── Marquee ── */
      gsap.to(".ppl-marquee-inner", {
        x: "-50%", duration: 28, repeat: -1, ease: "none",
      });

      /* ── Horizontal scroll (desktop) / reveal (mobile) ── */
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = rootRef.current?.querySelector<HTMLElement>(".ppl-h-track");
        if (!track) return () => {};

        const hdr = rootRef.current?.querySelector<HTMLElement>(".ppl-team-hdr");
        const hdrH = hdr ? hdr.getBoundingClientRect().height : 0;
        const teamPadTop = 96;
        const sectionHeight = teamPadTop + hdrH;

        const dist = track.scrollWidth - window.innerWidth + 160;

        /* Cards fade in before scroll starts */
        gsap.from(".ppl-card", {
          opacity: 0, y: 48, duration: 1, stagger: 0.07, ease: "power3.out",
          scrollTrigger: { trigger: ".ppl-team", start: `top-=${sectionHeight} 80%` },
        });

        /* Pin + scrub */
        gsap.to(track, {
          x: -dist, ease: "none",
          scrollTrigger: {
            trigger: ".ppl-team", pin: true, anticipatePin: 1,
            scrub: 1.4, end: `+=${dist}`, invalidateOnRefresh: true,
          },
        });

        /* Progress fill */
        gsap.fromTo(".ppl-progress-fill",
          { scaleX: 0 },
          {
            scaleX: 1, ease: "none",
            scrollTrigger: {
              trigger: ".ppl-team", start: "top top",
              end: `+=${dist}`, scrub: true,
            },
          }
        );

        return () => { gsap.set(track, { clearProps: "x" }); };
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from(".ppl-card", {
          opacity: 0, y: 52, duration: 0.8, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".ppl-team", start: "top 78%" },
        });
        return () => {};
      });

      /* ── Stats ── */
      gsap.from(".ppl-stat", {
        opacity: 0, y: 40, duration: 1, stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: ".ppl-stats", start: "top 78%" },
      });

      /* ── Ethos ── */
      gsap.from(".ppl-ethos-reveal", {
        opacity: 0, y: 32, duration: 0.9, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: ".ppl-ethos", start: "top 75%" },
      });

      /* ── CTA ── */
      gsap.set(".ppl-cta-line-inner", { y: "110%" });
      gsap.to(".ppl-cta-line-inner", {
        y: "0%", duration: 1.2, stagger: 0.14, ease: "power4.out",
        scrollTrigger: { trigger: ".ppl-cta", start: "top 72%" },
      });
      gsap.to(".ppl-cta-kicker", {
        opacity: 1, duration: 0.8, ease: "power2.out",
        scrollTrigger: { trigger: ".ppl-cta", start: "top 72%" },
      });
      gsap.to(".ppl-cta-sub", {
        opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.35,
        scrollTrigger: { trigger: ".ppl-cta", start: "top 72%" },
      });
      gsap.to(".ppl-cta-btns", {
        opacity: 1, duration: 0.9, ease: "power2.out", delay: 0.55,
        scrollTrigger: { trigger: ".ppl-cta", start: "top 72%" },
      });
    }, rootRef);

    }); // end dynamic import

    return () => {
      cancelled = true;
      magCleanup.forEach(fn => fn());
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="ppl-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="ppl-hero">
        <div className="ppl-hero-bg">
          <Image src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/people/hero.webp" alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} priority />
        </div>
        <div className="ppl-hero-content">
          <span className="ppl-eyebrow">The People</span>
          <h1 className="ppl-h1">
            <div className="ppl-line"><span className="ppl-line-inner">Small team.</span></div>
            <div className="ppl-line"><span className="ppl-line-inner">Outsized</span></div>
            <div className="ppl-line"><span className="ppl-line-inner ppl-dim">impact.</span></div>
          </h1>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="ppl-marquee" aria-hidden>
        <div className="ppl-marquee-inner">
          {[...DISCIPLINES, ...DISCIPLINES].map((d, i) => (
            <span key={i} className="ppl-mq-item">
              {d} <span className="ppl-mq-sep">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Team ─────────────────────────────────────────────── */}
      <section className="ppl-team">
        <div className="ppl-team-hdr">
          <div className="ppl-team-hdr-left">
            <span className="ppl-kicker">Meet the team</span>
            <h2 className="ppl-h2">Who we are.</h2>
          </div>
        </div>

        <div className="ppl-h-track">
          {TEAM.map((m, i) => (
            <div key={i} className="ppl-card">
              <div className="ppl-illus">
                <svg
                  className="ppl-illus-svg"
                  viewBox="0 0 360 308"
                  preserveAspectRatio="xMidYMid slice"
                  aria-label={`Illustration placeholder for ${m.name}`}
                >
                  <defs>
                    <filter id={`rough-${i}`} x="-5%" y="-5%" width="110%" height="110%">
                      <feTurbulence type="turbulence" baseFrequency="0.045" numOctaves="4" seed={i * 7 + 3} result="noise" />
                      <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <pattern id={`g-${i}`} width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.038)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="360" height="308" fill={`url(#g-${i})`} />
                  <circle
                    cx="180" cy="148" r="88"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1"
                    strokeDasharray="7 5"
                    filter={`url(#rough-${i})`}
                  />
                  <text
                    x="180" y="166"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.13)"
                    fontSize="60"
                    fontWeight="800"
                    fontFamily="Georgia, serif"
                  >
                    {m.initials}
                  </text>
                </svg>
              </div>
              <div className="ppl-card-info">
                <p className="ppl-card-name">{m.name}</p>
                <p className="ppl-card-role">{m.role}</p>
                <p className="ppl-card-bio">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="ppl-progress">
          <div className="ppl-progress-fill" />
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <div className="ppl-stats">
        {[
          { val: "1000+", lbl: "Concepts delivered" },
          { val: "6+",   lbl: "Services delivered" },
          { val: "100%", lbl: "Client retention" },
        ].map((s, i) => (
          <div key={i} className="ppl-stat">
            <span className="ppl-stat-val">{s.val}</span>
            <span className="ppl-stat-lbl">{s.lbl}</span>
          </div>
        ))}
      </div>

      {/* ── Ethos ────────────────────────────────────────────── */}
      <section className="ppl-ethos">
        <div>
          <span className="ppl-kicker ppl-ethos-reveal">Why we stay small</span>
          <h2 className="ppl-ethos-h2 ppl-ethos-reveal">
            Fewer clients.<br />Deeper work.
          </h2>
        </div>
        <div>
          <p className="ppl-ethos-p ppl-ethos-reveal">
            Most agencies grow and lose what made them good. We deliberately don&apos;t.
            Taking on fewer clients means we can actually go deep on each one — not just
            manage deliverables, but understand the business behind them.
          </p>
          <p className="ppl-ethos-p ppl-ethos-reveal">
            Everyone you work with at CXT is someone who builds. No account managers
            relaying messages. The person pitching the strategy is the person executing it.
          </p>
          <Link href="/contact" className="ppl-ethos-link ppl-ethos-reveal">
            Work with us ↗
          </Link>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="ppl-cta">
        <div className="ppl-cta-bg">
          <Image src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/people/peoplescta.webp" alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} />
        </div>
        <span className="ppl-cta-kicker">Open to collaborators</span>
        <h2 className="ppl-cta-h2">
          <div className="ppl-cta-line"><span className="ppl-cta-line-inner">Think you</span></div>
          <div className="ppl-cta-line"><span className="ppl-cta-line-inner">belong here?</span></div>
        </h2>
        <p className="ppl-cta-sub">
          We hire for craft and character. If you obsess over quality,<br />we probably want to meet you.
        </p>
        <div className="ppl-cta-btns">
          <Link href="/contact" className="ppl-btn-primary">Get in touch ↗</Link>
          <Link href="/services" className="ppl-btn-outline">See our work</Link>
        </div>
      </section>
    </div>
  );
}
