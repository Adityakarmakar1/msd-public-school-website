"use client";
import { useEffect, useRef } from "react";

export type SlabItem = { title: string; image: string; alt: string };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function GlassSlab({ items }: { items: SlabItem[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const slab = wrap.querySelector<HTMLElement>("[data-slab]")!;
    const faces = [...wrap.querySelectorAll<HTMLElement>("[data-face]")];
    const texts = [...wrap.querySelectorAll<HTMLElement>("[data-slab-text]")];
    let raf = 0, smooth = -1, running = false;
    const update = () => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const target = clamp(-rect.top / Math.max(1, total));
      if (smooth < 0) smooth = target;
      smooth += (target - smooth) * 0.12;
      if (Math.abs(target - smooth) < 0.0004) smooth = target;
      const f = smooth * (items.length - 1);
      slab.style.transform = `rotateX(-6deg) rotateY(${-f * 60}deg)`;
      const active = Math.round(f);
      faces.forEach((face, i) => {
        const d = Math.abs(f - i);
        face.style.opacity = `${clamp(1.15 - d * 0.55)}`;
      });
      texts.forEach((el, i) => {
        const d = f - i;
        el.style.opacity = `${clamp(1 - Math.abs(d) * 1.9)}`;
        el.style.transform = `translate3d(0, ${d * -22}px, 0)`;
      });
      wrap.dataset.active = String(active);
    };
    const loop = () => { update(); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running) { running = true; loop(); } };
    update(); start();
    window.addEventListener("scroll", start, { passive: true });
    return () => { window.removeEventListener("scroll", start); cancelAnimationFrame(raf); running = false; };
  }, [items]);

  return (
    <div ref={wrapRef} className="slab-wrap">
      <div className="slab-stage">
        <div className="slab-scene">
          <div data-slab className="slab">
            {items.map((it, i) => (
              <figure key={it.title} data-face className="slab-face" style={{ transform: `rotateY(${i * 60}deg) translateZ(var(--slab-z))` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.image} alt={it.alt} loading="lazy" draggable={false} />
                <span className="slab-shine" aria-hidden="true" />
              </figure>
            ))}
          </div>
          <div className="slab-shadow" aria-hidden="true" />
        </div>
        <div className="slab-texts">
          {items.map((it, i) => (
            <div key={it.title} data-slab-text className="slab-text">
              <span>{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              <h3>{it.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
