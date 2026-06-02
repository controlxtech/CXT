"use client";

import { useEffect } from "react";
import Image from "next/image";
// Type-only imports — zero runtime cost, stripped during build
type GsapModule = typeof import("gsap");
type GsapDefault = GsapModule["default"];
type ScrollTriggerType = typeof import("gsap/ScrollTrigger").ScrollTrigger;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GsapTimeline = { kill: () => void; to: (...args: any[]) => any; progress: (v: number) => any; call: (...args: any[]) => any };

const STYLES = `
  .home-page {
    font-family: var(--font-body);
    color: #fff;
  }
  .hero-section {
    position: relative;
    width: 100vw; height: 100vh;
    overflow: visible;
    display: flex; align-items: center; justify-content: center;
    background: radial-gradient(circle at center, #15151A 0%, #0B0B0D 70%);
    z-index: 10;
  }
  .hero-section::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 1px; height: 1000vh;
    pointer-events: none; visibility: hidden;
  }
  .orbit-back-layer,
  .orbit-front-layer {
    position: absolute; inset: 0;
    pointer-events: none;
  }
  .orbit-back-layer  { z-index: 10; }
  .orbit-front-layer { z-index: 30; }
  .logo-container {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    z-index: 20;
    width: 440px;
    pointer-events: none;
  }
  .logo-container img {
    width: 100%; height: auto;
    filter: drop-shadow(0 4px 15px rgba(0,0,0,0.4));
    display: block;
  }
  .orbit-card {
    position: absolute;
    left: 50%; top: 50%;
    width: 110px; height: 145px;
    margin-left: -55px; margin-top: -72.5px;
    opacity: 0;
    will-change: transform, opacity;
  }
  .card-face {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    backface-visibility: hidden;
    border-radius: 14px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.4);
    background: #111;
    overflow: hidden;
  }
  .front-face { width: 110px; height: 145px; }
  .front-face::after {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.3) 100%);
    pointer-events: none;
  }
  .front-face img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .back-face {
    width: 520px; height: 670px;
    background: linear-gradient(145deg, rgba(20,20,24,0.92) 0%, rgba(10,10,13,0.98) 100%);
    border-radius: 28px;
    border: 1px solid rgba(255,255,255,0.05);
    box-shadow: inset 0 1px 1px rgba(255,255,255,0.12), 0 30px 60px rgba(0,0,0,0.8);
    color: #fff;
    transform: translate(-50%, -50%) rotateY(180deg) scale(0.214);
    padding: 0; overflow: hidden;
    display: flex; flex-direction: column;
  }
  .back-face::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    border-radius: 28px;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%);
    pointer-events: none; z-index: 3;
  }
  @media (max-width: 379px) {
    .orbit-card { width: 48px; height: 64px; margin-left: -24px; margin-top: -32px; }
    .front-face { width: 48px; height: 64px; }
    /* scale = 48 / 520 = 0.0923 */
    .back-face { transform: translate(-50%, -50%) rotateY(180deg) scale(0.092); }
    .logo-container { width: 200px; }
  }
  @media (min-width: 380px) and (max-width: 767px) {
    .orbit-card { width: 60px; height: 80px; margin-left: -30px; margin-top: -40px; }
    .front-face { width: 60px; height: 80px; }
    /* scale = 60 / 520 = 0.1154 */
    .back-face { transform: translate(-50%, -50%) rotateY(180deg) scale(0.115); }
    .logo-container { width: 260px; }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    .orbit-card { width: 90px; height: 120px; margin-left: -45px; margin-top: -60px; }
    .front-face { width: 90px; height: 120px; }
    /* scale = 90 / 520 = 0.1731 */
    .back-face { transform: translate(-50%, -50%) rotateY(180deg) scale(0.173); }
    .logo-container { width: 320px; }
  }

  /* ── Shared card layers ──────────────────────────────────────── */
  .card-bg-img {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    object-fit: cover; object-position: center;
    z-index: 0; display: block;
  }
  .card-bg-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(
      to top,
      rgba(0,0,0,0.92) 0%,
      rgba(0,0,0,0.52) 40%,
      rgba(0,0,0,0.22) 100%
    );
    z-index: 1;
  }
  .card-glass-footer {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 22px 28px 26px;
    background: rgba(255,255,255,0.065);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-top: 1px solid rgba(255,255,255,0.10);
    z-index: 2;
  }
  .card-glass-footer h3 {
    font-family: var(--font-heading);
    font-size: 22px; font-weight: 700;
    color: #fff; margin-bottom: 8px;
    letter-spacing: -0.3px;
  }
  .card-glass-footer p {
    font-size: 13px; line-height: 1.72;
    color: rgba(255,255,255,0.68); letter-spacing: 0.03em;
  }

  /* ── Hero CTA ───────────────────────────────────────────────── */
  .hero-cta {
    position: absolute;
    bottom: 80px; left: 52px;
    z-index: 100;
    pointer-events: all;
    max-width: 480px;
  }
  .hero-cta::before {
    content: '';
    position: absolute; inset: -32px -40px;
    background: radial-gradient(ellipse at 30% 60%, rgba(11,11,13,0.72) 0%, transparent 72%);
    pointer-events: none; z-index: -1;
  }
  .hero-cta-eyebrow {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.35);
    margin-bottom: 20px; display: block;
  }
  .hero-cta-headline {
    font-family: var(--font-heading);
    font-size: clamp(30px, 3.5vw, 56px);
    font-weight: 700; letter-spacing: 0.08em; line-height: 0.97;
    color: #fff; margin-bottom: 36px;
    text-shadow: 0 2px 24px rgba(0,0,0,0.6);
  }
  .hero-cta-actions {
    display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
  }
  .hero-cta-primary {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 34px;
    background: #fff; color: #000;
    border-radius: 100px;
    font-size: 11px; font-weight: 700;
    letter-spacing: 0.16em; text-transform: uppercase;
    text-decoration: none;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .hero-cta-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(255,255,255,0.18); }
  .hero-cta-outline {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 30px;
    background: transparent; color: rgba(255,255,255,0.7);
    border: 1px solid rgba(255,255,255,0.18);
    border-radius: 100px;
    font-size: 11px; font-weight: 600;
    letter-spacing: 0.16em; text-transform: uppercase;
    text-decoration: none;
    transition: border-color 0.25s ease, color 0.25s ease;
  }
  .hero-cta-outline:hover { border-color: rgba(255,255,255,0.48); color: #fff; }

  /* ── Scroll indicator ─────────────────────────────────────── */
  .hero-scroll-hint {
    position: absolute;
    bottom: 44px; right: 52px;
    z-index: 100;
    display: flex; flex-direction: column;
    align-items: center; gap: 8px;
    pointer-events: none;
    opacity: 0;
    animation: hero-hint-fade 0.8s ease 2.2s forwards;
  }
  @keyframes hero-hint-fade { to { opacity: 1; } }
  .hero-scroll-hint span {
    font-size: 9px; font-weight: 600;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.25);
    writing-mode: vertical-rl;
  }
  .hero-scroll-line {
    width: 1px; height: 52px;
    background: linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(255,255,255,0.24));
    position: relative; overflow: hidden;
  }
  .hero-scroll-line::after {
    content: '';
    position: absolute; top: -100%; left: 0;
    width: 1px; height: 100%;
    background: rgba(255,255,255,0.75);
    animation: hero-scroll-flow 2.6s ease-in-out 2.8s infinite;
  }
  @keyframes hero-scroll-flow {
    0%   { top: -100%; opacity: 0; }
    18%  { opacity: 1; }
    100% { top: 200%; opacity: 0; }
  }
  @media (max-width: 768px) {
    .hero-scroll-hint { right: 18px; bottom: 108px; }
  }

  .dimensional-section {
    position: relative;
    height: 700vh;
    background-color: #0B0B0D;
    z-index: 5;
  }
  .dimensional-container {
    position: sticky; top: 0;
    width: 100vw; height: 100vh;
    overflow: hidden;
    perspective: 1500px;
    background: radial-gradient(circle at center, #111214 0%, #0B0B0D 90%);
  }
  .spatial-camera {
    position: absolute; top: 0; left: 0;
    width: 100%; height: 100%;
    transform-style: preserve-3d;
    will-change: transform;
  }
  .crystal-card {
    position: absolute;
    left: 50%; top: 50%;
    --cw: min(520px, 88vw);
    --ch: min(670px, 86vh);
    width: var(--cw);
    height: var(--ch);
    background: linear-gradient(145deg, rgba(20,20,24,0.92) 0%, rgba(10,10,13,0.98) 100%);
    border-radius: 28px;
    border: 1px solid rgba(255,255,255,0.05);
    box-shadow: inset 0 1px 1px rgba(255,255,255,0.12), 0 30px 60px rgba(0,0,0,0.8);
    color: #fff;
    margin-left: calc(var(--cw) * -0.5);
    margin-top: calc(var(--ch) * -0.5);
    overflow: hidden; padding: 0;
    will-change: opacity;
  }
  .crystal-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    border-radius: 28px;
    background: linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.03) 100%);
    pointer-events: none; z-index: 3;
  }
  @media (max-width: 1024px) {
    .crystal-card { --cw: min(420px, 88vw); --ch: min(550px, 86vh); border-radius: 22px; }
    .card-glass-footer h3 { font-size: 20px; }
  }
  @media (max-width: 768px) {
    .crystal-card { --cw: min(300px, 88vw); --ch: min(390px, 76vh); border-radius: 18px; }
    .card-glass-footer h3 { font-size: 18px; }
    .card-glass-footer p { font-size: 12px; }
  }
  @media (max-width: 380px) {
    .crystal-card { --cw: min(270px, 88vw); --ch: min(350px, 72vh); }
    .logo-container { width: 200px; }
  }
  /* Landscape phones/tablets — keep cards portrait-shaped when vh is short */
  @media (max-width: 1024px) and (orientation: landscape) {
    .crystal-card { --cw: min(200px, 42vw); --ch: min(268px, 88vh); border-radius: 16px; }
    .card-glass-footer h3 { font-size: 15px; }
    .card-glass-footer p  { font-size: 11px; }
  }
  .transition-layer {
    position: fixed; top: 0; left: 0;
    width: 100vw; height: 100vh;
    pointer-events: none;
    z-index: 9999;
  }

  /* ── Brands Marquee ──────────────────────────────────────── */
  .brands-section {
    position: relative;
    background: #0B0B0D;
    padding: 180px 0 195px;
    overflow: hidden;
    z-index: 6;
  }
  .brands-label {
    text-align: center;
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.18em; text-transform: uppercase;
    color: rgba(255,255,255,0.22);
    margin-bottom: 80px;
  }
  .brands-track-wrap { overflow: hidden; }
  .brands-track {
    display: flex; align-items: center; gap: 100px;
    width: max-content; user-select: none;
    will-change: transform;
  }
  .brands-track.go-left { animation: bgo-l 36s linear infinite; }
  @keyframes bgo-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .brands-track:hover { animation-play-state: paused; }
  .brand-logo-item {
    display: flex; align-items: center; justify-content: center;
    opacity: 0.35; flex-shrink: 0;
    transition: opacity 0.5s ease;
    filter: brightness(0) invert(1);
  }
  .brand-logo-item:hover { opacity: 0.8; }
  .brands-section::before, .brands-section::after {
    content: ''; position: absolute; top: 0; bottom: 0; width: 220px;
    z-index: 2; pointer-events: none;
  }
  .brands-section::before { left: 0; background: linear-gradient(to right, #0B0B0D 20%, transparent); }
  .brands-section::after  { right: 0; background: linear-gradient(to left, #0B0B0D 20%, transparent); }
  .brands-divider {
    width: 1px; height: 40px;
    background: rgba(255,255,255,0.12);
    flex-shrink: 0;
  }

  /* ── CTA ─────────────────────────────────────────────────── */
  .cta-section {
    position: relative;
    background: #0B0B0D;
    padding: 160px 40px 200px;
    text-align: center;
    overflow: hidden;
    z-index: 6;
  }
  .cta-rule {
    width: 1px; height: 80px;
    background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.18), transparent);
    margin: 0 auto 64px;
  }
  .cta-eyebrow {
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    margin-bottom: 36px;
  }
  .cta-heading {
    font-family: var(--font-heading);
    font-size: clamp(48px, 8vw, 112px);
    font-weight: 700; line-height: 0.95;
    letter-spacing: 0.1em; color: #fff;
    margin-bottom: 64px;
  }
  .cta-heading em { font-style: italic; color: rgba(255,255,255,0.58); }
  .cta-actions {
    display: flex; align-items: center; justify-content: center;
    gap: 16px; flex-wrap: wrap;
  }
  .cta-btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 18px 52px;
    background: #fff; color: #000; border: none;
    border-radius: 100px;
    font-size: 11px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    cursor: pointer; text-decoration: none;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .cta-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 24px 60px rgba(255,255,255,0.18);
  }
  .cta-btn-outline {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 18px 52px;
    background: transparent; color: #fff;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 100px;
    font-size: 11px; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase;
    cursor: pointer; text-decoration: none;
    transition: border-color 0.3s ease, color 0.3s ease;
  }
  .cta-btn-outline:hover { border-color: rgba(255,255,255,0.55); color: rgba(255,255,255,0.85); }

  /* ── Mobile swipe section — shown only on mobile ────────────── */
  .mobile-swipe-section {
    display: none;
    background: #0B0B0D;
    padding: 64px 0 80px;
    z-index: 6; position: relative;
    overflow: hidden;
  }
  .mobile-swipe-label {
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.25);
    margin-bottom: 28px;
    display: block; padding: 0 24px;
  }
  .mobile-swipe-track {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    gap: 14px;
    padding: 0 24px 8px;
  }
  .mobile-swipe-track::-webkit-scrollbar { display: none; }
  .mobile-swipe-card {
    flex-shrink: 0;
    width: 82vw;
    max-width: 380px;
    height: 480px;
    scroll-snap-align: start;
    border-radius: 22px;
    overflow: hidden;
    position: relative;
    border: 1px solid rgba(255,255,255,0.07);
  }
  .mobile-swipe-hint {
    font-size: 9px; font-weight: 600;
    letter-spacing: 0.22em; text-transform: uppercase;
    color: rgba(255,255,255,0.18);
    text-align: center; margin-top: 18px;
    display: block; padding: 0 24px;
  }

  /* ── Mobile responsive overrides ─────────────────────────────── */
  @media (max-width: 767px) {
    .dimensional-section    { display: none; }
    .mobile-swipe-section   { display: block; }
  }
  @media (max-width: 768px) {
    .hero-section { height: 100svh; }
    .hero-cta { left: 24px; bottom: 48px; max-width: calc(100vw - 48px); }
    .hero-cta-headline { font-size: clamp(26px, 6.5vw, 40px); margin-bottom: 24px; }
    .hero-cta-actions { gap: 10px; }
    .hero-cta-primary, .hero-cta-outline { padding: 12px 24px; font-size: 10px; }
    .mobile-swipe-card { height: min(480px, 65vh); }
    .brands-section { padding: 108px 0 120px; }
    .brands-label { margin-bottom: 56px; }
    .brands-track { gap: 48px; }
    .brands-section::before,
    .brands-section::after { width: 60px; }
    .cta-section { padding: 100px 24px 140px; }
    .cta-rule { height: 52px; margin-bottom: 44px; }
    .cta-heading { margin-bottom: 44px; }
    .cta-actions { flex-direction: column; align-items: stretch; }
    .cta-btn-primary,
    .cta-btn-outline { justify-content: center; padding: 16px 32px; }
  }

  @media (max-width: 480px) {
    .brands-section { padding: 84px 0 96px; }
    .brand-logo-item svg,
    .brand-logo-item img { transform: scale(0.75); transform-origin: center; }
  }
`;

const ORBIT_IMAGES = [
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/aquavida/1.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/aquavida/2.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/coffeenerds/1.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/coffeenerds/4.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/drinksfy/1.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/drinksfy/3.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/mayabi/2.webp",
  "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio-work/physioart/1.webp",
];


const CARD_DATA: { title: string; body: string; image: string }[] = [
  { title: "Services",     body: "From search rankings to shipping a full product — we handle every layer of your digital presence.", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/services.webp" },
  { title: "About",        body: "A small team with a loud output. We care about the craft because our clients notice when we don't.", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/about.webp" },
  { title: "Record Logs",  body: "Real brands, real results. Every number here came from work we're proud to put our name on.", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/record-logs.webp" },
  { title: "Branding",     body: "Modern stack, clean code, fast output. We build on tools that last, not trends that expire.", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/branding.webp" },
  { title: "Philosophy",   body: "Design should mean something. We don't add decoration — we add intention to every pixel.", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/philosophy.webp" },
  { title: "Our Process",  body: "fun people to work with", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/our-process.webp" },
  { title: "Lets Talk",    body: "", image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/dimensional/lets-talk.webp" },
];

/* ── Portfolio logos ────────────────────────────────────────────────────── */
const PORTFOLIO_LOGOS = [
  { src: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/AquaVida.webp",     alt: "AquaVida" },
  { src: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/Coffeenerds.webp",  alt: "Coffeenerds" },
  { src: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/Daut.webp",         alt: "Daut" },
  { src: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/Drinksfy.webp",     alt: "Drinksfy" },
  { src: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/Mayabi.webp",       alt: "Mayabi" },
  { src: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/portfolio/PhysioArt.webp",    alt: "PhysioArt" },
];

const COORDS_3D = [
  { x: 0,    y: 0,    z: 0    },
  { x: -1.8, y: 2.2,  z: -0.8 },
  { x: 2.6,  y: -1.4, z: 1.0  },
  { x: -2.4, y: -1.0, z: 1.6  },
  { x: 1.2,  y: 3.0,  z: -1.8 },
  { x: -3.2, y: 0.8,  z: -0.6 },
  { x: 1.8,  y: -2.8, z: 1.4  },
];

export default function HomePage() {
  useEffect(() => { document.title = "Control X Tech"; }, []);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    let rafId = 0;
    let cleanedUp = false;
    let orbitTl: GsapTimeline | null = null;
    let cameraTl: GsapTimeline | null = null;
    let visObs: IntersectionObserver | null = null;
    let onResize: (() => void) | null = null;

    // ── Dynamic imports — defer GSAP/Lenis from initial bundle (TBT win) ──
    let gsap: GsapDefault;
    let ScrollTrigger: ScrollTriggerType;
    let lenis: InstanceType<typeof import("lenis").default> | null = null;
    let lenisRafFn: ((time: number) => void) | null = null;
    const isMobileInit = window.innerWidth < 768;

    // Dynamically load animation libraries
    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      // Skip Lenis on touch-primary devices — native scroll is sufficient
      window.matchMedia("(hover: hover)").matches ? import("lenis") : Promise.resolve(null),
    ]).then(([gsapMod, stMod, lenisMod]) => {
      if (cleanedUp) return;

      gsap = gsapMod.default;
      ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      if (lenisMod) {
        const LenisClass = lenisMod.default;
        lenis = new LenisClass({
          duration: 1.2,
          easing: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
          smoothWheel: true,
          lerp: 0.1,
        });
        document.body.style.overflow = "hidden";
        lenis.stop();

        lenisRafFn = (time: number) => lenis!.raf(time * 1000);
        gsap.ticker.add(lenisRafFn);
        gsap.ticker.lagSmoothing(0);
        lenis.on("scroll", () => { ScrollTrigger.update(); });
      } else if (!isMobileInit) {
        // Desktop without Lenis: lock scroll for orbit intro only
        document.body.style.overflow = "hidden";
      }

      initAnimations(gsap, ScrollTrigger);
    });

    function initAnimations(gsap: GsapDefault, ScrollTrigger: ScrollTriggerType) {
      if (cleanedUp) return;

    const spatialCameraEl = document.querySelector<HTMLElement>(".spatial-camera")!;
    const dimensionalSection = document.querySelector<HTMLElement>(".dimensional-section")!;
    const backLayer  = document.querySelector<HTMLElement>(".orbit-back-layer")!;
    const frontLayer = document.querySelector<HTMLElement>(".orbit-front-layer")!;

    spatialCameraEl.innerHTML = "";

    const numCards = 7;
    const spreadX = Math.min(window.innerWidth * 0.18, 260);
    const spreadY = Math.min(window.innerHeight * 0.15, 180);


    type SpatialEntry = { x: number; y: number; z: number; el: HTMLElement; isOrbit: boolean };
    const spatialData: SpatialEntry[] = [];

    for (let i = 0; i < numCards; i++) {
      const cx = COORDS_3D[i].x * spreadX;
      const cy = COORDS_3D[i].y * spreadY;
      // Uniform z-spacing — COORDS_3D[i].z intentionally excluded so every card
      // sits exactly 800 units deeper than the previous one. This keeps the camera
      // path monotonically forward and prevents card 0 from sweeping past the
      // viewer (appearing huge) while the camera travels to later cards.
      const cz = -i * 800;

      // Every position gets a proper crystal card — no special-casing position 0
      const cardEl = document.createElement("div");
      cardEl.className = "crystal-card";
      cardEl.style.backgroundImage = `url("${CARD_DATA[i].image}")`; // eager — no lazy observer
      cardEl.style.backgroundSize = "cover";
      cardEl.style.backgroundPosition = "center";
      cardEl.innerHTML = `
        <div class="card-bg-overlay"></div>
        <div class="card-glass-footer">
          <h3>${CARD_DATA[i].title}</h3>
          <p>${CARD_DATA[i].body}</p>
        </div>`;
      cardEl.style.transform = `translate3d(${cx}px, ${cy}px, ${cz}px)`;
      spatialCameraEl.appendChild(cardEl);
      spatialData.push({ x: cx, y: cy, z: cz, el: cardEl, isOrbit: false });
    }
    dimensionalSection.style.height = `${numCards * 150}vh`;

    const camera = { x: 0, y: 0, z: -900 };
    let cameraProgress = 0;
    // ── Camera timeline (paused, driven by ScrollTrigger progress) ─────────────
    const SNAP = 0.5;
    const HOLD = 0.35;

    cameraTl = gsap.timeline({ paused: true });
    spatialData.forEach((card, i) => {
      cameraTl!.to(camera, {
        x: card.x * 0.92,
        y: card.y * 0.92,
        z: -card.z - 300,
        duration: i === 0 ? 0.4 : SNAP,
        ease: i === 0 ? "power2.inOut" : "power2.out",
      });
      if (i < numCards - 1) {
        cameraTl!.to(camera, {
          x: card.x * 0.92,
          y: card.y * 0.92,
          z: -card.z - 300,
          duration: HOLD,
          ease: "none",
        });
      }
    });

    // Drive camera via ScrollTrigger — reliable across all scroll speeds/directions
    ScrollTrigger.create({
      trigger: dimensionalSection,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => { cameraProgress = self.progress; },
    });

    // ══════════════════════════════════════════════════════════════════════════
    // ORBIT SYSTEM — 4-phase premium cinematic animation
    //
    // Phase 1 (0→~2s)   Each card orbits on its own unique 3D plane at fast
    //                    speed. Different tiltX/tiltZ per card creates the
    //                    illusion of many distinct orbital paths — energetic,
    //                    futuristic, attention-grabbing.
    //
    // Phase 2 (~1.5→~4s) planeBlend 0→1: individual planes converge toward the
    //                    shared final orbital plane. Angular offsets converge to
    //                    even spacing. Motion calms intentionally.
    //
    // Phase 3 (~2.5→~5s) shapeBlend 0→1: unified orbit morphs into the final
    //                    premium tilted ring while rotation slows.
    //
    // Phase 4 (5s+)      speedBlend reaches 1. Resting speed is ~7% of Phase 1.
    //                    Micro-float breathing adds life without chaos.
    //
    // Layer sandwich — no DOM moves, ever:
    //   backCards  in orbit-back-layer  (z-index 10, always behind logo)
    //   frontCards in orbit-front-layer (z-index 30, always in front of logo)
    //   Opacity crossfades on depth-Z — zero layer-switch flicker.
    const vw = window.innerWidth;
    const isMobile = vw < 768;
    const isTablet = vw >= 768 && vw < 1024;

    // Mobile reduced to 4 cards for clean spacing; tablet/desktop unchanged
    const displayCount = isMobile ? 4 : isTablet ? 6 : 8;

    // Back cards: start from JSX elements; if displayCount exceeds JSX card count
    // (max 8), create extra ones dynamically with image index wrapping.
    const jsxOrbitCards = Array.from(document.querySelectorAll<HTMLElement>(".orbit-card"));
    jsxOrbitCards.slice(displayCount).forEach(c => { c.style.opacity = "0"; });
    const backCards: HTMLElement[] = jsxOrbitCards.slice(0, Math.min(displayCount, jsxOrbitCards.length));
    for (let i = jsxOrbitCards.length; i < displayCount; i++) {
      const el = document.createElement("div");
      el.className = "orbit-card orbit-extra-bc";
      el.innerHTML = `<div class="card-face front-face"><img src="${ORBIT_IMAGES[i % ORBIT_IMAGES.length]}" alt="" loading="eager" style="width:100%;height:100%;object-fit:cover;display:block" /></div>`;
      el.style.opacity = "0";
      backLayer.appendChild(el);
      backCards.push(el);
    }

    // Front cards: dynamically created in orbit-front-layer (z-index 30 > logo).
    // Permanent counterparts to backCards — opacity crossfades based on depth Z.
    // No DOM moves ever → zero layer-switch flicker.
    frontLayer.innerHTML = "";
    const frontCards: HTMLElement[] = [];
    for (let i = 0; i < displayCount; i++) {
      const el = document.createElement("div");
      el.className = "orbit-card";
      el.innerHTML = `<div class="card-face front-face"><img src="${ORBIT_IMAGES[i % ORBIT_IMAGES.length]}" alt="" loading="eager" style="width:100%;height:100%;object-fit:cover;display:block" /></div>`;
      el.style.opacity = "0";
      frontLayer.appendChild(el);
      frontCards.push(el);
    }

    function getRadius() {
      const w = window.innerWidth, h = window.innerHeight;
      if (w < 480)  return Math.min(w * 0.36, (h / 2) - 110, 145);
      if (w < 768)  return Math.min(w * 0.44, (h / 2) - 80,  195);
      // Desktop: width-driven; soft height guard (60% of vh) prevents overflow on
      // short screens but doesn't choke the orbit on typical landscape desktops.
      let r = Math.min((w / 2) - 50, 920);
      r = Math.min(r, Math.max(400, h * 0.60));
      if      (w < 1024) r = Math.min(r, 480);
      else if (w < 1280) r = Math.min(r, 580);
      else if (w < 1440) r = Math.min(r, 680);
      return r;
    }
    let R = getRadius();

    // ── Single shared orbit ring — orientation animates as a unit ───────────────
    // In Phase 1 the whole ring tumbles through 7 inclination keyframes (45°
    // increments). All cards ride the ring together — no independent paths.
    // In Phase 2 the ring decelerates and settles to the final resting tilt.
    //
    // tiltX = elevation of the ring's pole above the horizontal plane
    // tiltZ = clockwise lean of that pole (continuously increases in Phase 1)
    //
    // tiltZ is allowed to exceed 360° so GSAP interpolates forward without
    // wrapping. renderOrbit normalises it with % 360 before trig.

    // Small per-card angular offsets spread cards around the ring on first appear.
    // They converge to perfectly even spacing as the orbit slows — feels organic.
    const randPhase = Array.from({ length: displayCount }, (_, i) => {
      const a = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return (a - Math.floor(a) - 0.5) * Math.PI * 0.28;  // ±25° scatter
    });

    // Single GSAP-driven parameter. Everything else computed analytically in RAF.
    // speedBlend 0→1: fast orbital spin → resting drift. No discrete keyframes,
    // no tilt jumps, no stagger — just one smooth continuous deceleration arc.
    const orbitParams = { speedBlend: 0, cardFade: 0 };

    orbitTl = gsap.timeline();

    // Cards fade in together — 0.35 s, no stagger, no pop
    orbitTl.to(orbitParams, { cardFade: 1, duration: 0.35, ease: "power2.out" }, 0);

    // Speed arc: long power3 deceleration for cinematic coast-to-rest
    orbitTl.to(orbitParams, {
      speedBlend: 1,
      duration:   isMobile ? 3.5 : isTablet ? 4.0 : 5.0,
      ease:       "power3.inOut",
    }, 0);

    // Scroll unlock at ~1.8 s — animation continues independently of user scroll
    orbitTl.call(() => {
      document.body.style.overflow = "";
      lenis?.start();
      // Double-rAF defers refresh past the current paint so it never blocks a frame
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!cleanedUp) ScrollTrigger.refresh();
      }));
    }, [], isMobile ? 0 : 1.8);

    const lerp = (a: number, b: number, t: number) =>
      a + (b - a) * (t < 0 ? 0 : t > 1 ? 1 : t);

    let rotationOffset = 0;
    let absTime        = 0;
    let lastTime       = performance.now();
    let orbitVisible   = true;
    let lastCameraProgress = -1;

    function renderOrbit(time: number) {
      if (cleanedUp || !orbitVisible) return;

      const dt = Math.min((time - lastTime) / 16.667, 3) || 1;
      lastTime = time;

      // ── Camera (dimensional-section scroll) — only update when progress changes
      if (cameraProgress !== lastCameraProgress) {
        lastCameraProgress = cameraProgress;
        cameraTl?.progress(cameraProgress);
        spatialCameraEl.style.transform =
          `translate3d(${-camera.x}px,${-camera.y}px,${camera.z}px)`;
        spatialData.forEach((card) => {
          const focusDist = Math.abs(card.z + camera.z + 300);
          const op = focusDist < 100 ? 1 : Math.max(0, 1 - (focusDist - 100) / 650);
          card.el.style.opacity = op.toFixed(3);
        });
      }

      const sp = orbitParams.speedBlend;

      // ── Rotation: 287°/s fast (+90%) → 9°/s resting (+50%) ──────────────
      rotationOffset += lerp(0.080, 0.0027, sp) * dt;
      absTime        += dt * 0.016;

      // ── Ring orientation: X-crossing pattern ─────────────────────────────
      // ringTZ base transitions 0° → 25° as ring settles (clockwise lean).
      // Fast phase: large-amplitude ±55° swing on tiltZ passes through both
      // diagonal arms (+/ and \) so the orbit visually traces an X.
      // Three incommensurate frequencies (4.2, 3.2, 5.6) = aperiodic, no repeat.
      // tiltX stays in 47°–79° — never flat, never vertical.
      const oscAmt = Math.pow(Math.max(0, 1 - sp * 1.4), 2);
      // Desktop values unchanged. Mobile: higher restTX (58°) and larger restTZ (52°)
      // so the ring leans clockwise → right-inclined orbit on portrait screens.
      const restTX = isMobile ? 58 : 63;
      const restTZ = isMobile ? 52 : 25;
      const ringTX = restTX + 16 * Math.sin(absTime * 4.2 + 0.5) * oscAmt;
      const ringTZ = restTZ * (1 - oscAmt)                         // settles to restTZ
                   + 55 * Math.sin(absTime * 3.2)        * oscAmt  // X arm: ±55°
                   + 22 * Math.cos(absTime * 5.6 + 1.8)  * oscAmt; // 3rd angle

      // ── Orbit shape: tighter card spacing on desktop ──────────────────────
      const Rx = R * lerp(isMobile ? 0.78 : 0.68, isMobile ? 0.86 : 0.62, sp);
      const Ry = R * lerp(isMobile ? 0.52 : 0.44, isMobile ? 0.58 : 0.28, sp);

      const cosX = Math.cos(ringTX * Math.PI / 180);
      const sinX = Math.sin(ringTX * Math.PI / 180);
      const cosZ = Math.cos(ringTZ * Math.PI / 180);
      const sinZ = Math.sin(ringTZ * Math.PI / 180);

      const XFADE = R * 0.30;

      for (let i = 0; i < displayCount; i++) {
        const bCard = backCards[i];
        const fCard = frontCards[i];

        // Random scatter → even spacing, converges with speed reduction
        const angle = (Math.PI * 2 / displayCount) * i
          + randPhase[i] * Math.pow(Math.max(0, 1 - sp * 2.0), 2)
          + rotationOffset;

        // 3D tilted-ellipse → 2D projection
        const xf = Math.cos(angle) * Rx;
        const yf = Math.sin(angle) * Ry;
        const y1 = yf * cosX;
        const z1 = yf * sinX;
        let sX   = xf * cosZ - y1 * sinZ;
        let sY   = xf * sinZ + y1 * cosZ;
        const sZ = z1;

        // Micro-float breathing activates gently once nearly settled
        const floatAmt = Math.max(0, sp * 2.5 - 1.5);
        sY += Math.sin(absTime * 0.85 + i * 0.72) * 3.5 * floatAmt;

        // Depth cues — static filter avoids per-frame GPU texture invalidation
        const dn    = sZ / Math.max(1, R);
        const scale = (0.96 + 0.10 * dn).toFixed(3);
        // Snap zIndex to increments of 2 to skip redundant stacking context updates
        const zIdx  = String(Math.round((50 + dn * 40) / 2) * 2);

        // Fade — same value for all cards simultaneously
        const fade = orbitParams.cardFade;

        // Dual-layer crossfade — no DOM moves, no flicker
        const zc   = sZ < -XFADE ? -XFADE : sZ > XFADE ? XFADE : sZ;
        const fFrc = (zc / XFADE + 1) / 2;

        const xfm = `translate3d(${sX.toFixed(1)}px,${sY.toFixed(1)}px,0) scale(${scale})`;

        bCard.style.transform = xfm;
        bCard.style.opacity   = (fade * (1 - fFrc)).toFixed(3);
        if (bCard.style.zIndex !== zIdx) bCard.style.zIndex = zIdx;

        fCard.style.transform = xfm;
        fCard.style.opacity   = (fade * fFrc).toFixed(3);
        if (fCard.style.zIndex !== zIdx) fCard.style.zIndex = zIdx;
      }

      rafId = requestAnimationFrame(renderOrbit);
    }

    rafId = requestAnimationFrame(renderOrbit);

    // Robust IntersectionObserver — tracks each element's state independently
    const intersecting = new Set<Element>();
    visObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) intersecting.add(e.target);
        else intersecting.delete(e.target);
      });
      const anyVisible = intersecting.size > 0;
      if (anyVisible && !orbitVisible) {
        orbitVisible = true;
        lastTime = performance.now();
        if (!cleanedUp) rafId = requestAnimationFrame(renderOrbit);
      } else if (!anyVisible && orbitVisible) {
        orbitVisible = false;
        cancelAnimationFrame(rafId);
      }
    }, { threshold: 0.01 });
    visObs.observe(backLayer);
    visObs.observe(dimensionalSection);

    onResize = () => {
      R = getRadius();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    } // end initDesktopAnimations

    return () => {
      cleanedUp = true;
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
      // Clean up animation libs (may not have loaded yet if unmounted early)
      if (lenisRafFn && gsap) gsap.ticker.remove(lenisRafFn);
      if (lenis) lenis.destroy();
      if (orbitTl) orbitTl.kill();
      if (cameraTl) cameraTl.kill();
      if (typeof ScrollTrigger !== "undefined" && ScrollTrigger) {
        ScrollTrigger.getAll().forEach((t: { kill: () => void }) => t.kill());
      }
      if (visObs) visObs.disconnect();
      if (onResize) window.removeEventListener("resize", onResize);
      const sc = document.querySelector<HTMLElement>(".spatial-camera");
      const ds = document.querySelector<HTMLElement>(".dimensional-section");
      const fl = document.querySelector<HTMLElement>(".orbit-front-layer");
      if (sc) sc.innerHTML = "";
      if (ds) ds.style.height = "";
      if (fl) fl.innerHTML = "";
      document.querySelectorAll<HTMLElement>(".orbit-extra-bc").forEach(el => el.remove());
    };
  }, []);

  return (
    <div className="home-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div className="hero-section">
        {/* Back layer — cards with negative Z live here, rendered behind the logo */}
        <div className="orbit-back-layer">
          <div className="orbit-card transition-card">
            <div className="card-face front-face">
              <Image src={ORBIT_IMAGES[0]} alt="Portfolio work" width={110} height={145} loading="eager" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div className="card-face back-face">
              <Image src={CARD_DATA[0].image} alt="" fill sizes="(max-width: 768px) 88vw, (max-width: 1024px) 420px, 550px" className="card-bg-img" loading="eager" style={{ objectFit: "cover", objectPosition: "center" }} aria-hidden />
              <div className="card-bg-overlay" />
              <div className="card-glass-footer">
                <h3>{CARD_DATA[0].title}</h3>
                <p>{CARD_DATA[0].body}</p>
              </div>
            </div>
          </div>

          {ORBIT_IMAGES.slice(1).map((src, idx) => (
            <div key={idx} className="orbit-card">
              <div className="card-face front-face">
                <Image src={src} alt="Portfolio work" width={110} height={145} loading="eager" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Logo — sandwiched between the two orbit layers */}
        <div className="logo-container">
          <Image src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/assets/cxt-logo.webp" alt="CXT Logo" width={440} height={176} sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 440px" style={{ width: "100%", height: "auto" }} priority fetchPriority="high" />
        </div>

        {/* Front layer — cards with positive Z live here, rendered in front of the logo */}
        <div className="orbit-front-layer" />

        {/* ── Hero CTA ─────────────────────────────────────── */}
        <div className="hero-cta">
          <span className="hero-cta-eyebrow">Full-service digital studio</span>
          <h1 className="hero-cta-headline">
            We build<br />
            digital brands.
          </h1>
          <div className="hero-cta-actions">
            <a href="/contact" className="hero-cta-primary">Start a project ↗</a>
            <a href="/portfolio" className="hero-cta-outline">View our work</a>
          </div>
        </div>

        {/* Subtle scroll indicator — right side, fades in after orbit settles */}
        <div className="hero-scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </div>

      <div className="transition-layer" />

      <section className="dimensional-section">
        <div className="dimensional-container">
          <div className="spatial-camera" />
        </div>
      </section>

      {/* ── Mobile swipe traversal (replaces 3D section on small screens) ── */}
      <section className="mobile-swipe-section">
        <span className="mobile-swipe-label">What we do</span>
        <div className="mobile-swipe-track">
          {CARD_DATA.map((c, i) => (
            <div key={i} className="mobile-swipe-card" style={{ backgroundImage: `url("${c.image}")`, backgroundSize: "cover", backgroundPosition: "center" }}>
              <div className="card-bg-overlay" />
              <div className="card-glass-footer">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
        <span className="mobile-swipe-hint">Swipe to explore →</span>
      </section>

      {/* ── Brands Marquee ──────────────────────────────────── */}
      <section className="brands-section">
        <p className="brands-label">Brands we&apos;ve built for</p>
        <div className="brands-track-wrap">
          <div className="brands-track go-left">
            {[...PORTFOLIO_LOGOS, ...PORTFOLIO_LOGOS, ...PORTFOLIO_LOGOS, ...PORTFOLIO_LOGOS].map((logo, i) => (
              <div key={i} className="brand-logo-item">
                <Image src={logo.src} alt={logo.alt} width={160} height={72} style={{ objectFit: "contain", height: "78px", width: "auto" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="cta-rule" />
        <p className="cta-eyebrow">Ready to elevate your brand</p>
        <h2 className="cta-heading">
          Let&apos;s build<br />
          <em>something</em><br />
          iconic.
        </h2>
        <div className="cta-actions">
          <a href="/contact" className="cta-btn-primary">Start a project ↗</a>
          <a href="/contact" className="cta-btn-outline">View our work</a>
        </div>
      </section>
    </div>
  );
}
