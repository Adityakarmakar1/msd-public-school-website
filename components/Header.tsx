"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, school } from "@/lib/content";

export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [idle, setIdle] = useState(false);

  // Fade the navbar out after 1s without movement; any movement brings it back.
  useEffect(() => {
    let timer: number | undefined;
    const hide = () => {
      const el = headerRef.current;
      if (!el || window.scrollY <= 24) return; // always visible at the top
      // Stay while the user is using it.
      if (el.matches(":hover") || el.querySelector(":focus-visible, .nav-item.open")) {
        timer = window.setTimeout(hide, 1000);
        return;
      }
      setIdle(true);
    };
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(hide, 1000);
    };
    const events = ["scroll", "mousemove", "wheel", "touchstart", "touchmove", "pointerdown", "keydown"];
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    wake();
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, wake));
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(null); setMobile(false); }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="liquid-glass" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="1.2" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="38" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="liquid-glass-strong" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.01" numOctaves="2" seed="11" result="noise" />
            <feGaussianBlur in="noise" stdDeviation="1" result="soft" />
            <feDisplacementMap in="SourceGraphic" in2="soft" scale="52" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <header ref={headerRef} className={`site-header${scrolled ? " scrolled" : ""}${solid ? " solid" : ""}${idle ? " header-idle" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label="M.S.D. Public School — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-banner" src={scrolled || solid ? "/media/msd/logo-banner.webp" : "/media/msd/logo-banner-light.webp"} alt="" width={900} height={279} />
          </Link>
          <nav className="main-nav" aria-label="Main navigation" ref={navRef}>
            {nav.map((item) =>
              item.children ? (
                <div key={item.label} className={`nav-item${open === item.label ? " open" : ""}`}
                  onMouseEnter={() => setOpen(item.label)} onMouseLeave={() => setOpen(null)}>
                  <button type="button" className="nav-link" aria-expanded={open === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpen(open === item.label ? null : item.label)}>
                    {item.label} <span className="nav-caret" aria-hidden="true">▾</span>
                  </button>
                  <div className="dropdown">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setOpen(null)}>{c.label}</Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div key={item.label} className="nav-item">
                  <Link className="nav-link" href={item.href!}>{item.label}</Link>
                </div>
              )
            )}
          </nav>
          <Link href="/about-us/admission/" className="btn header-cta">Admission</Link>
          <button type="button" className="menu-button" aria-label="Open menu" aria-expanded={mobile}
            onClick={() => setMobile(true)}>☰</button>
        </div>
      </header>

      {mobile && (
        <div className="mobile-menu v2" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mm-head">
            <span className="mm-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="brand-banner" src="/media/msd/logo-banner.webp" alt="M.S.D. Public School, Sidki, Saharanpur" width={900} height={279} />
            </span>
            <button type="button" className="mm-close" aria-label="Close menu"
              onClick={() => setMobile(false)}>✕</button>
          </div>

          <div className="mm-photos" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/msd/hero/still-a.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/msd/welcome-primary.webp" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/msd/story/advantage.webp" alt="" />
          </div>
          <p className="mm-motto">{school.motto}</p>

          <nav className="mm-nav" aria-label="Mobile navigation">
            {nav.map((item, i) =>
              item.children ? (
                <div key={item.label} className={`mm-item tone-${i % 4}`} style={{ animationDelay: `${i * 55}ms` }}>
                  <button type="button" aria-expanded={mobileGroup === item.label}
                    onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)}>
                    <span className="mm-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mm-label">{item.label}</span>
                    <span className="mm-arrow" aria-hidden="true">{mobileGroup === item.label ? "−" : "+"}</span>
                  </button>
                  {mobileGroup === item.label && (
                    <div className="mm-sub">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} onClick={() => setMobile(false)}>{c.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div key={item.label} className={`mm-item tone-${i % 4}`} style={{ animationDelay: `${i * 55}ms` }}>
                  <Link href={item.href!} onClick={() => setMobile(false)}>
                    <span className="mm-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mm-label">{item.label}</span>
                    <span className="mm-arrow" aria-hidden="true">→</span>
                  </Link>
                </div>
              )
            )}
          </nav>

          <div className="mm-foot">
            <Link href="/about-us/admission/" className="mm-cta" onClick={() => setMobile(false)}>
              Admission →
            </Link>
            <a href={school.phoneHref} className="mm-call">Call {school.phoneDisplay}</a>
          </div>
        </div>
      )}
    </>
  );
}
