"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const STYLES = `
  .blog-page {
    background: #0B0B0D;
    color: #fff;
    font-family: var(--font-body);
    overflow-x: clip;
  }

  /* ── HERO ──────────────────────────────────────────────────── */
  .blog-hero {
    min-height: 100vh;
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 0 52px 80px;
    position: relative; overflow: hidden;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .blog-hero-img {
    position: absolute; inset: 0; z-index: 0;
  }
  .blog-hero-img::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(11,11,13,0.88) 0%, rgba(11,11,13,0.45) 55%, rgba(11,11,13,0.18) 100%);
  }
  .blog-hero-bg {
    position: absolute; bottom: -0.08em; right: -0.04em;
    font-size: 26vw; font-weight: 900; letter-spacing: -0.06em;
    color: rgba(255,255,255,0.022); pointer-events: none;
    user-select: none; line-height: 1; z-index: 1;
    font-family: var(--font-heading);
  }
  .blog-hero > *:not(.blog-hero-img):not(.blog-hero-bg) { position: relative; z-index: 2; }
  .blog-cta-img {
    position: absolute; inset: 0; z-index: 0;
  }
  .blog-cta-img::after {
    content: ''; position: absolute; inset: 0;
    background: rgba(11,11,13,0.72);
  }
  .blog-eyebrow {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.38);
    margin-bottom: 28px; display: block;
  }
  .blog-h1 {
    font-family: var(--font-heading);
    font-size: clamp(48px, 8.5vw, 138px);
    font-weight: 800; line-height: 0.92; letter-spacing: -0.04em;
    color: #fff;
  }
  .blog-h1 span { display: block; }
  .blog-h1 .dim { color: rgba(255,255,255,0.28); }
  .blog-hero-desc {
    max-width: 560px;
    font-size: clamp(16px, 1.5vw, 20px); font-weight: 300;
    line-height: 1.75; color: rgba(255,255,255,0.52);
    margin-top: 48px;
  }
  .blog-hero-rule {
    width: 100%; height: 1px;
    background: rgba(255,255,255,0.07); margin-top: 64px;
  }
  .blog-hero-meta {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 28px;
  }
  .blog-hero-label {
    font-size: 11px; font-weight: 600; letter-spacing: 0.18em;
    text-transform: uppercase; color: rgba(255,255,255,0.28);
  }
  @media (max-width: 768px) {
    .blog-hero { padding: 0 24px 60px; }
    .blog-hero-bg { font-size: 38vw; }
  }
  @media (max-width: 480px) { .blog-h1 { font-size: clamp(30px, 10vw, 46px); letter-spacing: 0.04em; } }

  /* ── FILTER BAR ────────────────────────────────────────────── */
  .blog-filters {
    padding: 0 52px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
    display: flex; align-items: center; gap: 0;
    overflow-x: auto; scrollbar-width: none;
  }
  .blog-filters::-webkit-scrollbar { display: none; }
  .filter-btn {
    padding: 20px 28px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.14em;
    text-transform: uppercase; background: none; border: none; cursor: pointer;
    color: rgba(255,255,255,0.32); white-space: nowrap;
    border-bottom: 2px solid transparent;
    transition: color 0.2s, border-color 0.2s;
    font-family: var(--font-body);
    margin-bottom: -1px;
  }
  .filter-btn:hover { color: rgba(255,255,255,0.72); }
  .filter-btn.active { color: #fff; border-bottom-color: #fff; }
  @media (max-width: 768px) { .blog-filters { padding: 0 24px; } }

  /* ── FEATURED POST ─────────────────────────────────────────── */
  .blog-featured-wrap {
    padding: 80px 52px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .blog-featured {
    max-width: 1320px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 64px; align-items: center;
  }
  .featured-image {
    aspect-ratio: 16 / 10;
    background: #0f0f12;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 8px;
    position: relative; overflow: hidden;
  }
  .featured-image::before {
    content: '';
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 36px 36px;
  }
  .featured-image-label {
    position: absolute; bottom: 20px; left: 20px;
    font-size: 8px; font-weight: 700; letter-spacing: 0.22em;
    text-transform: uppercase; color: rgba(255,255,255,0.2);
  }
  .featured-content { display: flex; flex-direction: column; gap: 20px; }
  .post-category {
    font-size: 10px; font-weight: 700; letter-spacing: 0.22em;
    text-transform: uppercase; color: rgba(255,255,255,0.38);
  }
  .featured-title {
    font-family: var(--font-heading);
    font-size: clamp(28px, 3.5vw, 48px);
    font-weight: 700; letter-spacing: -0.03em; line-height: 1.05;
    color: #fff;
    text-decoration: none; display: block;
    transition: color 0.2s;
  }
  .featured-title:hover { color: rgba(255,255,255,0.72); }
  .featured-excerpt {
    font-size: 16px; font-weight: 300; line-height: 1.75;
    color: rgba(255,255,255,0.52);
  }
  .post-meta {
    display: flex; align-items: center; gap: 20px;
    font-size: 11px; color: rgba(255,255,255,0.28); letter-spacing: 0.04em;
  }
  .post-meta-sep { width: 3px; height: 3px; border-radius: 50%; background: rgba(255,255,255,0.2); }
  .read-more {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: #fff; text-decoration: none;
    transition: gap 0.2s;
  }
  .read-more:hover { gap: 14px; }
  @media (max-width: 1024px) { .blog-featured { grid-template-columns: 1fr; } }
  @media (max-width: 768px) { .blog-featured-wrap { padding: 56px 24px; } }

  /* ── POST GRID ─────────────────────────────────────────────── */
  .blog-grid-section {
    padding: 80px 52px 120px;
  }
  .blog-grid-inner { max-width: 1320px; margin: 0 auto; }
  .blog-grid-header {
    display: flex; align-items: baseline; justify-content: space-between;
    margin-bottom: 48px;
  }
  .blog-grid-label {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.35);
  }
  .blog-grid-count {
    font-size: 11px; color: rgba(255,255,255,0.22); letter-spacing: 0.06em;
  }
  .blog-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px 28px;
  }

  /* ── POST CARD ─────────────────────────────────────────────── */
  .post-card {
    display: flex; flex-direction: column; gap: 16px;
    padding-bottom: 40px;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .post-card-image {
    aspect-ratio: 16 / 9;
    background: #0f0f12;
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 6px;
    position: relative; overflow: hidden;
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
  }
  .post-card:hover .post-card-image { transform: translateY(-3px); }
  .post-card-image::before {
    content: '';
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  .card-category-wrap { display: flex; align-items: center; gap: 12px; }
  .card-category {
    font-size: 9px; font-weight: 700; letter-spacing: 0.22em;
    text-transform: uppercase;
    padding: 4px 10px; border-radius: 100px;
    background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.48);
  }
  .card-title {
    font-family: var(--font-heading);
    font-size: clamp(17px, 1.6vw, 22px);
    font-weight: 700; letter-spacing: -0.02em; line-height: 1.2;
    color: #fff; text-decoration: none; display: block;
    transition: color 0.2s;
  }
  .card-title:hover { color: rgba(255,255,255,0.7); }
  .card-excerpt {
    font-size: 14px; font-weight: 300; line-height: 1.75;
    color: rgba(255,255,255,0.44);
  }
  .card-meta {
    font-size: 10px; color: rgba(255,255,255,0.24); letter-spacing: 0.04em;
    display: flex; gap: 12px; align-items: center;
  }

  @media (max-width: 1200px) { .blog-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 768px) {
    .blog-grid { grid-template-columns: 1fr; }
    .blog-grid-section { padding: 56px 24px 80px; }
  }

  /* ── NEWSLETTER ────────────────────────────────────────────── */
  .blog-newsletter {
    padding: 120px 52px;
    border-top: 1px solid rgba(255,255,255,0.06);
    text-align: center;
    position: relative; overflow: hidden;
  }
  .blog-newsletter-bg {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    font-family: var(--font-heading);
    font-size: 18vw; font-weight: 900;
    color: rgba(255,255,255,0.04); white-space: nowrap;
    letter-spacing: -0.05em; pointer-events: none; user-select: none;
    line-height: 1; z-index: 1;
  }
  .newsletter-kicker {
    font-size: 11px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.55);
    margin-bottom: 24px; display: block; position: relative; z-index: 2;
  }
  .newsletter-h2 {
    font-family: var(--font-heading);
    font-size: clamp(36px, 5.5vw, 80px);
    font-weight: 800; letter-spacing: -0.04em; line-height: 0.95;
    color: #fff; margin-bottom: 20px; position: relative; z-index: 2;
  }
  .newsletter-sub {
    font-size: 16px; font-weight: 300; color: rgba(255,255,255,0.6);
    line-height: 1.7; margin-bottom: 40px; position: relative; z-index: 2;
  }
  .newsletter-form {
    display: flex; align-items: center; justify-content: center;
    gap: 12px; flex-wrap: wrap; position: relative; z-index: 2;
  }
  .newsletter-input {
    padding: 16px 24px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 100px; font-size: 14px; font-weight: 300;
    color: #fff; outline: none; width: 300px; max-width: 100%;
    font-family: var(--font-body);
    transition: border-color 0.2s;
  }
  .newsletter-input::placeholder { color: rgba(255,255,255,0.28); }
  .newsletter-input:focus { border-color: rgba(255,255,255,0.32); }
  .newsletter-btn {
    padding: 16px 36px;
    background: #fff; color: #000; border: none; cursor: pointer;
    border-radius: 100px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    font-family: var(--font-body);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .newsletter-btn:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(255,255,255,0.14); }
  @media (max-width: 768px) { .blog-newsletter { padding: 80px 24px; } }

  /* ── REVEAL ──────────────────────────────────────────────── */
  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1); }
  .reveal.visible { opacity: 1; transform: none; }
  .reveal-delay-1 { transition-delay: 0.08s; }
  .reveal-delay-2 { transition-delay: 0.16s; }
  .reveal-delay-3 { transition-delay: 0.24s; }
  .reveal-delay-4 { transition-delay: 0.32s; }
`;

const CATEGORIES = ["All", "Branding", "Web Dev", "SEO", "Marketing", "Design", "Automation"];

const FEATURED = {
  category: "Branding",
  title: "Why Your Brand Isn't Converting (And What to Fix First)",
  excerpt: "Most brands look fine. Fine doesn't move people. Here's the difference between a brand that gets remembered and one that gets scrolled past — and the exact things we fix first.",
  date: "May 14, 2026",
  readTime: "6 min read",
  slug: "/blog/why-your-brand-isnt-converting",
  image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/why-your-brand-isnt-converting.webp",
};

const POSTS = [
  {
    category: "SEO",
    title: "The SEO Shift Nobody Talks About in 2026",
    excerpt: "Search intent has evolved. The old playbook of keyword stuffing is dead. Here's how we approach search in a world where Google reads context, not just copy.",
    date: "May 10, 2026",
    readTime: "5 min",
    slug: "/blog/seo-shift-2026",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/seo-shift-2026.webp",
  },
  {
    category: "Web Dev",
    title: "Why We Build in Next.js (And When We Don't)",
    excerpt: "A framework isn't a religion. We use Next.js for most web projects — but not all of them. Here's our decision tree for picking the right stack.",
    date: "May 6, 2026",
    readTime: "7 min",
    slug: "/blog/why-we-build-in-nextjs",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/why-we-build-in-nextjs.webp",
  },
  {
    category: "Design",
    title: "The Invisible Rules of Premium UI",
    excerpt: "Premium interfaces don't look expensive because of fancy components. They follow a set of rules most people can't name but everyone can feel.",
    date: "Apr 28, 2026",
    readTime: "8 min",
    slug: "/blog/invisible-rules-premium-ui",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/invisible-rules-premium-ui.webp",
  },
  {
    category: "Marketing",
    title: "How We Structure a Paid Ads Strategy from Scratch",
    excerpt: "Most ad campaigns fail before the first rupee is spent. The problem isn't budget — it's structure. Here's the framework we start with every time.",
    date: "Apr 20, 2026",
    readTime: "6 min",
    slug: "/blog/paid-ads-strategy-from-scratch",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/paid-ads-strategy-from-scratch.webp",
  },
  {
    category: "Automation",
    title: "Three Workflows That Cut Client Admin by 70%",
    excerpt: "Billing, follow-ups, reporting — they eat hours. These three automation setups run in the background and give your team their time back.",
    date: "Apr 12, 2026",
    readTime: "4 min",
    slug: "/blog/three-workflows-cut-client-admin",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/three-workflows-cut-client-admin.webp",
  },
  {
    category: "Branding",
    title: "When a Logo Isn't the Problem",
    excerpt: "Clients often come to us wanting a new logo when what they actually need is clarity on positioning. Here's how to tell which problem you have.",
    date: "Apr 5, 2026",
    readTime: "5 min",
    slug: "/blog/when-logo-isnt-the-problem",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/when-logo-isnt-the-problem.webp",
  },
];

export default function BlogPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");

  useEffect(() => { document.title = "Insights — Control X Tech"; }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) (e.target as HTMLElement).classList.add("visible"); }),
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" }
    );
    rootRef.current?.querySelectorAll<HTMLElement>(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === "All"
    ? POSTS
    : POSTS.filter(p => p.category === activeCategory);

  return (
    <div className="blog-page" ref={rootRef}>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="blog-hero">
        <div className="blog-hero-img">
          <Image src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/hero.webp" alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} priority />
        </div>
        <div className="blog-hero-bg" aria-hidden>BLOG</div>
        <span className="blog-eyebrow reveal">Studio Insights</span>
        <h1 className="blog-h1">
          <span className="reveal reveal-delay-1">Things worth</span>
          <span className="reveal reveal-delay-2 dim">knowing.</span>
        </h1>
        <p className="blog-hero-desc reveal reveal-delay-3">
          Strategy, craft, and sharp takes on the work we do — written by the people doing it.
          No filler, no AI-generated fluff.
        </p>
        <div className="blog-hero-rule reveal reveal-delay-4" />
        <div className="blog-hero-meta reveal reveal-delay-4">
          <span className="blog-hero-label">Studio Notes · Control X Tech</span>
          <span className="blog-hero-label">{POSTS.length + 1} articles</span>
        </div>
      </section>

      {/* ── FILTERS ──────────────────────────────────────────── */}
      <div className="blog-filters">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-btn${activeCategory === cat ? " active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── FEATURED ─────────────────────────────────────────── */}
      {activeCategory === "All" && (
        <div className="blog-featured-wrap">
          <div className="blog-featured">
            <div className="featured-image reveal">
              <Image src={FEATURED.image} alt={FEATURED.title} fill style={{ objectFit: "cover" }} sizes="(max-width: 1024px) 90vw, 50vw" />
              <span className="featured-image-label">Featured</span>
            </div>
            <div className="featured-content">
              <span className="post-category reveal">{FEATURED.category}</span>
              <Link href={FEATURED.slug} className="featured-title reveal reveal-delay-1">
                {FEATURED.title}
              </Link>
              <p className="featured-excerpt reveal reveal-delay-2">{FEATURED.excerpt}</p>
              <div className="post-meta reveal reveal-delay-3">
                <span>{FEATURED.date}</span>
                <span className="post-meta-sep" />
                <span>{FEATURED.readTime}</span>
              </div>
              <Link href={FEATURED.slug} className="read-more reveal reveal-delay-3">
                Read article →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── GRID ─────────────────────────────────────────────── */}
      <section className="blog-grid-section">
        <div className="blog-grid-inner">
          <div className="blog-grid-header">
            <span className="blog-grid-label reveal">
              {activeCategory === "All" ? "All Articles" : activeCategory}
            </span>
            <span className="blog-grid-count">{filtered.length} posts</span>
          </div>
          <div className="blog-grid">
            {filtered.map((post, i) => (
              <div key={i} className={`post-card reveal reveal-delay-${Math.min((i % 3) + 1, 4)}`}>
                <div className="post-card-image">
                  <Image src={post.image} alt={post.title} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 30vw" />
                </div>
                <div className="card-category-wrap">
                  <span className="card-category">{post.category}</span>
                </div>
                <Link href={post.slug} className="card-title">{post.title}</Link>
                <p className="card-excerpt">{post.excerpt}</p>
                <div className="card-meta">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime} read</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────── */}
      <section className="blog-newsletter">
        <div className="blog-cta-img">
          <Image src="https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/cta.webp" alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} />
        </div>
        <div className="blog-newsletter-bg" aria-hidden>READ</div>
        <span className="newsletter-kicker reveal">Stay sharp</span>
        <h2 className="newsletter-h2 reveal reveal-delay-1">
          Ideas in your inbox,<br />not noise.
        </h2>
        <p className="newsletter-sub reveal reveal-delay-2">
          Occasional articles on design, growth, and the digital craft. No spam. Unsubscribe any time.
        </p>
        <form
          className="newsletter-form reveal reveal-delay-3"
          onSubmit={e => { e.preventDefault(); setEmail(""); }}
        >
          <input
            type="email"
            className="newsletter-input"
            placeholder="your@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="newsletter-btn">Subscribe</button>
        </form>
      </section>
    </div>
  );
}
