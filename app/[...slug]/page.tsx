import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Disclosure from "@/components/Disclosure";
import ContactForm from "@/components/ContactForm";
import { Reveal } from "@/components/Motion";
import { newsPosts, pages, school } from "@/lib/content";
import { GalleryLightbox } from "@/components/HomeV3";
import { galleryImages } from "@/lib/media";

const heroImages: Record<string, string> = {
  about: "/media/msd/story/vision.webp", principal: "/media/msd/leadership/desk.webp",
  manager: "/media/msd/leadership/desk.webp", "about-us/admission": "/media/msd/welcome-primary.webp",
  "school-rules": "/media/msd/story/advantage.webp", infrastructure: "/media/msd/facilities/infrastructure.webp",
  "science-labs": "/media/msd/facilities/science.webp", "computer-lab": "/media/msd/facilities/computer.webp",
  library: "/media/msd/facilities/library.webp", "school-life/transport": "/media/msd/facilities/transport.webp",
  news: "/media/msd/closing/campus.webp", gallery: "/media/msd/story/advantage.webp",
  "mandatory-public-disclosure": "/media/msd/facilities/infrastructure.webp",
  "contact-us": "/media/msd/hero/hero-wide.webp",
};

export function generateStaticParams() {
  return [
    ...pages.map((p) => ({ slug: p.path.split("/") })),
    { slug: ["mandatory-public-disclosure"] },
    { slug: ["contact-us"] },
  ];
}

async function resolve(params: Promise<{ slug: string[] }>) {
  const { slug } = await params;
  return slug.join("/");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const path = await resolve(params);
  if (path === "mandatory-public-disclosure")
    return { title: "Mandatory Public Disclosure", description: "CBSE mandatory public disclosure for M.S.D. Public School, Sidki — affiliation 2134233." };
  if (path === "contact-us")
    return { title: "Contact Us", description: `Contact M.S.D. Public School, Sidki, Saharanpur — ${school.phoneDisplay}.` };
  const page = pages.find((p) => p.path === path);
  if (!page) return {};
  return { title: page.title, description: page.intro || `${page.title} — M.S.D. Public School, Sidki, Saharanpur.` };
}

function NewsCards({ filter }: { filter?: string }) {
  const posts = filter ? newsPosts.filter((n) => n.category === filter) : newsPosts;
  return (
    <div className="news-list">
      {posts.map((n) => (
        <Link key={n.href} className="news-card" href={n.href}>
          <span>
            <span className="news-date">{n.date} · {n.category} · Archive</span>
            <h3>{n.title}</h3>
          </span>
          <span aria-hidden="true" style={{ fontSize: 26, color: "var(--gold-dark)" }}>→</span>
        </Link>
      ))}
    </div>
  );
}

export default async function InteriorPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const path = await resolve(params);
  const isDisclosure = path === "mandatory-public-disclosure";
  const isContact = path === "contact-us";
  const page = pages.find((p) => p.path === path);
  if (!page && !isDisclosure && !isContact) notFound();

  const title = isDisclosure ? "Mandatory Public Disclosure" : isContact ? "Contact Us" : page!.title;
  const eyebrow = isDisclosure ? "CBSE documents" : isContact ? "Get in touch" : page!.eyebrow;
  const intro = isDisclosure
    ? "Appendix-IX mandatory public disclosure for M.S.D. Public School — general information, documents, staff, infrastructure and teacher details."
    : isContact
      ? "Visit, call or write to the school office."
      : page!.intro;

  return (
    <>
      <Header />
      <main id="main">
        <section className="page-hero">
          <div className="page-hero-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroImages[path] || "/media/msd/hero/hero-wide.webp"} alt="" aria-hidden="true" />
            <div className="shade" aria-hidden="true" />
            <div className="page-hero-copy">
              <p className="eyebrow on-dark">{eyebrow}</p>
              <h1>{title}</h1>
              {intro && <p className="intro">{intro}</p>}
            </div>
          </div>
        </section>

        <section className="section paper">
          <div className="wrap">
            {isDisclosure && <Disclosure />}

            {isContact && (
              <div className="split">
                <div className="prose">
                  <h2>School office</h2>
                  <p><strong>Name of Institution</strong> — M.S.D. Public School</p>
                  <p><strong>Postal Address</strong> — {school.address}</p>
                  <p><strong>Phone</strong> — <a href={school.phoneHref}>{school.phoneDisplay}</a></p>
                  <p><strong>Email</strong> — <a href={`mailto:${school.email}`}>{school.email}</a></p>
                  <p><strong>Website</strong> — www.msdpublicschoolsidki.in</p>
                  <h2>Working hours</h2>
                  <ul>
                    <li>Monday–Friday: 9:00 a.m. – 3:00 p.m.</li>
                    <li>Saturday: 9:00 a.m. – 12:00 noon</li>
                    <li>Office and school remain closed on gazetted holidays.</li>
                  </ul>
                  <p>
                    Class timings and visiting hours are listed on the{" "}
                    <Link href="/about-us/admission/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Admission page</Link>.
                  </p>
                </div>
                <div>
                  <h2 className="serif" style={{ fontSize: 34, marginTop: 0 }}>Write to us</h2>
                  <ContactForm />
                </div>
              </div>
            )}

            {page && page.path === "gallery" && <GalleryLightbox images={galleryImages} />}

            {page && page.status === "empty" && page.path !== "gallery" && (
              <div className="empty-state">
                <p className="eyebrow">Being prepared</p>
                <p style={{ fontSize: 19 }}>{page.intro}</p>
                <p>
                  <a className="btn ghost-dark" href={school.phoneHref}>Call {school.phoneDisplay}</a>{" "}
                  <Link className="btn" href="/contact-us/">Contact the school</Link>
                </p>
              </div>
            )}

            {page && page.path === "news" && <NewsCards />}
            {page && page.path === "category/admission" && <NewsCards filter="Admission" />}
            {page && page.path === "category/uncategorized" && <NewsCards filter="Uncategorized" />}

            {page && page.status !== "empty" && page.sections.length > 0 && (
              <div className="prose">
                {page.sections.map((s, i) => (
                  <div key={i}>
                    {s.heading && <h2>{s.heading}</h2>}
                    {s.paragraphs?.map((p, j) => <p key={j}>{p}</p>)}
                    {s.bullets && (
                      <ul>{s.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
                    )}
                  </div>
                ))}
              </div>
            )}

            {page && (page.path === "principal" || page.path === "manager") && (
              <div className="prose" style={{ marginTop: 40 }}>
                <p>
                  {page.path === "principal"
                    ? <>Principal: <strong>{school.principal}</strong>, {school.principalQualification} (as recorded in the school’s Mandatory Public Disclosure).</>
                    : <>Read also the <Link href="/principal/" style={{ fontWeight: 800, color: "var(--gold-dark)" }}>Principal’s message</Link>.</>}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
