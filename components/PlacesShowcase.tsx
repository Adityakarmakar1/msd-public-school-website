"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

export type Place = { title: string; href: string; image: string; alt: string; text: string };

const BG = ["#23282B", "#17302E", "#E4D6BE", "#1B2233", "#CBD9E2", "#DDE0D1"];
const FG = ["#F6F1E5", "#F6F1E5", "#14202E", "#F6F1E5", "#14202E", "#14202E"];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
function hexRgb(h: string) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
function mix(a: string, b: string, t: number) {
  const A = hexRgb(a), B = hexRgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
}

export default function PlacesShowcase({ places }: { places: Place[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const stage = wrap.querySelector<HTMLElement>("[data-stage]")!;
    const cards = [...wrap.querySelectorAll<HTMLElement>("[data-card]")];
    const words = [...wrap.querySelectorAll<HTMLElement>("[data-word]")];
    const metas = [...wrap.querySelectorAll<HTMLElement>("[data-meta]")];
    const counter = wrap.querySelector<HTMLElement>("[data-counter]")!;
    const canvases = [...wrap.querySelectorAll<HTMLCanvasElement>("[data-canvas]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const imgs = places.map((p) => { const im = new Image(); im.src = p.image; return im; });
    const lastCols = new Array(places.length).fill(-1);
    let raf = 0;

    const draw = (i: number, sharp: number) => {
      const cv = canvases[i], im = imgs[i];
      if (!cv || !im.complete || !im.naturalWidth) return;
      const W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      const cols = reduce || sharp >= 1 ? W : Math.max(8, Math.round(9 * Math.pow(90, sharp)));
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
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const progress = clamp(-rect.top / Math.max(1, total));
      const f = progress * places.length;
      const i = Math.min(places.length - 1, Math.floor(f));
      const t = i === places.length - 1 ? Math.min(1, f - i + 0.001) : f - i;
      const next = Math.min(places.length - 1, i + 1);
      const bgT = ease(seg(t, 0.82, 1));
      stage.style.background = mix(BG[i], BG[next], bgT);
      stage.style.color = bgT < 0.5 ? FG[i] : FG[next];
      counter.textContent = `Places that teach · ${i + 1} / ${places.length}`;

      places.forEach((_, k) => {
        const card = cards[k], word = words[k], meta = metas[k];
        if (k === i) {
          // Locked phase: depixelate (0-.3), zoom forward (.15-.75), word scrolls L->R, meta fades (.45-.7), exit (.85-1)
          const sharp = seg(t, 0, 0.18);
          draw(k, sharp);
          const zoom = 0.88 + 0.17 * ease(seg(t, 0.18, 0.85));
          const exit = seg(t, 0.86, 1);
          const tilt = (k % 2 === 0 ? -1 : 1) * (1 - seg(t, 0, 0.4)) + (k % 2 === 0 ? -0.6 : 0.6);
          card.style.opacity = `${1 - exit}`;
          card.style.transform = `translate3d(-50%, calc(-50% - ${exit * 9}vh), 0) scale(${zoom * (1 - exit * 0.05)}) rotate(${tilt}deg)`;
          card.style.zIndex = "10";
          card.style.pointerEvents = exit > 0.4 ? "none" : "auto";
          const wx = 26 - 52 * seg(t, 0.15, 0.9);
          word.style.opacity = `${clamp(seg(t, 0, 0.12)) * (1 - exit)}`;
          word.style.transform = `translate3d(calc(-50% + ${wx}vw), -50%, 0)`;
          const mIn = ease(seg(t, 0.22, 0.48));
          meta.style.opacity = `${mIn * (1 - exit)}`;
          meta.style.transform = `translate3d(0, ${(1 - mIn) * 34 - exit * 20}px, 0)`;
          meta.style.pointerEvents = mIn > 0.6 && exit < 0.4 ? "auto" : "none";
        } else if (k === next && t > 0.82) {
          const e = seg(t, 0.82, 1);
          draw(k, e * 0.25);
          card.style.opacity = `${e}`;
          card.style.transform = `translate3d(-50%, calc(-50% + ${(1 - e) * 16}vh), 0) scale(${0.88 + e * 0.04}) rotate(${k % 2 === 0 ? -2.4 : 2.4}deg)`;
          card.style.zIndex = "9";
          card.style.pointerEvents = "none";
          word.style.opacity = "0";
          meta.style.opacity = "0";
          meta.style.pointerEvents = "none";
        } else {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          word.style.opacity = "0";
          meta.style.opacity = "0";
          meta.style.pointerEvents = "none";
        }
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
    <div ref={wrapRef} className="places-locked" id="campus">
      <section data-stage className="places-stage" aria-label="Places that teach">
        <p data-counter className="places-counter">Places that teach · 1 / {places.length}</p>
        {places.map((p) => (
          <div key={p.title} data-word className="places-word" aria-hidden="true">{p.title} · {p.title}</div>
        ))}
        {places.map((p) => (
          <Link key={p.title} data-card href={p.href} className="places-card" aria-label={p.title}>
            <canvas data-canvas role="img" aria-label={p.alt} />
          </Link>
        ))}
        {places.map((p) => (
          <div key={p.title} data-meta className="place-foot">
            <div className="places-meta">
              <h3>{p.title}</h3>
              <p className="place-kicker">M.S.D. Public School · Campus</p>
              <p>{p.text}</p>
            </div>
            <Link href={p.href} className="places-cta">Explore →</Link>
          </div>
        ))}
      </section>
    </div>
  );
}
