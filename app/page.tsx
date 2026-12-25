import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Motion";
import { OpeningScene, StoryV3, ProgrammeIndex, HelixCanvas, WordScrub, DotRail, Companion, GlassFX, ScrollThread, PopReveals } from "@/components/HomeV3";
import { newsPosts, school } from "@/lib/content";
import { galleryImages } from "@/lib/media";

const chapters = [
  { id: "vision-mission", title: "Vision & Mission", href: "/about/",
    image: "/media/msd/story/vision.webp",
    alt: "Students assembled in the school courtyard",
    body: "A realistic approach to life — responsibilities assumed, failures accepted — balanced between moral, spiritual and vocational instruction, in a conducive learning environment." },
  { id: "science-labs", title: "Science Labs", href: "/science-labs/",
    image: "/media/msd/story/science.webp",
    alt: "Students holding up their paintings and artwork",
    body: "Separate Physics, Chemistry and Biology labs, well equipped with the latest apparatus to facilitate the students." },
  { id: "library", title: "Library", href: "/library/",
    image: "/media/msd/story/library.webp",
    alt: "Young students reading and writing around a classroom table with their teacher",
    body: "A well-stocked library and reading room — classics, fiction, encyclopedia, thesaurus and reference material on all subjects, with magazines, journals and national dailies." },
  { id: "advantage", title: "The M.S.D.P.S. Advantage", href: "/about/",
    image: "/media/msd/story/advantage.webp",
    alt: "Students performing on the school stage during a celebration",
    body: "Accelerated Learning methodology, computer technology in every subject, talent incubation, educational outings, a strong value system and highly committed, well-qualified staff." },
];

const programme = [
  { title: "Curriculum & instruction", image: "/media/msd/programme/curriculum.webp", alt: "Students learning around a classroom table" },
  { title: "Student support services", image: "/media/msd/programme/support.webp", alt: "A teacher with two young students holding their artwork" },
  { title: "Human resources", image: "/media/msd/programme/people.webp", alt: "School staff and students together at a celebration" },
  { title: "Early childhood center", image: "/media/msd/programme/early.webp", alt: "Young children holding up their drawings in class" },
  { title: "Auditorium with stage", image: "/media/msd/programme/auditorium.webp", alt: "Students performing on the decorated school stage" },
  { title: "M.S.D. middle school", image: "/media/msd/programme/middle.webp", alt: "Middle-school students with their artwork and teacher" },
];

const campus = [
  { title: "Infrastructure", href: "/infrastructure/", cls: "tile-infra", image: "/media/msd/facilities/infrastructure.webp",
    alt: "The school building and courtyard during assembly",
    text: "Fine architecture over lush green fields; spacious, subject-oriented classrooms for 45 students." },
  { title: "Science Labs", href: "/science-labs/", cls: "tile-science", image: "/media/msd/facilities/science.webp",
    alt: "Senior students holding colourful handmade artwork",
    text: "Separate Physics, Chemistry and Biology labs with the latest apparatus." },
  { title: "Library", href: "/library/", cls: "tile-library", image: "/media/msd/facilities/library.webp",
    alt: "Children writing at a round classroom table",
    text: "Classics, fiction, reference material, magazines, journals and national dailies." },
  { title: "Computer Lab", href: "/computer-lab/", cls: "tile-computer", image: "/media/msd/facilities/computer.webp",
    alt: "Students celebrating with their artwork held high",
    text: "Computer literacy with a sophisticated Wi-Fi internet facility." },
  { title: "Transport", href: "/school-life/transport/", cls: "tile-transport", image: "/media/msd/facilities/transport.webp",
    alt: "Students seated in rows in the school courtyard",
    text: "The school’s own bus fleet from surrounding areas, with safety features and GPRS." },
  { title: "Gallery", href: "/gallery/", cls: "tile-gallery", image: "/media/msd/story/advantage.webp",
    alt: "Students performing on the school stage",
    text: "Celebrations, classrooms and assemblies — school life in frame." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" style={{ position: "relative" }}>
        <div className="scroll-progress" aria-hidden="true" />
        <ScrollThread />
        <nav className="side-dock" aria-label="Quick actions"><a href="tel:+918439359002" aria-label="Call the school">☎</a><a className="dock-gold" href="/admission/" aria-label="Admission">→</a><a href="/gallery/" aria-label="Gallery">▦</a></nav>
        <OpeningScene />

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <span key={dup}>
                Enter to Learn, Depart to Serve <i>✦</i> Care <i>✦</i> Compassion <i>✦</i>
                Commitment <i>✦</i> Discipline <i>✦</i> Creative Vision <i>✦</i>
              </span>
            ))}
          </div>
        </div>

        {/* Welcome / Aims */}
        <section className="section" id="welcome">
          <div className="wrap aims-grid">
            <div className="aims-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="main-img" src="/media/msd/welcome-primary.webp"
                alt="A teacher guiding young students at a classroom table" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="second-img" src="/media/msd/welcome-secondary.webp"
                alt="A colourful rangoli made by students" loading="lazy" />
            </div>
            <div className="aims-copy">
              <p className="eyebrow">Welcome</p>
              <h2>Aims</h2>
              <div className="thread-rule" aria-hidden="true" />
              <WordScrub className="lede" text="The school aims to instill in each student strong ethics and moral values, and to develop a technology-savvy personality that equips them with the best of what the world has to offer. We prepare the future in the way we live each day." />
              <p>
                <Link href="/about/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>
                  Vision, mission and the M.S.D.P.S. Advantage →
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="section story" id="school-journey">
          <HelixCanvas />
          <div className="wrap">
            <p className="eyebrow on-dark">The school journey</p>
            <h2>Vision, Mission &amp; Learning</h2>
            <StoryV3 chapters={chapters} />
          </div>
        </section>

        {/* Programme index */}
        <section className="section" id="programme">
          <div className="wrap">
            <p className="eyebrow">Our learn-based programme</p>
            <h2 style={{ fontSize: "clamp(40px,5.5vw,82px)", margin: "12px 0 40px" }}>Why choose us</h2>
            <ProgrammeIndex items={programme} />
          </div>
        </section>


        {/* Explore — tactile numbered cards */}
        <section className="section" id="explore" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="eyebrow">Start here</p>
            <h2 style={{ fontSize: "clamp(40px,5.5vw,82px)", margin: "12px 0 40px" }}>Explore the school</h2>
            <div className="explore-grid">
              {[
                { n: "01", t: "Admission", d: "Session April–March, registration from December, test and interview on merit.", href: "/about-us/admission/", c: "card-gold" },
                { n: "02", t: "About & Aims", d: "Vision, mission and the M.S.D.P.S. Advantage.", href: "/about/", c: "card-cream" },
                { n: "03", t: "Campus", d: "Classrooms, science and computer labs, library and transport.", href: "/infrastructure/", c: "card-sky" },
                { n: "04", t: "School Rules", d: "General rules and a request to parents.", href: "/school-rules/", c: "card-sage" },
                { n: "05", t: "Gallery", d: "Celebrations, classrooms and assemblies in frame.", href: "/gallery/", c: "card-blush" },
                { n: "06", t: "Disclosure", d: "Mandatory Public Disclosure, affiliation and documents.", href: "/mandatory-public-disclosure/", c: "card-navy" },
              ].map((c) => (
                <Link key={c.n} className={`explore-card ${c.c}`} href={c.href}>
                  <span className="num">{c.n}</span>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                  <span className="go" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Campus matrix */}
        <section className="section paper stack-panel" id="campus">
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 16 }}>
              <div>
                <p className="eyebrow">Campus</p>
                <h2 style={{ fontSize: "clamp(40px,5.5vw,82px)", margin: "12px 0 40px" }}>Places that teach</h2>
              </div>
              <Link href="/gallery/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Explore the gallery →</Link>
            </div>
            <div className="campus-matrix">
              {campus.map((c) => (
                <Link key={c.href} className={`campus-tile ${c.cls}`} href={c.href} aria-label={c.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.alt} loading="lazy" />
                  <span className="cap">
                    <h3>{c.title} <span className="arr" aria-hidden="true">→</span></h3>
                    <p>{c.text}</p>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="section">
          <div className="wrap leadership">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/msd/leadership/desk.webp"
              alt="School staff and students in celebration dress together" loading="lazy" />
            <div>
              <p className="eyebrow">From the desk</p>
              <blockquote>
                “Today’s children are the most precious resource for a better tomorrow.”
              </blockquote>
              <p className="lede">
                Care, Compassion, Commitment, Discipline and Creative Vision — the
                cornerstones of the institution, from the Manager’s message. And from the
                Principal’s desk: education with thinking BIG, where every small thought
                has weight of its own.
              </p>
              <p style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
                <Link href="/manager/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Manager’s message →</Link>
                <Link href="/principal/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Principal’s message →</Link>
              </p>
            </div>
          </div>
        </section>

        {/* Gallery preview */}
        <section className="section paper stack-panel" id="gallery">
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 16 }}>
              <div>
                <p className="eyebrow">Gallery</p>
                <h2 style={{ fontSize: "clamp(40px,5.5vw,82px)", margin: "12px 0 40px" }}>School life, in frame</h2>
              </div>
              <Link href="/gallery/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>All photographs →</Link>
            </div>
            <div className="gallery-ribbon">
              {[0, 11, 30, 43].map((i) => (
                <Link key={i} href="/gallery/" aria-label="Open the school gallery">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={galleryImages[i]} alt="M.S.D. Public School life photograph" loading="lazy" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* News ledger */}
        <section className="section" id="news">
          <div className="wrap">
            <p className="eyebrow">Keep updated</p>
            <h2 style={{ fontSize: "clamp(40px,5.5vw,82px)", margin: "12px 0 40px" }}>News &amp; events</h2>
            <div className="news-ledger">
              {newsPosts.map((n) => (
                <Link key={n.href} className="news-row" href={n.href}>
                  <span className="news-date">{n.date}<br />{n.category} · Archive</span>
                  <h3>{n.title}</h3>
                  <span aria-hidden="true" style={{ fontSize: 28, color: "var(--gold-dark)" }}>→</span>
                </Link>
              ))}
            </div>
            <p style={{ marginTop: 26, display: "flex", gap: 28 }}>
              <Link href="/news/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>All news →</Link>
              <Link href="/events/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Upcoming events →</Link>
            </p>
          </div>
        </section>

        {/* Admissions closing */}
        <svg className="arc-divider" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,70 C360,0 1080,0 1440,70 L1440,70 L0,70 Z" fill="#081B2A" />
        </svg>
        <section className="closing">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/msd/closing/campus.webp" alt="" aria-hidden="true" loading="lazy" />
          <div className="shade" aria-hidden="true" />
          <div className="wrap">
            <Reveal>
              <p className="eyebrow on-dark">Admissions</p>
              <h2>Begin at Sidki</h2>
              <p className="lede" style={{ maxWidth: "58ch" }}>
                The academic session runs from April to March and registration opens in
                December. Admission follows a written test and an interview of the child
                with parents, granted purely on merit — with no written test for Nursery.
              </p>
              <div className="hero-actions" style={{ marginTop: 30 }}>
                <Link className="btn" href="/about-us/admission/">Admission information</Link>
                <a className="btn ghost" href={school.phoneHref}>Call {school.phoneDisplay}</a>
              </div>
              <div className="chip-row">
                <Link className="tilt-chip chip-gold" href="/about-us/admission/">Admission</Link>
                <Link className="tilt-chip chip-cream" href="/gallery/">Gallery</Link>
                <Link className="tilt-chip chip-sky" href="/school-life/transport/">Transport</Link>
                <Link className="tilt-chip chip-sage" href="/contact-us/">Visit us</Link>
              </div>
              <div className="gold-underline" aria-hidden="true" />
              <div className="trust-strip">
                <span>CBSE Affiliation No. <strong>{school.affiliationNo}</strong></span>
                <span>School Code <strong>{school.schoolCode}</strong></span>
                <span>Principal <strong>{school.principal}, {school.principalQualification}</strong></span>
                <span><Link href="/mandatory-public-disclosure/" style={{ color: "var(--gold-light)", fontWeight: 800 }}>Mandatory Public Disclosure →</Link></span>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <DotRail items={[
        { id: "welcome", label: "Welcome" },
        { id: "school-journey", label: "Journey" },
        { id: "programme", label: "Programme" },
        { id: "explore", label: "Explore" },
        { id: "campus", label: "Campus" },
        { id: "gallery", label: "Gallery" },
        { id: "news", label: "News" },
      ]} />
      <Companion />
      <GlassFX />
      <PopReveals />
      <Footer />
    </>
  );
}
