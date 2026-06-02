"use client";

import { useEffect, useRef } from "react";

/* ─── Brand detail data ─────────────────────────────────────────────────── */
type BrandDetail = { folder: string | null; images: number; services: string[]; desc: string };
const BRAND_DETAIL: Record<string, BrandDetail> = {
  AquaVida:    { folder: "aquavida",    images: 3, services: ["Brand Identity", "Meta Ads", "Sales Strategy"],     desc: "Premium water brand — complete visual identity, packaging direction, and Meta ad campaigns to drive rapid market entry." },
  Coffeenerds: { folder: "coffeenerds", images: 7, services: ["Brand Identity", "Social Media", "Video Content"],  desc: "A specialty coffee brand given a bold voice through visual content, community-first ad strategy, and scroll-stopping reels." },
  Daut:        { folder: null,          images: 0, services: ["Brand Identity", "Meta Ads", "Sales Campaigns"],    desc: "Built Daut's brand from positioning to digital presence — identity system and a targeted sales campaign to grow their client base." },
  Drinksfy:    { folder: "drinksfy",    images: 4, services: ["Brand Identity", "Packaging Design", "Meta Ads"],   desc: "Drinksfy needed packaging that sells on shelf and ads that convert online. We delivered both." },
  Mayabi:      { folder: "mayabi",      images: 4, services: ["Brand Identity", "Packaging Design", "Photography"], desc: "A fragrance brand elevated through premium packaging mockups, visual identity, and brand photography." },
  PhysioArt:   { folder: "physioart",   images: 1, services: ["Brand Identity", "Meta Ads", "Social Media"],       desc: "PhysioArt's social presence and paid ads were built to attract clients, not just followers." },
};

/* ─── Styles ────────────────────────────────────────────────────────────── */
const STYLES = `
  .portfolio-page {
    width: 100%; height: 100vh;
    overflow: hidden;
    background: #111;
    color: #fff;
    font-family: var(--font-body);
    position: relative;
  }

  /* ── Hero ─────────────────────────────────────────────────── */
  #pf-hero {
    position: fixed; inset: 0;
    display: flex; align-items: center; justify-content: center;
    background: #111; z-index: 200; overflow: hidden;
  }
  #pf-word {
    font-family: var(--font-heading);
    font-size: clamp(70px, 12vw, 150px);
    font-weight: 900; letter-spacing: -0.04em; color: #fff;
    position: relative; z-index: 1;
    transform-origin: center center;
    will-change: transform, filter, opacity;
  }
  @keyframes pf-balloon-pop {
    0%   { transform: scale(2.38); opacity: 1; }
    35%  { transform: scale(2.90); opacity: 1; }
    75%  { transform: scale(6.50); opacity: 0.6; }
    99%  { transform: scale(14.0); opacity: 0; }
    100% { transform: scale(14.0); opacity: 0; }
  }

  /* ── Ripple / droplets ─────────────────────────────────────── */
  .pf-ripple {
    position: fixed; border-radius: 50%;
    border: 1.5px solid rgba(220,220,220,0.4);
    transform: translate(-50%,-50%) scale(0);
    pointer-events: none; z-index: 199;
    animation: pf-ripple-expand var(--dur,0.9s) cubic-bezier(0.1,0.5,0.3,1) var(--delay,0s) forwards;
  }
  @keyframes pf-ripple-expand {
    0%   { transform: translate(-50%,-50%) scale(0); opacity: 0.85; }
    100% { transform: translate(-50%,-50%) scale(1); opacity: 0; }
  }
  .pf-droplet {
    position: fixed; border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, rgba(255,255,255,0.8), rgba(200,200,200,0.1));
    pointer-events: none; z-index: 198;
    animation: pf-droplet-fly var(--dur,0.7s) cubic-bezier(0.25,0.46,0.45,0.94) forwards;
  }
  @keyframes pf-droplet-fly {
    0%   { opacity: 0.9; transform: translate(0,0) scale(1); }
    70%  { opacity: 0.4; }
    100% { opacity: 0; transform: translate(var(--tx),var(--ty)) scale(0.15); }
  }

  /* ── Scroll arrow ──────────────────────────────────────────── */
  #pf-scroll-arrow {
    position: fixed; right: 44px; top: 50%;
    transform: translateY(-50%);
    z-index: 210; display: flex; flex-direction: column;
    align-items: center; gap: 10px; cursor: pointer;
    opacity: 1; transition: opacity 0.5s ease;
  }
  #pf-scroll-arrow.hidden { opacity: 0; pointer-events: none; }
  #pf-scroll-arrow span {
    font-size: 9px; font-weight: 600;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: #777; writing-mode: vertical-rl;
  }
  .pf-arrow-line {
    width: 1px; height: 56px;
    background: linear-gradient(to bottom, transparent, #777 60%);
    position: relative; overflow: hidden;
  }
  .pf-arrow-line::after {
    content: ''; position: absolute;
    top: -100%; left: 0; width: 1px; height: 100%;
    background: #fff;
    animation: pf-line-flow 2s ease-in-out infinite;
  }
  @keyframes pf-line-flow {
    0%   { top: -100%; opacity: 0; }
    20%  { opacity: 1; }
    100% { top: 200%; opacity: 0; }
  }
  .pf-arrow-chevron {
    width: 7px; height: 7px;
    border-right: 1px solid #777; border-bottom: 1px solid #777;
    transform: rotate(45deg); margin-top: -8px;
    animation: pf-chevron-pulse 2s ease-in-out infinite;
  }
  @keyframes pf-chevron-pulse {
    0%,100% { transform: rotate(45deg) translate(0,0); opacity: 0.5; }
    50%      { transform: rotate(45deg) translate(2px,2px); opacity: 1; }
  }

  /* ── Grid page ─────────────────────────────────────────────── */
  #pf-grid-page {
    position: fixed; inset: 0;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding-top: 72px; /* keep grid below nav bar at all zoom levels */
    opacity: 0; visibility: hidden;
    transition: opacity 0.7s ease;
    z-index: 300;
    background: #111;
  }
  #pf-grid-page.visible { opacity: 1; visibility: visible; }
  #pf-grid { display: flex; flex-direction: column; gap: 20px; width: max-content; }
  .pf-grid-row { display: flex; gap: 20px; }
  .pf-grid-row-2 { margin-left: 140px; }

  /* ── Card ──────────────────────────────────────────────────── */
  .pf-card {
    width: 280px; height: 270px;
    flex-shrink: 0;
    background: #191919;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.06);
    box-shadow: 0 8px 24px rgba(0,0,0,0.5);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 14px; padding: 20px;
    cursor: pointer;
    will-change: transform, opacity;
    transform-origin: center center;
    position: relative; z-index: 1;
    transition: border-color 0.35s ease, box-shadow 0.35s ease;
    overflow: hidden;
  }
  .pf-card.active {
    border-color: rgba(255,255,255,0.18);
    box-shadow: 0 20px 44px rgba(0,0,0,0.8);
  }
  .pf-card-logo { flex-shrink: 1; display: flex; align-items: center; justify-content: center; max-width: 100%; max-height: calc(100% - 40px); }
  .pf-logo-img  { width: 100%; height: 100%; object-fit: contain; display: block; }
  .pf-card-name {
    font-size: 13px; font-weight: 600;
    letter-spacing: 0.04em; color: rgba(255,255,255,0.8);
    text-align: center; flex-shrink: 0;
  }
  .pf-hud {
    margin-top: 36px;
    font-size: 9px; font-weight: 600;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: rgba(255,255,255,0.2);
  }
  @media (max-width: 900px) {
    #pf-grid { flex-direction: row; flex-wrap: wrap; justify-content: center; width: min(95vw, 600px); }
    .pf-grid-row { flex-wrap: wrap; justify-content: center; }
    .pf-grid-row-2 { margin-left: 0; }
    .pf-card { width: min(170px, 44vw); height: min(170px, 44vw); }
  }
  @media (max-width: 768px) {
    #pf-word { font-size: clamp(48px, 14vw, 100px); }
    #pf-scroll-arrow { right: 20px; }
    .pf-card { border-radius: 16px; gap: 10px; padding: 14px; }
    .pf-card-name { font-size: 11px; }
    .pf-hud { margin-top: 24px; }
  }
  @media (max-width: 480px) {
    .pf-card { width: min(148px, 42vw); height: min(148px, 42vw); }
    .pf-card-name { font-size: 10px; }
  }

  /* ══════════════════════════════════════════════════════════════
     DETAIL OVERLAY — full-bleed stacked cards + glass overlays
  ══════════════════════════════════════════════════════════════ */
  .pf-overlay {
    position: fixed; inset: 0; z-index: 10000;
    display: flex; align-items: center; justify-content: center;
    opacity: 0; visibility: hidden;
    transition: opacity 0.28s ease, visibility 0.28s;
  }
  .pf-overlay.open { opacity: 1; visibility: visible; }

  .pf-ov-backdrop {
    position: absolute; inset: 0;
    background: rgba(0,0,0,0.86);
    backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
    cursor: pointer;
  }

  /* Landscape outer wrap — full-bleed image fills this */
  .pf-ov-wrap {
    position: relative; z-index: 1;
    width: min(96vw, 940px);
    height: min(80vh, 540px);
    border-radius: 24px; overflow: hidden;
    background: #0a0a0a;
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 48px 120px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.05);
  }

  /* 3D perspective stage — fills the entire wrap */
  .pf-ov-stage {
    position: absolute; inset: 0;
    perspective: 1400px;
    perspective-origin: 50% 40%;
  }

  /* Each stacked image card */
  .pf-stack-card {
    position: absolute; inset: 0;
    overflow: hidden;
    background: #0c0c0c;
    will-change: transform, opacity, filter;
    transform-origin: 50% 60%;
    cursor: pointer;
  }
  .pf-stack-card img {
    width: 100%; height: 100%;
    object-fit: contain; object-position: center;
    display: block; pointer-events: none;
    user-select: none; -webkit-user-select: none;
  }

  /* No-image fallback */
  .pf-ov-no-img {
    position: absolute; inset: 0;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 24px;
    background: #0a0a0a; z-index: 10;
  }
  .pf-ov-no-img img {
    max-width: 52%; max-height: 52%; object-fit: contain;
    filter: drop-shadow(0 0 48px rgba(255,255,255,0.08)); opacity: 0.9;
  }
  .pf-ov-no-img-label {
    font-size: 11px; font-weight: 600; letter-spacing: 0.22em;
    text-transform: uppercase; color: rgba(255,255,255,0.22);
  }

  /* Close — top-left */
  .pf-ov-close {
    position: absolute; top: 16px; left: 16px; z-index: 30;
    width: 34px; height: 34px;
    background: rgba(0,0,0,0.55);
    border: 1px solid rgba(255,255,255,0.16);
    border-radius: 50%; color: rgba(255,255,255,0.8); font-size: 14px;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, color 0.2s; line-height: 1;
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  }
  .pf-ov-close:hover { background: rgba(255,255,255,0.18); color: #fff; }

  /* Hint — bottom-left */
  .pf-ov-hint {
    position: absolute; bottom: 16px; left: 20px; z-index: 21;
    font-size: 9px; font-weight: 600;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    white-space: nowrap; pointer-events: none;
    transition: opacity 0.5s ease;
  }
  .pf-ov-hint.hidden { opacity: 0; }

  /* ── Glass logo badge — top-right ───────────────────────── */
  .pf-ov-logo-badge {
    position: absolute; top: 16px; right: 16px; z-index: 25;
    width: 114px; height: 114px;
    background: rgba(255,255,255,0.07);
    backdrop-filter: blur(28px) saturate(1.5);
    -webkit-backdrop-filter: blur(28px) saturate(1.5);
    border: 1px solid rgba(255,255,255,0.18);
    border-radius: 28px;
    display: flex; align-items: center; justify-content: center;
    padding: 14px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.45),
                inset 0 1px 0 rgba(255,255,255,0.22),
                inset 0 -1px 0 rgba(0,0,0,0.15);
  }
  .pf-ov-logo-badge img {
    width: 100%; height: 100%; object-fit: contain; display: block;
    filter: drop-shadow(0 0 8px rgba(255,255,255,0.1));
  }

  /* ── Glass info panel — bottom-right ───────────────────── */
  .pf-ov-info-panel {
    position: absolute; bottom: 16px; right: 16px; z-index: 25;
    width: min(300px, 40%);
    background: rgba(6,6,8,0.68);
    backdrop-filter: blur(32px) saturate(1.4);
    -webkit-backdrop-filter: blur(32px) saturate(1.4);
    border: 1px solid rgba(255,255,255,0.13);
    border-radius: 18px;
    padding: 18px 18px 15px;
    box-shadow: 0 16px 56px rgba(0,0,0,0.65),
                inset 0 1px 0 rgba(255,255,255,0.1),
                inset 0 -1px 0 rgba(0,0,0,0.2);
  }

  /* Counter inside info panel */
  .pf-ov-counter {
    font-size: 9px; font-weight: 600; letter-spacing: 0.2em;
    color: rgba(255,255,255,0.28);
    display: block; margin-bottom: 7px;
  }

  .pf-ov-brand-name {
    font-family: var(--font-heading);
    font-size: clamp(18px, 2.2vw, 26px); font-weight: 700;
    line-height: 1.05; color: #fff; letter-spacing: -0.02em;
    margin-bottom: 9px;
  }

  .pf-ov-desc {
    font-size: 12px; line-height: 1.68;
    color: rgba(255,255,255,0.42);
    margin-bottom: 12px;
    display: -webkit-box; -webkit-line-clamp: 3;
    -webkit-box-orient: vertical; overflow: hidden;
  }

  .pf-ov-tags { display: flex; gap: 5px; flex-wrap: wrap; }
  .pf-ov-tag {
    font-size: 8px; font-weight: 700; letter-spacing: 0.13em;
    text-transform: uppercase; color: rgba(255,255,255,0.48);
    border: 1px solid rgba(255,255,255,0.14);
    border-radius: 100px; padding: 3px 9px;
    background: rgba(255,255,255,0.04);
  }

  /* ── Tablet landscape ─────────────────────────────────────────────────── */
  @media (max-width: 900px) {
    .pf-ov-wrap { width: 97vw; height: min(82vh, 500px); }
    .pf-ov-logo-badge { width: 90px; height: 90px; border-radius: 22px; }
    .pf-ov-info-panel { width: min(250px, 46%); padding: 14px; border-radius: 14px; }
    .pf-ov-desc { -webkit-line-clamp: 2; }
  }
  /* ── Portrait tablet (iPad) — square so both portrait & landscape images look balanced */
  @media (max-width: 900px) and (orientation: portrait) {
    .pf-ov-wrap { width: 90vw; height: min(90vw, min(72vh, 580px)); border-radius: 20px; }
    .pf-ov-info-panel { width: min(280px, 52%); }
  }
  /* ── Portrait phone ───────────────────────────────────────────────────── */
  @media (max-width: 640px) {
    .pf-ov-logo-badge { width: 78px; height: 78px; top: 12px; right: 12px; border-radius: 18px; padding: 11px; }
    .pf-ov-info-panel { width: calc(100% - 32px); left: 16px; right: 16px; bottom: 12px; border-radius: 13px; padding: 13px; }
    .pf-ov-desc { display: none; }
    .pf-ov-brand-name { font-size: 17px; margin-bottom: 7px; }
  }
  @media (max-width: 640px) and (orientation: portrait) {
    .pf-ov-wrap { width: 95vw; height: min(95vw, min(76vh, 500px)); border-radius: 18px; }
  }
  @media (max-width: 640px) and (orientation: landscape) {
    .pf-ov-wrap { width: 90vw; height: min(86vh, 300px); border-radius: 14px; }
    .pf-ov-info-panel { display: none; }
    .pf-ov-logo-badge { width: 60px; height: 60px; top: 10px; right: 10px; border-radius: 14px; padding: 8px; }
  }
  @media (max-width: 400px) {
    .pf-ov-wrap { width: 98vw; }
    .pf-ov-close { top: 12px; left: 12px; }
  }
`;

/* ─── Brand grid data ───────────────────────────────────────────────────── */
const BRANDS = [
  { name: "AquaVida",    logoW: 180, logoH: 180 },
  { name: "Coffeenerds", logoW: 168, logoH: 168 },
  { name: "Daut",        logoW: 162, logoH: 162 },
  { name: "Drinksfy",    logoW: 123, logoH: 123 },
  { name: "Mayabi",      logoW: 387, logoH: 323 },
  { name: "PhysioArt",   logoW: 123, logoH: 123 },
];

const LOGICAL_POS = [
  { c: 0, r: 0 }, { c: 1, r: 0 }, { c: 2, r: 0 },
  { c: 0.5, r: 1 }, { c: 1.5, r: 1 }, { c: 2.5, r: 1 },
];

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function PortfolioPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => { document.title = "Portfolio — Control X Tech"; }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const SPRING = 0.14, FRICTION = 0.62;
    const n = BRANDS.length;
    const pos       = BRANDS.map(() => ({ tx: 0, ty: 0, sc: 1.0, rz: 0, op: 1 }));
    const vel       = BRANDS.map(() => ({ tx: 0, ty: 0, sc: 0,   rz: 0, op: 0 }));
    const cardTimes = BRANDS.map(() => ({ t: Math.random() * 100, speed: 0.013 + Math.random() * 0.009 }));

    let activeHoverIndex = -1;
    let gridVisible = false;
    let running = false;
    let tickRafId = 0;
    let lastTickTime = 0;
    const cachedCards: HTMLElement[] = [];

    /* ── Wave physics ───────────────────────────────────────────── */
    function getCardTarget(i: number) {
      if (activeHoverIndex === -1) return { tx: 0, ty: 0, sc: 1.0, rz: 0, op: 1, z: 1 };
      if (i === activeHoverIndex)  return { tx: 0, ty: -32, sc: 1.12, rz: 0, op: 1, z: 20 };
      const ip = LOGICAL_POS[i], hp = LOGICAL_POS[activeHoverIndex];
      const dist = Math.hypot(ip.c - hp.c, ip.r - hp.r);
      if (dist > 1.4) return { tx: 0, ty: 0, sc: 1.0, rz: 0, op: 0.96, z: 1 };
      const force = 1 - dist / 1.4;
      const dc = ip.c - hp.c, dr = ip.r - hp.r;
      return {
        tx: Math.sign(dc) * force * 32,
        ty: Math.sign(dr || 1) * force * 14,
        sc: 0.96,
        rz: Math.abs(dr) < 0.1 ? Math.sign(dc) * force * 18 : 0,
        op: 0.88, z: 2,
      };
    }

    function tick(timestamp: number) {
      running = true;
      const dt = lastTickTime ? Math.min((timestamp - lastTickTime) / 16.667, 3) : 1;
      lastTickTime = timestamp;
      const spring   = 1 - Math.pow(1 - SPRING, dt);
      const friction = Math.pow(FRICTION, dt);
      let alive = false;
      cachedCards.forEach((card, i) => {
        if (i >= n) return;
        cardTimes[i].t += cardTimes[i].speed * dt;
        const idleY  = Math.sin(cardTimes[i].t) * 7;
        const idleRz = Math.cos(cardTimes[i].t * 0.8) * 0.8;
        const p = pos[i], v = vel[i], tg = getCardTarget(i);
        v.tx = v.tx * friction + (tg.tx - p.tx) * spring; p.tx += v.tx;
        v.ty = v.ty * friction + (tg.ty - p.ty) * spring; p.ty += v.ty;
        v.sc = v.sc * friction + (tg.sc - p.sc) * spring; p.sc += v.sc;
        v.rz = v.rz * friction + (tg.rz - p.rz) * spring; p.rz += v.rz;
        v.op = v.op * friction + (tg.op - p.op) * spring; p.op += v.op;
        card.style.transform = `translate(${p.tx}px,${p.ty + idleY}px) rotateZ(${p.rz + idleRz}deg) scale(${p.sc})`;
        card.style.opacity   = String(Math.max(0, Math.min(1, p.op)));
        card.style.zIndex    = String(tg.z);
        card.classList.toggle("active", i === activeHoverIndex);
        if (Math.abs(v.tx) > 0.05 || Math.abs(v.ty) > 0.05 || Math.abs(v.rz) > 0.01 || Math.abs(v.sc) > 0.001) alive = true;
      });
      if (alive || gridVisible) tickRafId = requestAnimationFrame(tick);
      else { running = false; lastTickTime = 0; }
    }

    function wake() { if (!running) { running = true; tickRafId = requestAnimationFrame(tick); } }

    /* ── Build grid ─────────────────────────────────────────────── */
    const gridEl = document.getElementById("pf-grid");
    if (gridEl) {
      gridEl.innerHTML = "";
      const row1 = document.createElement("div");
      row1.className = "pf-grid-row pf-grid-row-1";
      const row2 = document.createElement("div");
      row2.className = "pf-grid-row pf-grid-row-2";

      BRANDS.forEach((b, i) => {
        const card = document.createElement("div");
        card.className = "pf-card";
        card.innerHTML = `
          <div class="pf-card-logo" style="width:${b.logoW}px;height:${b.logoH}px">
            <img class="pf-logo-img" src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/${b.name}.webp" alt="${b.name} logo" loading="lazy" />
          </div>
          <div class="pf-card-name">${b.name}</div>`;
        card.addEventListener("mouseenter", () => { if (activeHoverIndex !== i) { activeHoverIndex = i; wake(); } });
        card.addEventListener("mouseleave", () => { if (activeHoverIndex === i) { activeHoverIndex = -1; wake(); } });
        card.addEventListener("click", () => ovOpen(i));
        (i < 3 ? row1 : row2).appendChild(card);
        cachedCards.push(card);
      });

      gridEl.appendChild(row1);
      gridEl.appendChild(row2);
    }

    const gridWrap = document.getElementById("pf-grid-page");
    gridWrap?.addEventListener("mouseleave", () => { activeHoverIndex = -1; wake(); });

    const hudEl = document.getElementById("pf-hud-text");
    if (hudEl && window.matchMedia("(hover: none)").matches) hudEl.textContent = "Tap to explore";

    /* ── Scroll-driven pop ──────────────────────────────────────── */
    let blasted = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    let scrollProgress = 0;
    let swellScale     = 1;
    let swellRafId     = 0;
    const SCROLL_NEEDED = 600;

    function spawnDroplets(cx: number, cy: number) {
      for (let i = 0; i < 28; i++) {
        const d = document.createElement("div");
        d.className = "pf-droplet";
        const ang = Math.random() * Math.PI * 2, spd = 80 + Math.random() * 260;
        const sz = 3 + Math.random() * 9, dur = 0.4 + Math.random() * 0.5;
        d.style.cssText = `left:${cx}px;top:${cy}px;width:${sz}px;height:${sz}px;--tx:${Math.cos(ang)*spd}px;--ty:${Math.sin(ang)*spd}px;--dur:${dur}s;`;
        document.body.appendChild(d);
        timeouts.push(setTimeout(() => d.remove(), dur * 1000 + 150));
      }
    }

    function triggerPop() {
      if (blasted) return;
      blasted = true;
      cancelAnimationFrame(swellRafId);
      const word  = document.getElementById("pf-word");
      const hero  = document.getElementById("pf-hero");
      const arrow = document.getElementById("pf-scroll-arrow");
      const page  = document.getElementById("pf-grid-page");
      if (!word || !hero || !arrow || !page) return;
      arrow.classList.add("hidden");
      word.style.transform = "";
      word.style.animation = "pf-balloon-pop 0.72s cubic-bezier(0.22,0.6,0.36,1) forwards";
      spawnDroplets(window.innerWidth / 2, window.innerHeight / 2);
      timeouts.push(setTimeout(() => {
        hero.style.display = "none";
        page.classList.add("visible");
        gridVisible = true;
        wake();
      }, 450));
    }

    function swellFrame() {
      if (blasted) { swellRafId = 0; return; }
      const word = document.getElementById("pf-word");
      if (!word) { swellRafId = 0; return; }
      const targetScale = 1 + 1.38 * scrollProgress;
      swellScale += (targetScale - swellScale) * 0.12;
      word.style.transform = `scale(${swellScale})`;
      if (scrollProgress >= 1 && swellScale >= 2.35) { triggerPop(); }
      else if (Math.abs(swellScale - targetScale) > 0.003) swellRafId = requestAnimationFrame(swellFrame);
      else swellRafId = 0;
    }

    const onWheel = (e: WheelEvent) => {
      if (blasted) return;
      if (e.deltaY > 0) {
        scrollProgress = Math.min(1, scrollProgress + e.deltaY / SCROLL_NEEDED);
        if (!swellRafId) swellRafId = requestAnimationFrame(swellFrame);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });

    document.getElementById("pf-scroll-arrow")?.addEventListener("click", () => {
      if (blasted) return;
      scrollProgress = 1; swellScale = 2.38; triggerPop();
    });

    let touchY0 = 0;
    const onTouchStart = (e: TouchEvent) => { touchY0 = e.touches[0].clientY; };
    const onTouchMove  = (e: TouchEvent) => {
      if (blasted) return;
      const dy = touchY0 - e.touches[0].clientY;
      if (dy > 0) {
        touchY0 = e.touches[0].clientY;
        scrollProgress = Math.min(1, scrollProgress + dy / SCROLL_NEEDED);
        if (!swellRafId) swellRafId = requestAnimationFrame(swellFrame);
      }
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove",  onTouchMove,  { passive: true });

    /* ══════════════════════════════════════════════════════════════
       DETAIL OVERLAY — CSS-transition stacked cards (no RAF lag)
    ══════════════════════════════════════════════════════════════ */
    const STACK_POS = [
      { y: 0,  z: 0,    sc: 1.00, op: 1,    bl: 0   },
      { y: 14, z: -60,  sc: 0.95, op: 0.78, bl: 0   },
      { y: 24, z: -115, sc: 0.90, op: 0.54, bl: 1   },
      { y: 32, z: -160, sc: 0.85, op: 0.30, bl: 2.5 },
      { y: 38, z: -195, sc: 0.81, op: 0.13, bl: 4   },
    ];
    const MAX_STACK = STACK_POS.length;

    // CSS transition strings
    const TR_MOVE  = "transform 0.65s cubic-bezier(0.25,1,0.35,1), opacity 0.55s cubic-bezier(0.25,1,0.35,1), filter 0.55s ease";
    const TR_ENTER = "transform 0.72s cubic-bezier(0.22,1,0.36,1), opacity 0.60s ease";
    const TR_EXIT  = "transform 0.42s cubic-bezier(0.4,0,1,1), opacity 0.34s ease-in, filter 0.34s ease-in";
    const NAV_COOLDOWN = 600; // ms — must finish before next navigate

    function stkPosEl(el: HTMLElement, s: typeof STACK_POS[0], slotI: number) {
      el.style.transform = `translateY(${s.y}px) translateZ(${s.z}px) scale(${s.sc})`;
      el.style.opacity   = String(s.op);
      el.style.filter    = s.bl > 0 ? `blur(${s.bl}px)` : "";
      el.style.zIndex    = String(MAX_STACK - slotI);
    }

    function stkMakeEl(src: string): HTMLElement {
      const el = document.createElement("div");
      el.className = "pf-stack-card";
      el.innerHTML = `<img src="${src}" alt="" loading="lazy" />`;
      return el;
    }

    function stkSrc(d: BrandDetail, idx: number) {
      return `https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/${d.folder}/${idx + 1}.webp`;
    }

    let ovBrandIdx = -1;
    let ovImgIdx   = 0;
    let ovBusy     = false;              // locked during animation
    let stkEls: HTMLElement[] = [];      // [0]=front … [n-1]=back
    const ovTimers: ReturnType<typeof setTimeout>[] = [];

    function ovUpdateCounter(d: BrandDetail) {
      const el = document.getElementById("pf-ov-counter");
      if (!el) return;
      if (d.images <= 1) { el.textContent = ""; return; }
      const p = (n: number) => String(n).padStart(2, "0");
      el.textContent = `${p(ovImgIdx + 1)} / ${p(d.images)}`;
    }

    function ovOpen(brandIdx: number) {
      ovBrandIdx = brandIdx; ovImgIdx = 0;
      const b = BRANDS[brandIdx], d = BRAND_DETAIL[b.name];

      // Populate static info panel
      const nameEl = document.getElementById("pf-ov-name");
      const descEl = document.getElementById("pf-ov-desc");
      const tagsEl = document.getElementById("pf-ov-tags");
      const logoEl = document.getElementById("pf-ov-logo") as HTMLImageElement | null;
      if (nameEl) nameEl.textContent = b.name;
      if (descEl) descEl.textContent = d.desc;
      if (logoEl) { logoEl.src = `https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/${b.name}.webp`; logoEl.alt = b.name; }
      if (tagsEl) tagsEl.innerHTML = d.services.map(s => `<span class="pf-ov-tag">${s}</span>`).join("");

      const stage = document.getElementById("pf-ov-stage");
      if (!stage) return;
      ovTimers.forEach(clearTimeout); ovTimers.length = 0;
      stkEls.forEach(el => el.remove()); stkEls = [];
      stage.innerHTML = "";

      if (d.images === 0) {
        stage.innerHTML = `<div class="pf-ov-no-img">
          <img src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/${b.name}.webp" alt="${b.name}" />
          <span class="pf-ov-no-img-label">Visual identity & campaigns</span>
        </div>`;
      } else {
        const count = Math.min(MAX_STACK, d.images);
        for (let i = count - 1; i >= 0; i--) {
          const el = stkMakeEl(stkSrc(d, i));
          el.style.transition = "none";
          // front card starts above, rest at their slot
          if (i === 0) {
            el.style.transform = "translateY(-120px) translateZ(-160px) scale(0.9)";
            el.style.opacity = "0";
            el.style.zIndex = String(MAX_STACK);
          } else {
            stkPosEl(el, STACK_POS[i], i);
          }
          stage.appendChild(el);
          stkEls.unshift(el); // stkEls[0] = front
        }
        // Trigger front card enter on next frame
        requestAnimationFrame(() => {
          const front = stkEls[0];
          if (!front) return;
          front.style.transition = TR_ENTER;
          stkPosEl(front, STACK_POS[0], 0);
        });
      }

      ovUpdateCounter(d);
      document.getElementById("pf-ov-hint")?.classList.remove("hidden");
      document.getElementById("pf-overlay")?.classList.add("open");
    }

    function ovClose() {
      document.getElementById("pf-overlay")?.classList.remove("open");
      ovBrandIdx = -1;
      ovBusy = false;
      ovTimers.forEach(clearTimeout); ovTimers.length = 0;
      stkEls.forEach(el => el.remove()); stkEls = [];
      const stage = document.getElementById("pf-ov-stage");
      if (stage) stage.innerHTML = "";
    }

    function ovHideHint() {
      document.getElementById("pf-ov-hint")?.classList.add("hidden");
    }

    function ovNext() {
      if (ovBrandIdx < 0 || ovBusy) return;
      const d = BRAND_DETAIL[BRANDS[ovBrandIdx].name];
      if (d.images <= 1) return;
      ovBusy = true;
      ovTimers.push(setTimeout(() => { ovBusy = false; }, NAV_COOLDOWN));

      // Wrap forward
      ovImgIdx = (ovImgIdx + 1) % d.images;
      const effectiveMax = Math.min(MAX_STACK, d.images);

      // Eject front card
      const front = stkEls.shift();
      if (front) {
        front.style.transition = TR_EXIT;
        front.style.transform = "translateY(48px) translateZ(-260px) scale(0.78)";
        front.style.opacity = "0";
        front.style.filter = "blur(6px)";
        ovTimers.push(setTimeout(() => front.remove(), 420));
      }

      // Shift remaining cards to shallower slots
      stkEls.forEach((el, i) => {
        el.style.transition = TR_MOVE;
        stkPosEl(el, STACK_POS[i], i);
      });

      // Always refill back slot (loop wraps around)
      if (stkEls.length < effectiveMax) {
        const stage = document.getElementById("pf-ov-stage");
        if (stage) {
          const slotI = stkEls.length;
          const backImgIdx = (ovImgIdx + slotI) % d.images;
          const el = stkMakeEl(stkSrc(d, backImgIdx));
          el.style.transition = "none";
          stkPosEl(el, STACK_POS[slotI], slotI);
          stage.insertBefore(el, stage.firstChild);
          stkEls.push(el);
        }
      }

      ovUpdateCounter(d);
      ovHideHint();
    }

    function ovPrev() {
      if (ovBrandIdx < 0 || ovBusy) return;
      const d = BRAND_DETAIL[BRANDS[ovBrandIdx].name];
      if (d.images <= 1) return;
      ovBusy = true;
      ovTimers.push(setTimeout(() => { ovBusy = false; }, NAV_COOLDOWN));

      // Wrap backward
      ovImgIdx = (ovImgIdx - 1 + d.images) % d.images;
      const effectiveMax = Math.min(MAX_STACK, d.images);

      // Drop last card if at capacity
      if (stkEls.length >= effectiveMax) {
        const last = stkEls.pop()!;
        last.style.transition = TR_EXIT;
        last.style.transform = "translateY(48px) translateZ(-260px) scale(0.78)";
        last.style.opacity = "0";
        ovTimers.push(setTimeout(() => last.remove(), 420));
      }

      // Shift existing cards one slot deeper
      stkEls.forEach((el, i) => {
        el.style.transition = TR_MOVE;
        stkPosEl(el, STACK_POS[i + 1], i + 1);
      });

      // New front card enters from above
      const stage = document.getElementById("pf-ov-stage");
      if (stage) {
        const el = stkMakeEl(stkSrc(d, ovImgIdx));
        el.style.transition = "none";
        el.style.transform = "translateY(-120px) translateZ(-160px) scale(0.9)";
        el.style.opacity = "0";
        el.style.zIndex = String(MAX_STACK);
        stage.appendChild(el);
        stkEls.unshift(el);
        requestAnimationFrame(() => {
          el.style.transition = TR_ENTER;
          stkPosEl(el, STACK_POS[0], 0);
        });
      }

      ovUpdateCounter(d);
      ovHideHint();
    }

    // Overlay close
    document.getElementById("pf-ov-close")?.addEventListener("click", ovClose);
    document.getElementById("pf-ov-backdrop")?.addEventListener("click", ovClose);

    // Keyboard navigation
    const onKeydown = (e: KeyboardEvent) => {
      if (!document.getElementById("pf-overlay")?.classList.contains("open")) return;
      if (e.key === "Escape") ovClose();
      if (e.key === "ArrowDown"  || e.key === "ArrowRight") ovNext();
      if (e.key === "ArrowUp"    || e.key === "ArrowLeft")  ovPrev();
    };
    window.addEventListener("keydown", onKeydown);

    // Scroll-wheel navigation — trailing gesture detection prevents
    // momentum/inertia scroll from firing multiple navigations per swipe.
    // One gesture = one navigation. The gesture resets 700ms after the
    // last wheel event (i.e., when momentum fully dies down).
    let ovGestureDir: 0 | 1 | -1 = 0;
    let ovGestureTimer: ReturnType<typeof setTimeout> | null = null;
    const ovEl = document.getElementById("pf-overlay");
    const onOvWheel = (e: WheelEvent) => {
      if (!(e.target as Element)?.closest("#pf-overlay")) return;
      if ((e.target as Element)?.closest("#pf-ov-backdrop")) return;
      e.preventDefault();
      const dir: 1 | -1 = (e.deltaY > 0 || e.deltaX > 0) ? 1 : -1;
      // Fire only on the first event of a new gesture
      if (ovGestureDir === 0) {
        ovGestureDir = dir;
        if (dir === 1) ovNext(); else ovPrev();
      }
      // Reset gesture 700ms after the last wheel event of this gesture
      if (ovGestureTimer) clearTimeout(ovGestureTimer);
      ovGestureTimer = setTimeout(() => { ovGestureDir = 0; ovGestureTimer = null; }, 700);
    };
    ovEl?.addEventListener("wheel", onOvWheel, { passive: false });

    // Swipe navigation — vertical (swipe up = next, swipe down = prev)
    let ovSwipeStartX = 0, ovSwipeStartY = 0, ovSwipeActive = false;
    const onOvTouchStart = (e: TouchEvent) => {
      ovSwipeStartX = e.touches[0].clientX;
      ovSwipeStartY = e.touches[0].clientY;
      ovSwipeActive = false;
    };
    const onOvTouchMove = (e: TouchEvent) => {
      const adx = Math.abs(e.touches[0].clientX - ovSwipeStartX);
      const ady = Math.abs(e.touches[0].clientY - ovSwipeStartY);
      if (ady > 8 && ady > adx) { ovSwipeActive = true; e.preventDefault(); }
    };
    const onOvTouchEnd = (e: TouchEvent) => {
      if (!(e.target as Element)?.closest("#pf-overlay")) return;
      if ((e.target as Element)?.closest("#pf-ov-backdrop")) return;
      if (!ovSwipeActive) return;
      const dy = ovSwipeStartY - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 40) return;
      if (dy > 0) ovNext(); else ovPrev();
    };
    ovEl?.addEventListener("touchstart", onOvTouchStart, { passive: true });
    ovEl?.addEventListener("touchmove",  onOvTouchMove,  { passive: false });
    ovEl?.addEventListener("touchend",   onOvTouchEnd,   { passive: true });

    return () => {
      document.body.style.overflow = "";
      gridVisible = false;
      cancelAnimationFrame(tickRafId);
      cancelAnimationFrame(swellRafId);
      timeouts.forEach(clearTimeout);
      ovTimers.forEach(clearTimeout);
      if (ovGestureTimer) clearTimeout(ovGestureTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeydown);
      ovEl?.removeEventListener("wheel",      onOvWheel as EventListener);
      ovEl?.removeEventListener("touchstart", onOvTouchStart);
      ovEl?.removeEventListener("touchmove",  onOvTouchMove);
      ovEl?.removeEventListener("touchend",   onOvTouchEnd);
      const g = document.getElementById("pf-grid");
      if (g) g.innerHTML = "";
    };
  }, []);

  return (
    <div className="portfolio-page" ref={pageRef}>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ── Hero ──────────────────────────────────────────── */}
      <section id="pf-hero">
        <div id="pf-word">Portfolio</div>
      </section>

      <div id="pf-scroll-arrow" aria-label="Enter portfolio">
        <span>Enter</span>
        <div className="pf-arrow-line" />
        <div className="pf-arrow-chevron" />
      </div>

      {/* ── Grid ──────────────────────────────────────────── */}
      <div id="pf-grid-page">
        <div id="pf-grid" />
        <p className="pf-hud" id="pf-hud-text">Hover to wave · Click to explore</p>
      </div>

      {/* ══════════════════════════════════════════════════════
          DETAIL OVERLAY — full-bleed stacked cards
      ══════════════════════════════════════════════════════ */}
      <div id="pf-overlay" className="pf-overlay">
        <div id="pf-ov-backdrop" className="pf-ov-backdrop" />

        <div className="pf-ov-wrap">
          {/* 3D card stack — fills the entire wrap */}
          <div id="pf-ov-stage" className="pf-ov-stage" />

          {/* Close — top-left */}
          <button id="pf-ov-close" className="pf-ov-close" aria-label="Close">✕</button>

          {/* Scroll/swipe hint — bottom-left */}
          <span id="pf-ov-hint" className="pf-ov-hint">swipe up · down</span>

          {/* Glass logo crystal — top-right */}
          <div className="pf-ov-logo-badge">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id="pf-ov-logo" alt="" />
          </div>

          {/* Glass info panel — bottom-right */}
          <div className="pf-ov-info-panel">
            <span id="pf-ov-counter" className="pf-ov-counter" />
            <h2 id="pf-ov-name" className="pf-ov-brand-name" />
            <p  id="pf-ov-desc" className="pf-ov-desc" />
            <div id="pf-ov-tags" className="pf-ov-tags" />
          </div>
        </div>
      </div>
    </div>
  );
}
