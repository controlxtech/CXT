import { getPost, getAllSlugs, type Section } from "@/lib/blog-posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} — Control X Tech`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
      type: "article",
    },
  };
}

function renderSection(s: Section, i: number) {
  if (s.type === "h2")
    return <h2 key={i} className="bp-h2">{s.content as string}</h2>;
  if (s.type === "h3")
    return <h3 key={i} className="bp-h3">{s.content as string}</h3>;
  if (s.type === "p")
    return <p key={i} className="bp-p">{s.content as string}</p>;
  if (s.type === "blockquote")
    return (
      <blockquote key={i} className="bp-quote">
        {s.content as string}
      </blockquote>
    );
  if (s.type === "ul")
    return (
      <ul key={i} className="bp-ul">
        {(s.content as string[]).map((item, j) => (
          <li key={j} className="bp-li">{item}</li>
        ))}
      </ul>
    );
  return null;
}

const STYLES = `
  .bp-page {
    background: #0B0B0D; color: #fff;
    font-family: var(--font-body);
    min-height: 100vh;
  }

  /* ── Hero ─────────────────────────────────────────────── */
  .bp-hero {
    position: relative; height: 72vh; min-height: 480px; max-height: 760px;
    overflow: hidden;
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 0 52px 60px;
  }
  .bp-hero-img {
    position: absolute; inset: 0; z-index: 0;
  }
  .bp-hero-img::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(11,11,13,0.9) 0%, rgba(11,11,13,0.4) 50%, rgba(11,11,13,0.15) 100%);
  }
  .bp-hero-content { position: relative; z-index: 1; max-width: 860px; }
  .bp-eyebrow {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: rgba(255,255,255,0.38);
    display: flex; align-items: center; gap: 12px; margin-bottom: 22px;
  }
  .bp-eyebrow-sep { width: 3px; height: 3px; border-radius: 50%; background: rgba(255,255,255,0.2); }
  .bp-title {
    font-family: var(--font-heading);
    font-size: clamp(30px, 4.5vw, 62px);
    font-weight: 800; line-height: 1.0; letter-spacing: -0.03em; color: #fff;
    margin-bottom: 28px;
  }
  .bp-meta {
    display: flex; align-items: center; gap: 16px;
    font-size: 11px; color: rgba(255,255,255,0.38); letter-spacing: 0.06em;
  }
  .bp-meta-sep { width: 3px; height: 3px; border-radius: 50%; background: rgba(255,255,255,0.2); }
  @media (max-width: 768px) {
    .bp-hero { padding: 0 24px 44px; height: 56vh; }
  }

  /* ── Back link ────────────────────────────────────────── */
  .bp-back {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 24px 52px;
    font-size: 10px; font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; color: rgba(255,255,255,0.3);
    text-decoration: none; transition: color 0.2s;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .bp-back:hover { color: rgba(255,255,255,0.7); }
  @media (max-width: 768px) { .bp-back { padding: 18px 24px; } }

  /* ── Article body ─────────────────────────────────────── */
  .bp-body {
    max-width: 720px; margin: 0 auto;
    padding: 72px 52px 120px;
  }
  .bp-h2 {
    font-family: var(--font-heading);
    font-size: clamp(22px, 2.6vw, 34px);
    font-weight: 700; letter-spacing: -0.02em; line-height: 1.12;
    color: #fff; margin: 56px 0 20px;
  }
  .bp-h2:first-child { margin-top: 0; }
  .bp-h3 {
    font-size: clamp(16px, 1.4vw, 20px);
    font-weight: 600; letter-spacing: -0.01em; line-height: 1.3;
    color: rgba(255,255,255,0.88); margin: 36px 0 12px;
  }
  .bp-p {
    font-size: clamp(15px, 1.05vw, 17px);
    font-weight: 300; line-height: 1.84;
    color: rgba(255,255,255,0.6);
    margin-bottom: 22px;
  }
  .bp-quote {
    border-left: 2px solid rgba(255,255,255,0.18);
    padding: 6px 0 6px 28px; margin: 40px 0;
    font-size: clamp(16px, 1.3vw, 20px);
    font-weight: 300; line-height: 1.65;
    color: rgba(255,255,255,0.55);
    font-style: italic;
  }
  .bp-ul {
    list-style: none; padding: 0; margin: 0 0 28px; display: flex; flex-direction: column; gap: 12px;
  }
  .bp-li {
    padding-left: 20px; position: relative;
    font-size: clamp(15px, 1.05vw, 17px); font-weight: 300;
    line-height: 1.72; color: rgba(255,255,255,0.58);
  }
  .bp-li::before {
    content: ''; position: absolute; left: 0; top: 0.7em;
    width: 5px; height: 5px; border-radius: 50%;
    background: rgba(255,255,255,0.22);
  }
  @media (max-width: 768px) {
    .bp-body { padding: 48px 24px 80px; }
  }

  /* ── Footer nav ──────────────────────────────────────── */
  .bp-foot {
    border-top: 1px solid rgba(255,255,255,0.06);
    padding: 48px 52px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .bp-foot-cta {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 14px 32px; background: #fff; color: #000;
    border-radius: 100px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.14em; text-transform: uppercase;
    text-decoration: none;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .bp-foot-cta:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(255,255,255,0.14); }
  @media (max-width: 768px) {
    .bp-foot { padding: 36px 24px; flex-direction: column; gap: 20px; align-items: flex-start; }
  }
`;

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="bp-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ── Hero ──────────────────────────────────────── */}
      <section className="bp-hero">
        <div className="bp-hero-img">
          <Image src={post.image} alt={post.title} fill style={{ objectFit: "cover" }} priority sizes="100vw" />
        </div>
        <div className="bp-hero-content">
          <div className="bp-eyebrow">
            <span>{post.category}</span>
            <span className="bp-eyebrow-sep" />
            <span>{post.readTime}</span>
            <span className="bp-eyebrow-sep" />
            <span>{post.date}</span>
          </div>
          <h1 className="bp-title">{post.title}</h1>
        </div>
      </section>

      {/* ── Back ────────────────────────────────────── */}
      <Link href="/blog" className="bp-back">← Back to all articles</Link>

      {/* ── Article ─────────────────────────────────── */}
      <article className="bp-body">
        {post.body.map((section, i) => renderSection(section, i))}
      </article>

      {/* ── Footer ──────────────────────────────────── */}
      <div className="bp-foot">
        <Link href="/blog" className="bp-back" style={{ padding: 0, border: "none" }}>
          ← More articles
        </Link>
        <Link href="/contact" className="bp-foot-cta">Start a project ↗</Link>
      </div>
    </div>
  );
}
