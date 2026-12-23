"use client";
import { motion, useReducedMotion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease }}>
      {children}
    </motion.div>
  );
}

export function HeroTitle() {
  const reduce = useReducedMotion();
  const lines = ["M.S.D.", "Public School"];
  return (
    <h1 aria-label="M.S.D. Public School">
      {lines.map((line, i) => (
        <span className="line" key={line} aria-hidden="true">
          <motion.span
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 + i * 0.12, ease }}>
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function GoldThread() {
  const reduce = useReducedMotion();
  return (
    <motion.div className="gold-thread" aria-hidden="true"
      initial={reduce ? false : { scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease }} />
  );
}

export type Chapter = { eyebrow: string; title: string; body: string };

export function StorySequence({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-42% 0px -42% 0px" }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="split" style={{ gridTemplateColumns: undefined }}>
      <div>
        <div className="story-stage" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div key={active} className="story-panel"
              initial={reduce ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.55, ease }}>
              <p className="eyebrow on-dark">{chapters[active].eyebrow}</p>
              <p className="big">{chapters[active].title}</p>
              <p>{chapters[active].body}</p>
              <div className="story-progress">
                {chapters.map((c, i) => (
                  <span key={c.title}><i style={{ transform: `scaleX(${i <= active ? 1 : 0})`, transition: "transform .5s" }} /></span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="chapter-list">
        {chapters.map((c, i) => (
          <article key={c.title} className="chapter" data-index={i}
            ref={(el) => { refs.current[i] = el; }}>
            <p className="eyebrow">{c.eyebrow}</p>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ParallaxCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);
  return (
    <div ref={ref}>
      <motion.div style={reduce ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}
