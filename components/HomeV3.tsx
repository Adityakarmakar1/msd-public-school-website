"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { school } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);
const ease = [0.22, 1, 0.36, 1] as const;

export function OpeningScene() {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [settled, setSettled] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (reduce || !root.current) { setSettled(true); setIntroDone(true); return; }
    const q = gsap.utils.selector(root);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const seq = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => { setSettled(true); setIntroDone(true); },
    });
    tl.current = seq;
    // Atmosphera-style: same title throughout, photo clip-unfurls behind it, colour flips
    seq.set(q("[data-intro-overlay]"), { opacity: 1, pointerEvents: "none", backgroundColor: "transparent" }, 0);
    [0,1,2].forEach((i)=>{ seq.fromTo(q(`[data-intro-photo="${i}"]`), {opacity:0, scale:.92, rotate:i%2?2:-2}, {opacity:1, scale:1, rotate:i%2?1.5:-1.5, duration:.4, ease:"back.out(1.6)"}, .25+i*.5); });
    seq.to(q("[data-intro-photo-wrap]"), {opacity:0, scale:.96, duration:.5}, 2.0);
    seq.set(q("[data-opening-frame]"), { backgroundColor: "rgba(0,0,0,0)" }, 0);
    seq.set(q(".opening-copy"), { backgroundColor: "rgba(8,27,42,0)", borderColor: "rgba(255,255,255,0)", backdropFilter: "blur(0px)", boxShadow: "none" }, 0);
    seq.fromTo(root.current, { backgroundColor: "#F6F1E5" }, { backgroundColor: "#081B2A", duration: 1.2, ease: "power2.inOut" }, 2.0);
    seq.fromTo(q("[data-hero-title]"), { color: "#102A42", opacity: 0 }, { opacity: 1, duration: .6 }, 0.1);
    seq.to(q("[data-hero-title]"), { color: "#FFFDF6", duration: 0.95, ease: "power2.inOut" }, 2.05);
    seq.fromTo(q(".opening-copy .eyebrow"), { color: "#8A5A00", opacity: 0 }, { opacity: 1, duration: .5 }, 0.35);
    seq.fromTo(q("[data-hero-aperture]"),
      { clipPath: mobile ? "inset(6% 28% 64% 4% round 20px)" : "inset(10% 6% 56% 62% round 20px)", opacity: 0 },
      { opacity: 1, duration: .5 }, 2.0);
    seq.fromTo(q("[data-hero-inner]"), { scale: 1.7, yPercent: -18 }, { scale: 1, yPercent: 0, duration: 1.25, ease: "power4.inOut" }, 2.0);
    seq.to(q("[data-hero-aperture]"), { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.25, ease: "power4.inOut" }, 2.0);
    seq.to(q(".opening-copy"), { backgroundColor: "rgba(10,32,52,.30)", borderColor: "rgba(255,255,255,.35)", backdropFilter: "blur(6px)", duration: .8 }, 3.35);
    const hdr = document.querySelector("header");
    if (hdr) seq.fromTo(hdr, { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: "power3.out", clearProps: "transform,opacity" }, 2.9);
    seq.from(q("[data-hero-fade]"), { y: 30, opacity: 0, scale: .96, duration: 0.6, stagger: 0.13, ease: "back.out(1.6)" }, 3.05);
    if (!mobile) {
      seq.from(q("[data-opening-still]"), {
        x: (i: number) => (i ? 45 : -40), y: 26, rotate: (i: number) => (i ? 3 : -3),
        opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(1.5)",
      }, 3.2);
    }
    seq.from(q(".hero-sticker"), { scale: 0, rotate: 14, opacity: 0, duration: .55, ease: "back.out(2)" }, 3.35);
    const interrupt = () => { seq.progress(1); };
    window.addEventListener("scroll", interrupt, { passive: true, once: true });
    // Hero-exit collage: frame shrinks, giant word revealed behind
    gsap.to(q("[data-opening-frame]"), {
      scale: 0.88, y: -10, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top+=200", scrub: 0.4 },
    });
    gsap.fromTo(q("[data-giant-word]"), { xPercent: -54 }, {
      xPercent: -46, ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.4 },
    });
    return () => { window.removeEventListener("scroll", interrupt); seq.kill(); };
  }, { scope: root, dependencies: [reduce] });

  return (
    <section ref={root} className="opening" aria-label="Welcome" data-testid="opening-scene" data-settled={settled}>
      <div className="giant-word" data-giant-word aria-hidden="true">Sidki</div>
      <div className="opening-frame" data-opening-frame>
        <div className="opening-media" data-hero-aperture>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-hero-inner data-testid="hero-poster" src="/media/msd/hero/hero-wide.webp"
            alt="Students assembled in the M.S.D. Public School courtyard with the school building behind them"
            fetchPriority="high" />
          <div className="opening-scrim" aria-hidden="true" />
        </div>
        <div className="gold-edge" data-gold-edge aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="opening-still" data-opening-still src="/media/msd/hero/still-a.webp" alt="" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="opening-still b" data-opening-still src="/media/msd/hero/still-b.webp" alt="" aria-hidden="true" />
        <span className="sticker hero-sticker">Registration opens in December</span>
        <div className="opening-copy">
          <p className="eyebrow on-dark">CBSE Affiliation No. {school.affiliationNo}</p>
          <h1 data-hero-title>M.S.D.<br />Public School</h1>
          <p className="opening-place" data-hero-fade>{school.place}</p>
          <p className="opening-motto" data-hero-fade>{school.motto}</p>
          <div className="hero-actions" data-hero-fade>
            <Link className="btn" href="/about-us/admission/" data-testid="hero-admission">Admission →</Link>
            <Link className="btn ghost" href="/about/">About the School</Link>
          </div>
        </div>
      </div>
      {!introDone && (
        <div className="intro-overlay" data-intro-overlay aria-hidden="true">
          <div className="intro-photo" data-intro-photo-wrap>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-intro-photo="0" src="/media/msd/hero/still-a.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-intro-photo="1" src="/media/msd/welcome-primary.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-intro-photo="2" src="/media/msd/hero/hero-wide.webp" alt="" />
          </div>
          <div className="intro-word" data-intro-word><span>Enter to Learn,</span><span>Depart to Serve</span></div>
          <button type="button" className="intro-skip" onClick={() => tl.current?.progress(1)}>
            Skip intro
          </button>
        </div>
      )}
      <div className="opening-foot" aria-hidden="true">
        <span>Explore ↓</span>
        <span>A school day, unfolding</span>
      </div>
    </section>
  );
}

export type Chapter = { id: string; title: string; body: string; href: string; image: string; alt: string };

export function StoryV3({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const layers = q("[data-scene]");
      const grid = q("[data-story-grid]")[0];
      if (layers.length !== chapters.length || !grid) return;
      gsap.set(layers, { opacity: 0, x: 16 });
      gsap.set(layers[0], { opacity: 1, x: 0 });
      const scene = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: grid, start: "top top+=108", end: "bottom bottom", scrub: 0.45, invalidateOnRefresh: true },
      });
      const clock = { p: 0 };
      scene.to(clock, { p: 1, duration: 1 }, 0);
      [0.18, 0.43, 0.68].forEach((at, i) => {
        scene.to(layers[i], { opacity: 0, x: -16, duration: 0.08 }, at);
        scene.fromTo(layers[i + 1], { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.08, immediateRender: false }, at);
      });
      scene.fromTo(q("[data-thread]"), { scaleY: 0.1 }, { scaleY: 1, duration: 0.94 }, 0);
      return () => scene.kill();
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [chapters.length] });

  useEffect(() => {
    const els = root.current?.querySelectorAll("[data-chapter]");
    if (!els) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
    }, { rootMargin: "-42% 0px -42% 0px" });
    els.forEach((el) => io.observe(el));
    const rows = document.querySelectorAll<HTMLElement>(".programme-row");
    const rio = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) e.target.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    }, { rootMargin: "-45% 0px -45% 0px" });
    rows.forEach((r) => rio.observe(r));
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const header = document.querySelector<HTMLElement>(".site-header");
      lastY = y;
      const bar = document.querySelector<HTMLElement>(".scroll-progress");
      if (bar) { const t = document.documentElement.scrollHeight - window.innerHeight; bar.style.transform = `scaleX(${t > 0 ? y / t : 0})`; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); rio.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div ref={root}>
      <nav className="story-nav" aria-label="Story chapters" style={{ marginBottom: 36 }}>
        {chapters.map((c, i) => (
          <a key={c.id} href={`#${c.id}`} className={i === active ? "active" : ""}
            aria-current={i === active ? "true" : undefined}>{c.title}</a>
        ))}
      </nav>
      <div className="story-grid" data-story-grid>
        <aside className="story-stage" aria-hidden="true">
          {chapters.map((c, i) => (
            <div key={c.id} className="story-layer" data-scene={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt="" loading={i ? "lazy" : "eager"} />
            </div>
          ))}
          <div className="story-thread" data-thread />
          <p className="story-caption">{chapters[active].title}</p>
        </aside>
        <div>
          {chapters.map((c, i) => (
            <article key={c.id} id={c.id} className="story-chapter" data-chapter data-index={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="chapter-inline-img" src={c.image} alt={c.alt} loading="lazy" />
              <p className="eyebrow on-dark">Chapter {["one", "two", "three", "four"][i]}</p>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <p><a href={c.href}>Explore {c.title} →</a></p>
            </article>
          ))}
        </div>
      </div>
      {reduce && <p className="sr-only">Reduced motion is on; chapters are shown statically.</p>}
    </div>
  );
}

export function ProgrammeIndex({ items }: { items: { title: string; image: string; alt: string }[] }) {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  return (
    <div className="programme-grid">
      <div className="programme-preview" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img key={selected} src={items[selected].image} alt=""
            initial={reduce ? false : { opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.32, delay: 0.05 } }}
            transition={{ duration: 0.32, ease }} />
        </AnimatePresence>
      </div>
      <div>
        {items.map((item, i) => (
          <button key={item.title} type="button"
            className={`programme-row${i === selected ? " active" : ""}`}
            aria-pressed={i === selected}
            onMouseEnter={() => setSelected(i)}
            onFocus={() => setSelected(i)}
            onClick={() => setSelected(i)}>
            <span className="t">{item.title}</span>
            <span className="arr" aria-hidden="true">→</span>
          </button>
        ))}
        <p style={{ color: "var(--muted)", marginTop: 20 }}>
          From the school’s learn-based programme, as published on the school website.
        </p>
      </div>
    </div>
  );
}

export function GalleryLightbox({ images }: { images: string[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + images.length) % images.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, images.length]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <button key={src} type="button" onClick={() => setOpen(i)}
            aria-label={`Open photograph ${i + 1} of ${images.length} from school life`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`M.S.D. Public School life photograph ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer"
          onClick={() => setOpen(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[open]} alt={`M.S.D. Public School life photograph ${open + 1}`}
            onClick={(e) => e.stopPropagation()} />
          <button ref={closeRef} type="button" className="lb-close" aria-label="Close"
            onClick={() => setOpen(null)}>✕</button>
          <button type="button" className="lb-prev" aria-label="Previous photograph"
            onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}>←</button>
          <button type="button" className="lb-next" aria-label="Next photograph"
            onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}>→</button>
          <span className="lb-count">{open + 1} / {images.length}</span>
        </div>
      )}
    </>
  );
}

export function HelixCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let progress = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);
    const trigger = ScrollTrigger.create({
      trigger: canvas.parentElement,
      start: "top bottom", end: "bottom top",
      onUpdate: (self) => { progress = self.progress; },
    });
    const bokeh = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 37.7) % 100) / 100, y: ((i * 53.3) % 100) / 100,
      r: 14 + ((i * 29) % 46), a: 0.03 + ((i * 13) % 10) / 220,
    }));
    const draw = (time: number) => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      for (const b of bokeh) {
        const g = ctx.createRadialGradient(b.x * W, b.y * H, 0, b.x * W, b.y * H, b.r * dpr);
        g.addColorStop(0, `rgba(243,196,92,${b.a})`);
        g.addColorStop(1, "rgba(243,196,92,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(b.x * W, b.y * H, b.r * dpr, 0, Math.PI * 2); ctx.fill();
      }
      const angle = progress * Math.PI * 4 + (reduce ? 0 : time * 0.00006);
      const cx = W * 0.78, amp = Math.min(W * 0.13, 190 * dpr);
      const turns = 3.2, N = 150;
      const pts: { x: number; y: number; z: number; s: number }[] = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const y = H * 0.04 + t * H * 0.92;
        const ph = t * turns * Math.PI * 2 + angle;
        for (const off of [0, Math.PI]) {
          const x = cx + Math.sin(ph + off) * amp;
          const z = Math.cos(ph + off);
          pts.push({ x, y, z, s: 1 });
        }
        if (i % 5 === 0) {
          for (let k = 1; k < 7; k++) {
            const f = k / 7;
            const x = cx + Math.sin(ph) * amp * (1 - f) + Math.sin(ph + Math.PI) * amp * f;
            const z = Math.cos(ph) * (1 - f) + Math.cos(ph + Math.PI) * f;
            pts.push({ x, y, z, s: 0.55 });
          }
        }
      }
      pts.sort((a, b) => a.z - b.z);
      for (const p of pts) {
        const depth = (p.z + 1) / 2;
        const r = (0.9 + depth * 2.1) * p.s * dpr;
        ctx.fillStyle = `rgba(243,196,92,${0.14 + depth * 0.72})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); trigger.kill(); window.removeEventListener("resize", resize); };
  }, [reduce]);
  return (
    <div className="helix-wrap" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}

export function WordScrub({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  useGSAP(() => {
    if (reduce || !ref.current) return;
    gsap.to(ref.current.querySelectorAll(".w"), {
      opacity: 1, stagger: 0.06, ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 45%", scrub: 0.4 },
    });
  }, { scope: ref, dependencies: [reduce] });
  return (
    <p ref={ref} className={`word-scrub ${className || ""}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w" style={reduce ? { opacity: 1 } : undefined}>{w} </span>
      ))}
    </p>
  );
}

export function DotRail({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-40% 0px -50% 0px" });
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="dot-rail" aria-label="Page sections">
      {items.map(({ id, label }) => (
        <a key={id} href={`#${id}`} className={active === id ? "active" : ""}
          aria-label={label} aria-current={active === id ? "true" : undefined}>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

export function Companion() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <a className="companion" href="/about-us/admission/" aria-label="Admission information">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/msd/emblem.webp" alt="" aria-hidden="true" />
      Admission →
    </a>
  );
}

export function GlassFX() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".explore-card,.btn,.tilt-chip,.campus-tile,.mm-item");
    const cleanups: (() => void)[] = [];
    els.forEach((el) => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      };
      el.addEventListener("pointermove", move);
      cleanups.push(() => el.removeEventListener("pointermove", move));
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
  return null;
}

export function ScrollThread() {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const path = svg.querySelector<SVGPathElement>("[data-thread-path]");
    const glow = svg.querySelector<SVGPathElement>("[data-thread-glow]");
    const dot = svg.querySelector<SVGCircleElement>("[data-thread-dot]");
    const halo = svg.querySelector<SVGCircleElement>("[data-thread-halo]");
    if (!path || !dot || !halo) return;
    const main = svg.parentElement;
    if (!main) return;
    let len = 0;
    const layout = () => {
      const h = main.scrollHeight;
      const w = main.clientWidth;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.style.height = `${h}px`;
      const mobile = w < 768;
      const fracs = [0.93, 0.07, 0.93, 0.07, 0.93, 0.07, 0.93, 0.07];
      const step = 1150;
      const marquee = main.querySelector<HTMLElement>(".marquee");
      const startY = marquee ? marquee.offsetTop + marquee.offsetHeight + 30 : 900;
      const pts: [number, number][] = [];
      for (let i = 0, y = startY; y < h + step; i++, y += step) {
        pts.push([mobile ? 20 : Math.max(40, Math.min(w - 40, w * fracs[i % fracs.length])), Math.min(y, h)]);
      }
      let d = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1]; const [x1, y1] = pts[i];
        const my = (y0 + y1) / 2;
        d += ` C ${x0} ${my}, ${x1} ${my}, ${x1} ${y1}`;
      }
      path.setAttribute("d", d);
      svg.querySelector("[data-thread-track]")?.setAttribute("d", d);
      glow?.setAttribute("d", d);
      len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      if (glow) glow.style.strokeDasharray = `${len}`;
      update();
    };
    const update = () => {
      if (!len) return;
      const rect = main.getBoundingClientRect();
      const targetY = Math.min(main.scrollHeight, Math.max(0, -rect.top + window.innerHeight * 0.6));
      let lo = 0, hi = len;
      for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; (path.getPointAtLength(mid).y < targetY) ? lo = mid : hi = mid; }
      const drawn = reduce ? len : lo;
      path.style.strokeDashoffset = `${len - drawn}`;
      if (glow) glow.style.strokeDashoffset = `${len - drawn}`;
      const pt = path.getPointAtLength(Math.max(0, drawn - 2));
      dot.setAttribute("cx", `${pt.x}`); dot.setAttribute("cy", `${pt.y}`);
      halo.setAttribute("cx", `${pt.x}`); halo.setAttribute("cy", `${pt.y}`);
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(main);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", layout);
    return () => { ro.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("resize", layout); };
  }, [reduce]);
  return (
    <svg ref={ref} className="scroll-thread" aria-hidden="true" preserveAspectRatio="none">
      <path data-thread-track fill="none" stroke="rgba(216,154,21,.18)" strokeWidth="1.5" strokeLinecap="round" />
      <path data-thread-glow fill="none" stroke="rgba(216,154,21,.35)" strokeWidth="7" strokeLinecap="round" />
      <path data-thread-path fill="none" stroke="#D89A15" strokeWidth="2.5" strokeLinecap="round" />
      <circle data-thread-halo r="13" fill="rgba(216,154,21,.28)" />
      <circle data-thread-dot r="5.5" fill="#D89A15" stroke="#FFFDF6" strokeWidth="2" />
    </svg>
  );
}

export function PopReveals() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const els = document.querySelectorAll<HTMLElement>(
      "main h2, main .explore-card, main .campus-tile, main .news-row, main .programme-row, main .gallery-ribbon a, main .tilt-chip, main .aims-media, main .leadership img, main blockquote"
    );
    els.forEach((el, i) => {
      el.classList.add("pop-init");
      el.style.setProperty("--pop-delay", `${(i % 4) * 70}ms`);
    });
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add("pop-in"); io.unobserve(e.target); }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
    const rows = document.querySelectorAll<HTMLElement>(".programme-row");
    const rio = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) e.target.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    }, { rootMargin: "-45% 0px -45% 0px" });
    rows.forEach((r) => rio.observe(r));
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const header = document.querySelector<HTMLElement>(".site-header");
      lastY = y;
      const bar = document.querySelector<HTMLElement>(".scroll-progress");
      if (bar) { const t = document.documentElement.scrollHeight - window.innerHeight; bar.style.transform = `scaleX(${t > 0 ? y / t : 0})`; }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); rio.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [reduce]);
  return null;
}
