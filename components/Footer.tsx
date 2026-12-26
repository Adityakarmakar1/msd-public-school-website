"use client";
import Link from "next/link";
import { school } from "@/lib/content";
import { useEffect, useRef } from "react";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  // Hide the floating buttons while the footer is on screen so they don't cover it.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => document.body.classList.toggle("footer-visible", e.isIntersecting),
      { rootMargin: "0px 0px -120px 0px" },
    );
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); document.body.classList.remove("footer-visible"); };
  }, []);

  return (
    <footer className="site-footer" ref={ref}>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/msd/logo-banner-light.webp" alt="M.S.D. Public School, Sidki, Saharanpur" width={900} height={279} style={{ height: "auto" }} />
            <p style={{ maxWidth: "38ch" }}>
              The school aims to instill strong ethics and moral values, and to develop a
              technology-savvy personality in every student.
            </p>
            <p className="eyebrow on-dark">{school.motto}</p>
          </div>
          <nav aria-label="School">
            <h3>School</h3>
            <Link href="/about/">About the School</Link>
            <Link href="/principal/">Principal’s Message</Link>
            <Link href="/manager/">Manager’s Message</Link>
            <Link href="/infrastructure/">Infrastructure</Link>
            <Link href="/gallery/">Gallery</Link>
            <Link href="/news/">News</Link>
            <Link href="/events/">Calendar</Link>
          </nav>
          <nav aria-label="Information and documents">
            <h3>Information</h3>
            <Link href="/about-us/admission/">Admission</Link>
            <Link href="/school-rules/">School Rules</Link>
            <Link href="/exam-schedule/">Exam Schedule</Link>
            <Link href="/staff/">Staff</Link>
            <Link href="/tc/">Transfer Certificate</Link>
            <Link href="/mandatory-public-disclosure/">Mandatory Public Disclosure</Link>
          </nav>
          <div className="footer-contact">
            <h3>Get in Touch</h3>
            <p style={{ marginTop: 0 }}>{school.address}</p>
            <a href={school.phoneHref}>{school.phoneDisplay}</a>
            <a href={`mailto:${school.email}`}>{school.email.split("@")[0]}@<wbr />{school.email.split("@")[1]}</a>
            <Link href="/contact-us/">Contact Us</Link>
            <p style={{ color: "#9fb0c4", fontSize: 14.5 }}>
              CBSE Affiliation No. {school.affiliationNo} · School Code {school.schoolCode}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {school.name}, {school.place}. All rights reserved.</span>
          <button type="button" className="back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
