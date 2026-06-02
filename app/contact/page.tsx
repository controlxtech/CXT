"use client";
import { useEffect, useRef, useState } from "react";

const TRAIL_LIFE = 380; // ms — glass re-forms relatively quickly (sand re-filling)
const HOLE_R     = 76;  // base dig-hole radius (CSS px)

/** Pre-render a grain texture for the frosted-glass canvas layer. */
function makeGrainCanvas(w: number, h: number): HTMLCanvasElement {
  const nc = document.createElement("canvas");
  nc.width = w; nc.height = h;
  const nctx = nc.getContext("2d")!;
  const id = nctx.createImageData(w, h);
  const d  = id.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = (Math.random() * 26) | 0; // very subtle per-pixel alpha
  }
  nctx.putImageData(id, 0, 0);
  return nc;
}

const STYLES = `
  .contact-page {
    min-height: 100vh;
    background: #0B0B0D;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 130px 40px 140px;
    font-family: var(--font-body);
    color: #fff;
  }
  @media (max-width: 640px) { .contact-page { padding: 100px 16px 80px; } }

  /* ── Crystal glass card ──────────────────────────────────────── */
  .glass-card {
    position: relative;
    width: 100%;
    max-width: 820px;
    border-radius: 28px;
    /* translucent glass background */
    background: linear-gradient(
      145deg,
      rgba(255,255,255,0.07) 0%,
      rgba(200,218,255,0.04) 50%,
      rgba(255,255,255,0.06) 100%
    );
    /* real background blur = actual glass effect */
    backdrop-filter: blur(28px) saturate(1.4) brightness(1.08);
    -webkit-backdrop-filter: blur(28px) saturate(1.4) brightness(1.08);
    /* multi-layer border for glass depth */
    border: 1px solid rgba(255,255,255,0.22);
    box-shadow:
      inset 0 1.5px 0 rgba(255,255,255,0.30),   /* top lit edge */
      inset 1px  0 0 rgba(255,255,255,0.10),     /* left lit edge */
      inset -1px 0 0 rgba(255,255,255,0.04),     /* right edge */
      inset 0 -1px 0 rgba(0,0,0,0.20),           /* bottom shadow */
      0 0 0 1px rgba(0,0,0,0.25),                /* outer border */
      0 60px 120px rgba(0,0,0,0.55);             /* depth shadow */
    overflow: hidden;
  }

  /* canvas sits on top — pointer-events:none keeps all form inputs interactive */
  .glass-canvas {
    position: absolute;
    top: 0; left: 0;
    pointer-events: none;
    z-index: 5;
    display: block;
  }

  /* content under the glass layer */
  .glass-content {
    position: relative;
    z-index: 1;
    padding: 64px 64px 80px;
  }
  @media (max-width: 768px) { .glass-content { padding: 48px 36px 64px; } }
  @media (max-width: 480px) { .glass-content { padding: 36px 24px 52px; } }

  /* ── Mobile scratch hint ─────────────────────────────────────── */
  .scratch-hint {
    display: none;
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.25em; text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    text-align: center;
    margin-bottom: 28px;
  }
  @media (max-width: 768px) { .scratch-hint { display: block; } }

  /* ── Form content ───────────────────────────────────────────── */
  .contact-intro {
    font-size: clamp(16px, 1.6vw, 22px);
    font-weight: 300; line-height: 1.65;
    color: rgba(255,255,255,0.82);
    margin-bottom: 52px; max-width: 640px;
  }
  .contact-intro strong { font-weight: 600; color: #fff; }

  .service-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 60px; }
  .service-pill {
    padding: 10px 20px; border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.18);
    font-size: 13px; font-weight: 500;
    color: rgba(255,255,255,0.55); background: transparent;
    transition: all 0.22s ease; user-select: none; cursor: pointer;
  }
  .service-pill:hover { border-color: rgba(255,255,255,0.45); color: rgba(255,255,255,0.9); }
  .service-pill.active { background: rgba(255,255,255,0.95); border-color: transparent; color: #000; }
  @media (max-width: 480px) { .service-pill { padding: 9px 16px; font-size: 12px; } }

  .form-row { margin-bottom: 40px; position: relative; }
  .form-row input,
  .form-row select,
  .form-row textarea {
    width: 100%; background: transparent; border: none;
    border-bottom: 1px solid rgba(255,255,255,0.15);
    color: #fff; font-family: inherit; font-size: 16px; font-weight: 400;
    padding: 14px 0 12px; outline: none;
    transition: border-color 0.3s ease;
    -webkit-appearance: none; appearance: none; border-radius: 0; cursor: text;
  }
  .form-row input::placeholder,
  .form-row textarea::placeholder { color: rgba(255,255,255,0.28); }
  .form-row select { color: rgba(255,255,255,0.28); cursor: pointer; }
  .form-row select.filled { color: #fff; }
  .form-row select option { background: #0f0f12; color: #fff; }
  .form-row textarea { resize: none; min-height: 90px; }
  .form-row input:focus,
  .form-row select:focus,
  .form-row textarea:focus { border-bottom-color: rgba(255,255,255,0.30); }

  .field-line {
    position: absolute; bottom: 0; left: 0;
    height: 1px; width: 0; background: #fff;
    transition: width 0.45s cubic-bezier(0.16,1,0.3,1); pointer-events: none;
  }
  .form-row:focus-within .field-line { width: 100%; }

  .select-wrap { position: relative; }
  .select-chevron {
    position: absolute; right: 0; top: 50%; transform: translateY(-50%);
    color: rgba(255,255,255,0.3); pointer-events: none; font-size: 11px;
  }

  .budget-group { margin-bottom: 48px; }
  .budget-label {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase;
    color: rgba(255,255,255,0.32); display: block; margin-bottom: 18px;
  }
  .budget-pills { display: flex; flex-wrap: wrap; gap: 10px; }
  .budget-pill {
    padding: 10px 20px; border-radius: 100px;
    border: 1px solid rgba(255,255,255,0.16);
    font-size: 13px; font-weight: 500;
    color: rgba(255,255,255,0.5); background: transparent;
    transition: all 0.22s ease; user-select: none; cursor: pointer;
  }
  .budget-pill:hover { border-color: rgba(255,255,255,0.42); color: rgba(255,255,255,0.85); }
  .budget-pill.active { background: rgba(255,255,255,0.95); border-color: transparent; color: #000; }
  @media (max-width: 480px) { .budget-pill { padding: 9px 14px; font-size: 12px; } }

  .contact-submit { display: flex; align-items: center; gap: 36px; flex-wrap: wrap; margin-top: 24px; }
  .submit-btn {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 17px 52px; background: #fff; color: #000; border: none;
    border-radius: 100px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.16em; text-transform: uppercase; font-family: var(--font-body);
    transition: transform 0.28s ease, box-shadow 0.28s ease; cursor: pointer;
  }
  .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 20px 56px rgba(255,255,255,0.16); }
  .submit-note { font-size: 12px; color: rgba(255,255,255,0.28); line-height: 1.65; }
  .submit-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none !important; box-shadow: none !important; }
  .submit-success { font-size: 15px; font-weight: 500; color: rgba(255,255,255,0.8); padding: 20px 0; }
  .contact-submit .submit-note[data-error] { color: rgba(255,120,120,0.8); }
  .submit-sent { padding: 20px 0; }
  .send-another-btn {
    margin-top: 14px; display: block;
    font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    color: rgba(255,255,255,0.35); background: none; border: none;
    cursor: pointer; padding: 0; font-family: var(--font-body);
    transition: color 0.2s ease;
  }
  .send-another-btn:hover { color: rgba(255,255,255,0.72); }
`;

const SERVICES = ["SEO", "SMM / Ads", "Web Development", "Branding", "UI/UX Design", "Automation"];
const BUDGETS  = ["50,000 Rs – 1,50,000 Rs", "1,50,000 Rs – 5,00,000 Rs", "More than 5,00,000 Rs"];
const SOURCES  = ["Google Search", "Social Media", "Referral", "Event / Conference", "Cold Outreach", "Other"];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget]     = useState("");
  const [source, setSource]     = useState("");
  const [status, setStatus]     = useState<Status>("idle");
  const glassRef  = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const formRef   = useRef<HTMLFormElement>(null);

  const toggleService = (s: string) =>
    setServices(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const handleSubmit = async (e: React.BaseSyntheticEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    const payload = {
      name:        fd.get("name"),
      email:       fd.get("email"),
      company:     fd.get("company"),
      designation: fd.get("designation"),
      phone:       fd.get("phone"),
      message:     fd.get("message"),
      services,
      budget,
      source,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("sent");
        formRef.current?.reset();
        setServices([]);
        setBudget("");
        setSource("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => { document.title = "Contact — Control X Tech"; }, []);

  useEffect(() => {
    const glass  = glassRef.current;
    const canvas = canvasRef.current;
    if (!glass || !canvas) return;

    const ctx = canvas.getContext("2d")!;
    let grainCanvas: HTMLCanvasElement | null = null;
    let raf = 0;

    // ── Size canvas to match card pixel-perfectly ──────────────────────────
    const resize = () => {
      const W = glass.offsetWidth;
      const H = glass.offsetHeight;
      if (!W || !H) return;
      canvas.width  = W;
      canvas.height = H;
      canvas.style.width  = W + "px";
      canvas.style.height = H + "px";
      grainCanvas = makeGrainCanvas(W, H);
    };
    resize();

    // ── Stamp ring buffer ──────────────────────────────────────────────────
    type Debris = { dx: number; dy: number; r: number };
    type Stamp  = { x: number; y: number; t: number; angle: number; stretch: number; debris: Debris[] };
    const stamps: Stamp[] = [];

    // Track previous positions so each stamp knows its drag direction
    let prevMouseX = -1, prevMouseY = -1;
    const prevTouchPos = new Map<number, { x: number; y: number }>();

    const isMobile = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const holeRadius = isMobile ? HOLE_R * 0.25 : HOLE_R;

    const makeStamp = (x: number, y: number, px: number, py: number): Stamp => {
      const dx      = px < 0 ? 0 : x - px;
      const dy      = py < 0 ? 0 : y - py;
      const speed   = Math.hypot(dx, dy);
      const angle   = speed > 0.5 ? Math.atan2(dy, dx) : 0;
      const stretch = Math.min(speed * 0.038, 1.8);
      const debris: Debris[] = Array.from({ length: 10 }, () => {
        const a    = angle + (Math.random() - 0.5) * Math.PI * 1.4;
        const dist = holeRadius * (0.70 + Math.random() * 0.75);
        return { dx: Math.cos(a) * dist, dy: Math.sin(a) * dist, r: 1.5 + Math.random() * 4 };
      });
      return { x, y, t: performance.now(), angle, stretch, debris };
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = glass.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      stamps.push(makeStamp(x, y, prevMouseX, prevMouseY));
      prevMouseX = x; prevMouseY = y;
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onMouseLeave = () => { prevMouseX = -1; prevMouseY = -1; };

    const onTouchMove = (e: TouchEvent) => {
      const rect = glass.getBoundingClientRect();
      for (const t of e.changedTouches) {
        const x = t.clientX - rect.left, y = t.clientY - rect.top;
        const prev = prevTouchPos.get(t.identifier) ?? { x: -1, y: -1 };
        stamps.push(makeStamp(x, y, prev.x, prev.y));
        prevTouchPos.set(t.identifier, { x, y });
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onTouchEnd = (e: TouchEvent) => {
      for (const t of e.changedTouches) prevTouchPos.delete(t.identifier);
    };

    glass.addEventListener("mousemove",  onMouseMove);
    glass.addEventListener("mouseleave", onMouseLeave);
    glass.addEventListener("touchmove",  onTouchMove,  { passive: true });
    glass.addEventListener("touchend",   onTouchEnd,   { passive: true });
    glass.addEventListener("touchcancel",onTouchEnd,   { passive: true });

    // ── Main draw loop ────────────────────────────────────────────────────
    const draw = (now: number) => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // ── 1. Grain (frosted texture) ─────────────────────────────────────
      if (grainCanvas) {
        ctx.globalAlpha = 0.60;
        ctx.drawImage(grainCanvas, 0, 0);
        ctx.globalAlpha = 1;
      }

      // ── 2. Base glass tint — cool blue-white (more opaque = more dramatic dig) ─
      ctx.fillStyle = "rgba(210,228,255,0.20)";
      ctx.fillRect(0, 0, W, H);

      // ── 3. Top specular highlight ──────────────────────────────────────
      const topSpec = ctx.createLinearGradient(0, 0, 0, H * 0.28);
      topSpec.addColorStop(0,    "rgba(255,255,255,0.38)");
      topSpec.addColorStop(0.12, "rgba(255,255,255,0.20)");
      topSpec.addColorStop(0.50, "rgba(255,255,255,0.04)");
      topSpec.addColorStop(1,    "rgba(255,255,255,0)");
      ctx.fillStyle = topSpec;
      ctx.fillRect(0, 0, W, H * 0.28);

      // ── 4. Left edge sheen ─────────────────────────────────────────────
      const leftSpec = ctx.createLinearGradient(0, 0, 90, 0);
      leftSpec.addColorStop(0, "rgba(255,255,255,0.16)");
      leftSpec.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = leftSpec;
      ctx.fillRect(0, 0, 90, H);

      // ── 5. Diagonal specular (glass facet) ────────────────────────────
      const diagSpec = ctx.createLinearGradient(W * 0.52, 0, W * 0.88, H * 0.38);
      diagSpec.addColorStop(0,    "rgba(255,255,255,0)");
      diagSpec.addColorStop(0.40, "rgba(255,255,255,0.08)");
      diagSpec.addColorStop(1,    "rgba(255,255,255,0)");
      ctx.fillStyle = diagSpec;
      ctx.fillRect(W * 0.36, 0, W * 0.64, H * 0.40);

      // ── 6. Bottom depth vignette ───────────────────────────────────────
      const botSpec = ctx.createLinearGradient(0, H * 0.82, 0, H);
      botSpec.addColorStop(0, "rgba(0,0,0,0)");
      botSpec.addColorStop(1, "rgba(0,0,0,0.12)");
      ctx.fillStyle = botSpec;
      ctx.fillRect(0, H * 0.82, W, H * 0.18);

      // ── 7. Dig holes ──────────────────────────────────────────────────
      const cutoff = now - TRAIL_LIFE;
      while (stamps.length && stamps[0].t < cutoff) stamps.shift();

      if (stamps.length > 0) {
        // Pass B: dig out the glass — elongated in movement direction, hard edges
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        for (const s of stamps) {
          const age   = (now - s.t) / TRAIL_LIFE;
          const r     = holeRadius * (1 - age * 0.12);
          const alpha = Math.pow(1 - age, 1.15);

          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.angle);
          // stretch along drag axis (like a shovel scraping forward)
          ctx.scale(1 + s.stretch * 0.90, 1 / (1 + s.stretch * 0.40));

          const holeG = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
          holeG.addColorStop(0,    `rgba(0,0,0,${alpha.toFixed(3)})`);
          holeG.addColorStop(0.68, `rgba(0,0,0,${alpha.toFixed(3)})`); // flat solid core
          holeG.addColorStop(0.86, `rgba(0,0,0,${(alpha * 0.40).toFixed(3)})`); // hard edge falloff
          holeG.addColorStop(1,    "rgba(0,0,0,0)");

          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fillStyle = holeG;
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      raf = stamps.length > 0 ? requestAnimationFrame(draw) : 0;
    };

    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => { resize(); if (!raf) raf = requestAnimationFrame(draw); });
    ro.observe(glass);

    return () => {
      glass.removeEventListener("mousemove",   onMouseMove);
      glass.removeEventListener("mouseleave",  onMouseLeave);
      glass.removeEventListener("touchmove",   onTouchMove);
      glass.removeEventListener("touchend",    onTouchEnd);
      glass.removeEventListener("touchcancel", onTouchEnd);
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="contact-page">
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      <div className="glass-card" ref={glassRef}>
        <canvas className="glass-canvas" ref={canvasRef} />

        <div className="glass-content">
          <p className="scratch-hint">Drag to scratch the glass</p>

          <p className="contact-intro">
            Got a project in mind, a quick question, or just need a{" "}
            <strong>second opinion on those insane ideas?</strong>{" "}
            We&apos;re all ears.
          </p>

          <div className="service-pills">
            {SERVICES.map(s => (
              <button key={s} type="button"
                className={`service-pill${services.includes(s) ? " active" : ""}`}
                onClick={() => toggleService(s)}>
                {s}
              </button>
            ))}
          </div>

          <form ref={formRef} onSubmit={handleSubmit} autoComplete="off">
            {[
              { name: "name",        placeholder: "Name",             type: "text"  },
              { name: "email",       placeholder: "Email",            type: "email" },
              { name: "company",     placeholder: "Company name",     type: "text"  },
              { name: "designation", placeholder: "Your Designation", type: "text"  },
              { name: "phone",       placeholder: "Phone Number",     type: "tel"   },
            ].map(f => (
              <div key={f.name} className="form-row">
                <input name={f.name} type={f.type} placeholder={f.placeholder}
                  required={["name","email"].includes(f.name)} />
                <span className="field-line" />
              </div>
            ))}

            <div className="form-row">
              <div className="select-wrap">
                <select value={source} onChange={e => setSource(e.target.value)}
                  className={source ? "filled" : ""}>
                  <option value="" disabled>How did you hear about us</option>
                  {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <span className="select-chevron">▾</span>
              </div>
              <span className="field-line" />
            </div>

            <div className="budget-group">
              <span className="budget-label">Your budget</span>
              <div className="budget-pills">
                {BUDGETS.map(b => (
                  <button key={b} type="button"
                    className={`budget-pill${budget === b ? " active" : ""}`}
                    onClick={() => setBudget(p => p === b ? "" : b)}>
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              <textarea name="message" placeholder="Share details about your project" rows={4} />
              <span className="field-line" />
            </div>

            {status === "sent" ? (
              <div className="submit-sent">
                <p className="submit-success">Message sent! We&apos;ll be in touch within 24 hours.</p>
                <button type="button" className="send-another-btn" onClick={() => setStatus("idle")}>
                  Send another message
                </button>
              </div>
            ) : (
              <div className="contact-submit">
                <button type="submit" className="submit-btn" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send Message ↗"}
                </button>
                <p className="submit-note">
                  {status === "error"
                    ? "Something went wrong. Please try again."
                    : <>We typically respond<br />within 24 hours.</>}
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
