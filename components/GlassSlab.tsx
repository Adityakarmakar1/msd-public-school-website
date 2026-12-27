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
    let raf = 0, smooth = -1;
    const loop = () => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const target = clamp(-rect.top / Math.max(1, total));
      if (smooth < 0) smooth = target;
      smooth += (target - smooth) * 0.1;
      if (Math.abs(target - smooth) < 0.0004) smooth = target;
      const f = smooth * (items.length - 1);
      const a = f * Math.PI;
      slab.style.setProperty('--shine', `${(Math.sin(a)*.5+.5)*100}%`);
      slab.style.transform = `translate3d(0, ${Math.sin(a) * -14}px, 0) rotateX(${-6 + Math.sin(a) * 9}deg) rotateY(${-f * 180}deg) rotateZ(${Math.sin(a) * 3.5}deg)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [items]);

  const face = (parity: number) => {
    const list = items.filter((_, i) => i % 2 === parity);
    return list;
  };
  // Front face shows even items, back face odd items; content swaps at edge-on via CSS stacked layers toggled by scroll in JS below.
  return (
    <div ref={wrapRef} className="slab-wrap">
      <div className="slab-stage">
        <div className="slab-scene">
          <div data-slab className="slab">
            {[0, 1].map((parity) => (
              <div key={parity} className={`slab-side ${parity ? "slab-back" : "slab-front"}`} data-parity={parity}>
                {items.map((it, i) => i % 2 === parity && (
                  <figure key={it.title} className="slab-content" data-slab-item={i} style={{ opacity: i < 2 ? 1 : 0 }}>
                    <span className="slab-photo">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={it.image} alt={it.alt} loading="lazy" draggable={false} /></span>
                    <figcaption>
                      <span className="slab-count">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                      <h3>{it.title}</h3>
                    </figcaption>
                  </figure>
                ))}
                <span className="slab-shine" aria-hidden="true" />
              </div>
            ))}
            <span className="slab-edge slab-edge-r" aria-hidden="true" />
            <span className="slab-edge slab-edge-l" aria-hidden="true" />
          </div>
          <div className="slab-shadow" aria-hidden="true" />
        </div>
      </div>
      <SlabSwap wrapRef={wrapRef} count={items.length} />
    </div>
  );
}

function SlabSwap({ wrapRef, count }: { wrapRef: React.RefObject<HTMLDivElement | null>; count: number }) {
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const wrap = wrapRef.current;
      if (wrap) {
        const rect = wrap.getBoundingClientRect();
        const total = wrap.offsetHeight - window.innerHeight;
        const f = clamp(-rect.top / Math.max(1, total)) * (count - 1);
        wrap.querySelectorAll<HTMLElement>("[data-slab-item]").forEach((el) => {
          const i = Number(el.dataset.slabItem);
          // each side shows the item of its parity nearest the current flip position
          const nearest = [i - 2, i, i + 2].every((j) => j < 0 || j >= count || Math.abs(f - i) <= Math.abs(f - j));
          el.style.opacity = nearest ? "1" : "0";
        });
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, [wrapRef, count]);
  return null;
}
