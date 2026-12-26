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
    const imgsEl = [...wrap.querySelectorAll<HTMLImageElement>("[data-img]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let smoothF = -1;
    let running = false;

    const update = () => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const progress = clamp(-rect.top / Math.max(1, total));
      const targetF = progress * places.length;
      if (smoothF < 0) smoothF = targetF;
      smoothF += (targetF - smoothF) * 0.14;
      if (Math.abs(targetF - smoothF) < 0.0004) smoothF = targetF;
      const f = smoothF;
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
          imgsEl[k].style.filter = `blur(${((1-sharp)*7).toFixed(2)}px)`;
          const zoom = 0.88 + 0.17 * ease(seg(t, 0.18, 0.85));
          const exit = seg(t, 0.8, 0.93);
          const enter = k === 0 ? seg(t, 0, 0.16) : 1;
          const tilt = (k % 2 === 0 ? -1 : 1) * (1 - seg(t, 0, 0.4)) + (k % 2 === 0 ? -0.6 : 0.6);
          card.style.opacity = `${clamp(enter*2) * (1 - seg(t,0.94,1))}`;
          card.style.transform = `translate3d(-50%, calc(-50% + ${(1-enter)*46 - exit*58}vh), 0) scale(${zoom}) rotate(${tilt}deg)`;
          card.style.zIndex = "10";
          card.style.pointerEvents = exit > 0.4 ? "none" : "auto";
          const wx = 26 - 52 * seg(t, 0.15, 0.9);
          word.style.opacity = `${clamp(seg(t, 0.06, 0.2)) * (1 - seg(t, 0.8, 0.9))}`;
          word.style.transform = `translate3d(calc(-50% + ${wx}vw), -50%, 0)`;
          const mIn = ease(seg(t, 0.22, 0.48));
          meta.style.opacity = `${mIn * (1 - seg(t, 0.8, 0.9))}`;
          meta.style.transform = `translate3d(0, ${(1 - mIn) * 34 - exit * 20}px, 0)`;
          meta.style.pointerEvents = mIn > 0.6 && exit < 0.4 ? "auto" : "none";
        } else if (k === next && t > 0.86) {
          const e = seg(t, 0.86, 1);
          imgsEl[k].style.filter = `blur(${(14 - e*7).toFixed(2)}px)`;
          card.style.opacity = `${clamp(e*2.2)}`;
          card.style.transform = `translate3d(-50%, calc(-50% + ${(1 - e) * 58}vh), 0) scale(0.9) rotate(${k % 2 === 0 ? -2.4 : 2.4}deg)`;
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
    const loop = () => { update(); raf = requestAnimationFrame(loop); };
    const onScroll = () => { if (!running) { running = true; loop(); } };
    update(); onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); running = false; };
  }, [places]);

  return (
    <div ref={wrapRef} className="places-locked" id="campus">
      <section data-stage className="places-stage" aria-label="Places that teach">
        <p data-counter className="places-counter">Places that teach · 1 / {places.length}</p>
        {places.map((p) => (
          <div key={p.title} data-word className="places-word" aria-hidden="true">{p.title}</div>
        ))}
        {places.map((p) => (
          <Link key={p.title} data-card href={p.href} className="places-card" aria-label={p.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-img src={p.image} alt={p.alt} draggable={false} />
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
