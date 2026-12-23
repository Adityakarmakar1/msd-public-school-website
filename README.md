# MSD Public School — Website Redevelopment

Cinematic public website for **M.S.D. Public School, Sidki, Saharanpur, U.P.**,
built to the master handoff in [`docs/MASTER_HANDOFF_v2.md`](docs/MASTER_HANDOFF_v2.md)
(Sections 13–14 override the generic sections; Appendix A is the source inventory,
also kept at [`content/source-inventory.md`](content/source-inventory.md)).

## Stack

- Next.js (App Router) + React + TypeScript, statically rendered
- Motion for React (`motion/react`) — opening reveal, gold page-edge thread,
  scroll-driven story chapters, restrained reveals; `prefers-reduced-motion` respected
- Fraunces (display) + Manrope (body) via `next/font` (self-hosted at build)
- Design tokens: ink navy `#0B1F33`, school navy `#102A42`, antique gold `#D89A15`,
  warm ivory `#F7F3E9`, paper `#FFFCF6`, slate `#526174`

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all routes static)
npm test        # content/route integrity checks
```

## V3 visual rebuild (23 Dec 2026)

Per `docs/V3_VISUAL_DESIGN.md`: "The Learning Line" — GSAP opening aperture
timeline (skip/reduced-motion/session-once), four-scene ScrollTrigger story
stage with gold thread, interactive programme index, asymmetric photo-led
campus matrix, gallery with keyboard lightbox, editorial news ledger and
photo closing invitation. Photography is the school's own, scraped at the
owner's direction from the legacy site gallery (2024/09 uploads; 47 originals,
46 published after dedupe) and optimized to WebP under `public/media/msd/`
(source mapping in `content/media-manifest.json`). Consent/approval for
production use remains in the editorial approval queue.

## Content rules honoured

- Every legacy URL is kept, honestly emptied, archived, or redirected per the
  route disposition ledger — see [`content/route-ledger.csv`](content/route-ledger.csv).
- No invented claims, photos, events, fees, results or testimonials. The homepage
  "RESULT RATE 100%" tile is **not** displayed (board-result tables are blank).
- Empty source pages (Math Lab, Music Room, Sports, Curriculum, Exam Schedule,
  Staff, Events, TC) show an honest "being prepared" state with a contact path.
- Theme-demo pages (Sample Page, Academics family, School Fee/Menu, Accreditation,
  fictional faculty, …) are retired via redirects, never published as fact.
- Mandatory Public Disclosure mirrors the 2026 document (affiliation 2134233,
  school code 80187, 53-row teacher table as printed) and links the original
  2026/2024 PDFs on the existing uploads path until the bytes are migrated.
- The contact form opens the visitor's own email app — no simulated submission,
  nothing stored by the website.
- Imagery is the school's own gallery photography (see V3 note above); no stock
  photos, no AI-generated children, no other school's media.

## Before production launch (owner approval queue)

See [`content/parity-report.md`](content/parity-report.md) and
[`content/editorial-approval.md`](content/editorial-approval.md). In short:
confirm PIN code (251311 vs 247551), primary email, founding/management history
(crest says ESTD 1999; inventory says 2009; CBSE SARAS says foundation 2024),
exact policy wording, current staff directory, approved photos/video with
consent, original certificate PDF bytes, and repair the expired TLS
certificate on the live domain before cutover. This repository is a staging
build until those gates pass.

## Structure

```
app/            routes (home, [...slug] interior, 404, sitemap, robots)
components/     Header, Footer, Motion (hero/story/reveals), Disclosure, ContactForm
lib/            content.ts (typed pages/nav), teachers.ts (2026 disclosure table)
content/        source inventory, route ledger, manifests, parity/approval docs
docs/           master handoff document
public/         logo.svg (school crest)
tests/          content integrity tests (node --test)
```
