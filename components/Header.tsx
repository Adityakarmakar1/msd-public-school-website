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
      <header className={`site-header${scrolled ? " scrolled" : ""}${solid ? " solid" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label="M.S.D. Public School — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={52} height={46} />
            <span>
              <span className="brand-name">{school.name}</span><br />
              <span className="brand-sub">{school.place}</span>
            </span>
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
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu-head">
            <span className="serif" style={{ fontSize: 22 }}>{school.name}</span>
            <button type="button" className="menu-button" style={{ color: "#fff" }}
              aria-label="Close menu" onClick={() => setMobile(false)}>✕</button>
          </div>
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="mobile-group">
                <button type="button" aria-expanded={mobileGroup === item.label}
                  onClick={() => setMobileGroup(mobileGroup === item.label ? null : item.label)}>
                  {item.label} <span aria-hidden="true">{mobileGroup === item.label ? "−" : "+"}</span>
                </button>
                {mobileGroup === item.label && (
                  <div className="sub">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setMobile(false)}>{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.label} className="mobile-single" href={item.href!}
                onClick={() => setMobile(false)}>{item.label}</Link>
            )
          )}
          <p style={{ marginTop: 32 }}>
            <Link href="/about-us/admission/" className="btn" onClick={() => setMobile(false)}>Admission</Link>
          </p>
          <p style={{ color: "#cfd8e4" }}>
            <a href={school.phoneHref}>{school.phoneDisplay}</a><br />
            <a href={`mailto:${school.email}`}>{school.email}</a>
          </p>
        </div>
      )}
    </>
  );
}
