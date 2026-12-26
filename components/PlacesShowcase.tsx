"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

export type Place = { title: string; href: string; image: string; alt: string; text: string };

const BG = ["#23282B", "#17302E", "#E4D6BE", "#1B2233", "#CBD9E2", "#DDE0D1"];
const FG = ["#F6F1E5", "#F6F1E5", "#14202E", "#F6F1E5", "#14202E", "#14202E"];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function PlacesShowcase({ places }: { places: Place[] }) {
  const wrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const panels = [...wrap.querySelectorAll<HTMLElement>("[data-panel]")];
    const cards = [...wrap.querySelectorAll<HTMLElement>("[data-card]")];
    const canvases = [...wrap.querySelectorAll<HTMLCanvasElement>("[data-canvas]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const imgs = places.map((p) => { const im = new Image(); im.src = p.image; return im; });
    const lastCols = new Array(places.length).fill(-1);
    let raf = 0;
    let currentBg = -1;

    const draw = (i: number, progress: number) => {
      const cv = canvases[i], im = imgs[i];
      if (!cv || !im.complete || !im.naturalWidth) return;
      const W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      const cols = reduce || progress >= 1 ? W : Math.max(8, Math.round(9 * Math.pow(90, progress)));
      if (cols === lastCols[i] && cv.width === W) return;
      lastCols[i] = cols;
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d")!;
      const rows = Math.max(6, Math.round(cols * H / W));
      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const o = off.getContext("2d")!;
      const s = Math.max(cols / im.naturalWidth, rows / im.naturalHeight);
      o.drawImage(im, (cols - im.naturalWidth * s) / 2, (rows - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, 0, 0, W, H);
    };

    const update = () => {
      const vh = window.innerHeight;
      panels.forEach((panel, i) => {
        const r = panel.getBoundingClientRect();
        if (r.top < vh * 0.65 && r.bottom > vh * 0.35 && currentBg !== i) {
          currentBg = i;
          wrap.style.background = BG[i];
          wrap.style.color = FG[i];
        }
        const card = cards[i];
        const cr = card.getBoundingClientRect();
        if (cr.bottom < -100 || cr.top > vh + 100) return;
        const progress = clamp((vh - cr.top) / (vh * 0.5 + cr.height / 2));
        draw(i, progress);
        const tilt = i % 2 === 0 ? -1 : 1;
        const rot = reduce ? tilt : -2.6 + (tilt + 2.6) * progress;
        const scale = reduce ? 1 : 0.96 + 0.04 * progress;
        card.style.transform = `rotate(${rot}deg) scale(${scale})`;
      });
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    imgs.forEach((im) => { im.onload = () => { lastCols.fill(-1); update(); }; });
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [places]);

  return (
    <section ref={wrapRef} className="places" id="campus" aria-label="Places that teach">
      {places.map((p, i) => (
        <article key={p.title} data-panel className="place">
          <p className="places-counter">Places that teach · {i + 1} / {places.length}</p>
          <div className="place-stage">
            <div className="place-marquee" aria-hidden="true">
              <div className="place-track">
                {[0, 1].map((dup) => (
                  <span key={dup}>{Array.from({ length: 4 }).map((_, k) => `${p.title} · `).join("")}</span>
                ))}
              </div>
            </div>
            <Link data-card href={p.href} className="places-card" aria-label={p.title}>
              <canvas data-canvas role="img" aria-label={p.alt} />
            </Link>
          </div>
          <div className="place-foot">
            <div className="places-meta">
              <h3>{p.title}</h3>
              <p className="place-kicker">M.S.D. Public School · Campus</p>
              <p>{p.text}</p>
            </div>
            <Link href={p.href} className="places-cta">Explore →</Link>
          </div>
        </article>
      ))}
    </section>
  );
}
