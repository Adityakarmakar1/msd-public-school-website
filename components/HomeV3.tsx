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
  const reduce = useReducedMotion();

  useGSAP(() => {
    if (reduce || !root.current) { setSettled(true); return; }
    let seen = false;
    try {
      seen = sessionStorage.getItem("msd-opening-seen") === "1";
      sessionStorage.setItem("msd-opening-seen", "1");
    } catch { /* storage unavailable */ }
    if (seen) { setSettled(true); return; }
    const q = gsap.utils.selector(root);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const seq = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => setSettled(true),
    });
    tl.current = seq;
    seq.from(q("[data-gold-edge]"), { scaleY: 0.05, duration: mobile ? 0.25 : 0.42, transformOrigin: "bottom" }, 0.06);
    if (!mobile) {
      seq.from(q("[data-opening-still]"), {
        x: (i: number) => (i ? 45 : -40), y: 26, rotate: (i: number) => (i ? 3 : -3),
        opacity: 0, duration: 0.55, stagger: 0.08,
      }, 0.1);
    }
    seq.from(q("[data-hero-aperture]"), {
      clipPath: mobile ? "inset(4% 16% 4% 10%)" : "inset(9% 36% 11% 18%)",
      duration: mobile ? 0.55 : 0.83, ease: "power3.inOut",
    }, mobile ? 0.12 : 0.22);
    seq.from(q("[data-hero-inner]"), { scale: 1.08, y: 8, duration: mobile ? 0.5 : 0.68 }, mobile ? 0.18 : 0.42);
    seq.from(q("[data-hero-title]"), { y: mobile ? 12 : 24, duration: mobile ? 0.35 : 0.57 }, mobile ? 0.35 : 0.83);
    const interrupt = () => { seq.progress(1); };
    window.addEventListener("scroll", interrupt, { passive: true, once: true });
    return () => { window.removeEventListener("scroll", interrupt); seq.kill(); };
  }, { scope: root, dependencies: [reduce] });

  return (
    <section ref={root} className="opening" aria-label="Welcome" data-testid="opening-scene" data-settled={settled}>
      <div className="opening-frame">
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
        <div className="opening-copy">
          <p className="eyebrow on-dark">CBSE Affiliation No. {school.affiliationNo}</p>
          <h1 data-hero-title>M.S.D.<br />Public School</h1>
          <p className="opening-place">{school.place}</p>
          <p className="opening-motto">{school.motto}</p>
          <div className="hero-actions">
            <Link className="btn" href="/about-us/admission/" data-testid="hero-admission">Admission →</Link>
            <Link className="btn ghost" href="/about/">About the School</Link>
          </div>
        </div>
        {!settled && (
          <button type="button" className="skip-intro" onClick={() => tl.current?.progress(1)}>
            Skip intro
          </button>
        )}
      </div>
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
    return () => io.disconnect();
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
