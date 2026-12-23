import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Reveal, HeroTitle, GoldThread, StorySequence, ParallaxCard } from "@/components/Motion";
import { newsPosts, school } from "@/lib/content";

const chapters = [
  { eyebrow: "Chapter one", title: "Vision & Mission",
    body: "A realistic approach to life — responsibilities assumed, failures accepted — balanced between moral, spiritual and vocational instruction, in a conducive learning environment." },
  { eyebrow: "Chapter two", title: "Science Labs",
    body: "Separate Physics, Chemistry and Biology labs, well equipped with the latest apparatus to facilitate the students." },
  { eyebrow: "Chapter three", title: "Library",
    body: "A well-stocked library and reading room — classics, fiction, encyclopedia, thesaurus and reference material on all subjects, with magazines, journals and national dailies." },
  { eyebrow: "Chapter four", title: "The M.S.D.P.S. Advantage",
    body: "Accelerated Learning methodology, computer technology in every subject, talent incubation, educational outings, a strong value system and highly committed, well-qualified staff." },
];

const programme = [
  ["Curriculum & instruction", "The school’s learn-based programme begins with curriculum and instruction."],
  ["Student support services", "Support services that stand behind every learner."],
  ["Human resources", "People committed to the school’s cornerstones — care, compassion, commitment, discipline and creative vision."],
  ["Early childhood center", "A beginning shaped for the youngest learners."],
  ["Auditorium with stage", "A stage for performance, assembly and celebration."],
  ["M.S.D. middle school", "The middle years, building towards senior secondary study."],
];

const campus = [
  { title: "Science Labs", href: "/science-labs/", text: "Separate Physics, Chemistry and Biology labs with the latest apparatus." },
  { title: "Library", href: "/library/", text: "Classics, fiction, reference material, magazines, journals and national dailies." },
  { title: "Infrastructure", href: "/infrastructure/", text: "Fine architecture over lush green fields; spacious, subject-oriented classrooms for 45 students." },
  { title: "Computer Lab", href: "/computer-lab/", text: "Computer literacy with a sophisticated Wi-Fi internet facility for students." },
  { title: "Transport", href: "/school-life/transport/", text: "The school’s own bus fleet from surrounding areas, with safety features and GPRS." },
  { title: "Gallery", href: "/gallery/", text: "Photographs from school life, published with the school’s approved originals." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        {/* A. Opening page */}
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-grid">
              <div>
                <p className="eyebrow on-dark">CBSE Affiliation No. {school.affiliationNo}</p>
                <HeroTitle />
                <p className="hero-place">{school.place}</p>
                <p className="hero-motto">{school.motto}</p>
                <div className="hero-actions">
                  <Link className="btn" href="/about-us/admission/">Admission</Link>
                  <Link className="btn ghost" href="/about/">About the School</Link>
                </div>
                <GoldThread />
                <p className="scroll-cue">Scroll — a school day, unfolding</p>
              </div>
              <ParallaxCard>
                <div className="hero-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo.svg" alt="M.S.D. Public School crest" width={150} height={133} />
                  <p>
                    A CBSE-affiliated, English-medium, co-educational school on
                    Muzaffarnagar–Saharanpur Road, Sidki — strong ethics, moral values
                    and a technology-savvy personality for every student.
                  </p>
                </div>
              </ParallaxCard>
            </div>
          </div>
        </section>

        {/* B. Welcome / Aims */}
        <section className="section paper">
          <div className="wrap split">
            <Reveal>
              <p className="eyebrow">Welcome</p>
              <h2>Aims</h2>
              <div className="thread-rule" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lede">
                The school aims to instill in each student strong ethics and moral values,
                and to develop a technology-savvy personality that equips them with the best
                of what the world has to offer. We prepare the future in the way we live each day.
              </p>
              <p>
                <Link href="/about/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>
                  Vision, mission and the M.S.D.P.S. Advantage →
                </Link>
              </p>
            </Reveal>
          </div>
        </section>

        {/* C. School journey */}
        <section className="section">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">The school journey</p>
              <h2>Four chapters, one gold thread</h2>
            </Reveal>
            <StorySequence chapters={chapters} />
          </div>
        </section>

        {/* D. Why choose us */}
        <section className="section paper">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Our learn-based programme</p>
              <h2>Why choose us</h2>
            </Reveal>
            <div className="rows">
              {programme.map(([title, text], i) => (
                <Reveal key={title} delay={Math.min(i * 0.05, 0.2)}>
                  <div className="row-item">
                    <span className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* E. Campus */}
        <section className="section">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Campus</p>
              <h2>Places that teach</h2>
            </Reveal>
            <div className="tiles">
              {campus.map((c, i) => (
                <Reveal key={c.href} delay={Math.min(i * 0.05, 0.2)}>
                  <Link className="tile" href={c.href}>
                    <p className="eyebrow">Campus</p>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <span className="arrow">Visit →</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* F. Leadership */}
        <section className="section navy">
          <div className="wrap split">
            <Reveal>
              <p className="eyebrow on-dark">From the Manager’s desk</p>
              <h2>Care, Compassion, Commitment, Discipline and Creative Vision</h2>
              <p className="lede">
                “Today’s children are the most precious resource for a better tomorrow,
                hence it is of the utmost importance to nurture them by providing the
                best education possible.”
              </p>
              <p><Link href="/manager/" style={{ fontWeight: 800, color: "var(--gold)" }}>Read the Manager’s message →</Link></p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="eyebrow on-dark">From the Principal’s desk</p>
              <h2>Thinking BIG</h2>
              <p className="lede">
                Every small thought has weight of its own. Students are encouraged to think
                and rethink in depth, and to come out with unique ideas — with the confidence
                of “I can do it” and “we will do it”.
              </p>
              <p><Link href="/principal/" style={{ fontWeight: 800, color: "var(--gold)" }}>Read the Principal’s message →</Link></p>
            </Reveal>
          </div>
        </section>

        {/* H. News and events */}
        <section className="section paper">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">Keep updated</p>
              <h2>News &amp; events</h2>
            </Reveal>
            <div className="news-list">
              {newsPosts.map((n) => (
                <Reveal key={n.href}>
                  <Link className="news-card" href={n.href}>
                    <span>
                      <span className="news-date">{n.date} · {n.category} · Archive</span>
                      <h3>{n.title}</h3>
                    </span>
                    <span aria-hidden="true" style={{ fontSize: 26, color: "var(--gold-dark)" }}>→</span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p style={{ marginTop: 26 }}>
              <Link href="/news/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>All news →</Link>
              {"  ·  "}
              <Link href="/events/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Upcoming events →</Link>
            </p>
          </div>
        </section>

        {/* J. Admissions and trust */}
        <section className="section navy">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow on-dark">Admissions</p>
              <h2>Begin at Sidki</h2>
              <p className="lede">
                The academic session runs from April to March and registration opens in
                December. Admission follows a written test and an interview of the child
                with parents, granted purely on merit — with no written test for Nursery.
              </p>
              <div className="hero-actions" style={{ marginTop: 28 }}>
                <Link className="btn" href="/about-us/admission/">Admission information</Link>
                <a className="btn ghost" href={school.phoneHref}>Call {school.phoneDisplay}</a>
              </div>
              <div className="trust-strip">
                <span>CBSE Affiliation No. <strong>{school.affiliationNo}</strong></span>
                <span>School Code <strong>{school.schoolCode}</strong></span>
                <span>Principal <strong>{school.principal}, {school.principalQualification}</strong></span>
                <span><Link href="/mandatory-public-disclosure/" style={{ color: "var(--gold)", fontWeight: 800 }}>Mandatory Public Disclosure →</Link></span>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
