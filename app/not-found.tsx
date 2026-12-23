import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header solid />
      <main id="main">
        <section className="page-hero">
          <div className="wrap">
            <p className="eyebrow on-dark">Page not found</p>
            <h1>This page isn’t here</h1>
            <p className="intro">
              The page you are looking for may have moved during the website renewal.
              Try one of these instead.
            </p>
            <div className="hero-actions" style={{ marginTop: 30 }}>
              <Link className="btn" href="/">Home</Link>
              <Link className="btn ghost" href="/about-us/admission/">Admission</Link>
              <Link className="btn ghost" href="/contact-us/">Contact Us</Link>
              <Link className="btn ghost" href="/mandatory-public-disclosure/">Disclosure</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
