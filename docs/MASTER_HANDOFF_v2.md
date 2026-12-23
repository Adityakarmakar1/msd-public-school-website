# MSD Public School, Sidki
## Cinematic website redevelopment — coding agent implementation blueprint

**Version:** 2.0 (content-integrated master handoff) | **Date:** 23 December 2026 | **Audience:** Coding agent, frontend engineer, designer, school administrator

**Reading order:** Sections 13–14 contain the source-specific implementation decisions and supersede any generic layout suggestions in Sections 1–12. Appendix A is the complete supplied inventory.

**Outcome:** Transform the existing public-facing school website into a distinctive, fast, premium, school-branded cinematic experience. Preserve every approved school fact, page, document, original photograph and functional destination. Match the ambition and polish of the references, not their proprietary visual compositions, code, wording or assets.

> **Content status:** The user supplied a December 23, 2026 site inventory covering 55 checked URLs, 49 reported published WordPress pages, two posts, two disclosure PDFs and media metadata. Appendix A reproduces that inventory in full. It supplies real page structure and substantive content, but many body passages are explicitly paraphrased, photo bytes and certificate PDFs are absent, and some accounts/URLs remain inaccessible. Use this source to build immediately; exact transcription, assets and factual conflicts still require owner approval before launch. The inventory reports expired TLS/HSTS; the previous research browser returned HTTP/2 protocol errors. Repair TLS rather than bypass security protections.

## 1. The creative brief

The experience should feel like an unfolding school documentary rather than an ordinary educational theme. A warm, academically grounded design uses authentic campus media, ambitious editorial typography, negative space, and carefully choreographed transitions. Every scene tells a useful story or makes a parent's next step easier. The experience must still make information, admissions, documents, and contact navigation immediately discoverable.

**Design inspiration, observed 23 December 2026:**
- [The Quaker School at Horsham](https://www.quakerschool.org/): observed opening states of a small centered candid photo on muted neutral canvas and, subsequently, immersive fullscreen student footage with oversized serif text. Its home page integrates candid media, school approach, events, learning pathways and enquiry prompts. Borrow the general principles of cinematic staging, asymmetric editorial photography, confident scale and clear admissions pathways. Build an original MSD composition, with different placement, transition mechanics and brand palette.
- [Avelion](https://avelion.health/): observed a loading sequence and a dark cinematic chapter featuring a luminous scientific motif. The page presents a sequence of anchored narrative chapters joined by a recurring visual concept. Borrow the idea of a continuous visual thread, scroll-driven scene changes, expressive depth, and progressive text. Do NOT reproduce its DNA artwork, brand, sound, chapter copy or layout. The actual animation framework on either reference is not verified; use Motion for React (Framer Motion) as the requested implementation technology.
- Prior MSD Android UI specification uses navy and gold. Adapt that visual identity to the public website; confirm approved crest and palette from the school's asset package.

### Design goals
1. First impression: original, memorable, emotional, cinematic.
2. Every parent can reach admission details, contact and statutory documents without waiting for a sequence.
3. Every existing public URL and its content is migrated or redirected intentionally.
4. Motion feels fluid, controlled and purposeful; no gratuitous bounces, spinning cards, dozens of unrelated effects or repetitive generic fade-ins.
5. Real media and school identity take precedence over stock visuals or technology demos.
6. Responsive performance: a rich desktop narrative, a lighter but equally considered mobile presentation.

## 2. Non-negotiable source-of-truth rules

### School identity and content authority

Use Appendix A as the provided source inventory. Independently, the [CBSE SARAS affiliation entry 2134233](https://saras.cbse.gov.in/SARAS/AffiliatedList/AfflicationDetails/2134233) confirmed the institution, senior secondary level, independent school type, PIN 247551, affiliation 2134233, principal Minakshi Dhiman (M.A., B.Ed.), affiliation period 1 April 2025–31 March 2030, foundation year 2024 and managing organization as Maa Shakumbhari Devi Educational and Welfare Trust in the earlier research. The inventory reports establishment in 2009 by M.S.D. Shiksha Samiti Trust. These may be different entities or dates; do not choose silently. See Section 14 for all migration decisions and approval gates.

### Phase 0 — content inventory and verification (start before page implementation; complete before production)

1. Start with Appendix A and the route disposition ledger in Section 14; request only missing original text and file bytes from the school owner or authorized CMS export. Source may be WordPress, static HTML or another platform; inspect rather than assume. If the public website is reachable, archive all owned public routes from navigation, footer, XML sitemap, internal links and paginated collections; use a polite, rate-limited crawler that respects access controls. Include /about/ and the root. Never bypass blocked protocols or private/admin pages.
2. Record normal rendered text, section hierarchy, lists, tables, accordions, captions, images, alt text, videos, download links, embedded maps, form fields/action targets, telephone/email links, notices and footer/legal content. Capture desktop and mobile source screenshots for internal parity review. Export CMS/media library if available; screenshot OCR needs manual proofing.
3. Capture PDFs, circulars, disclosure files and public downloadable resources using authorized source copies. Preserve original filenames, byte hashes and date/version metadata. Never silently swap an old document with a generated one.
4. For every source page retain raw HTML or owner-provided content snapshot, canonical URL, approved content JSON/MDX, asset inventory, source timestamp, and approved destination URL. Keep source copy exact (including spellings and punctuation) unless the school separately approves edits. Presentation-only labels (e.g., navigation and play/pause) may be newly written.
5. Keep a complete redirect ledger and compare all internal links. Capture forms as a separate integration inventory; do not submit test messages to live recipients without authorization.
6. Generate a parity report and obtain school approval before the public release. Use supplied inventory content for staging; mark paraphrased passages as draft transcription pending approval. Exact original text and missing assets remain release gates.

Example repository deliverables (not actual extracted data):

```
content/
  source-snapshots/
  pages/                        # one file per actual page
  collections/
    announcements.json
    events.json
    galleries.json
    disclosures.json
  school-profile.json
  assets-manifest.json
  source-route-inventory.csv
  redirects.csv
  parity-report.md
  editorial-approval.md
public/
  media/approved/
  documents/
```

```ts
type SourcePage = {
  sourceUrl: string;
  destinationPath: string;
  titleExact: string;
  capturedAt: string;
  screenshotReference?: string;
  sections: Array<{
    id: string;
    headingExact?: string;
    bodyHtmlSanitized?: string;
    assetIds: string[];
    links: Array<{ labelExact: string; href: string }>;
  }>;
  status: "unverified" | "captured" | "reviewed" | "approved";
};
type SourceAsset = {
  id: string; sourceUrl: string; localPath: string;
  type: "image" | "video" | "pdf" | "other";
  alt?: string; captionExact?: string; sha256: string;
  rightsConfirmed: boolean; publicationConsentConfirmed?: boolean;
};
```

**Definition of content complete:** 100% of discovered approved pages have a destination or documented retirement; 100% of required sections, listed downloads and media are accounted for; the route inventory has no unresolved content fields; administrators confirm correctness. Duplicate nav/header boilerplate may be deduplicated across layouts without removing information.

## 3. Brand and original visual system

### Art direction: "A school day, unfolding"
A distinct MSD visual metaphor: a narrow gold line inspired by a book's page edge gently expands into a pathway across campus scenes, connecting classroom, activity, and community imagery. The narrative concludes with a clear invitation to connect. This is original art direction, not proposed school copy. Every factual scene requires corresponding source content and owner-approved imagery.

| Token | Proposed value | Role |
|---|---|---|
| Ink navy | #0B1F33 | Deep backgrounds and headings |
| School navy | #102A42 | Navigation and key blocks |
| Antique gold | #D89A15 | Accent, directional thread, CTAs |
| Warm ivory | #F7F3E9 | Main reading canvas |
| Paper | #FFFCF6 | Light alternate sections |
| Slate | #526174 | Secondary text |
| On navy | #FFFFFF | Light text |
| On gold | #102A42 | Button text |
| Border | #D8D4CB | Quiet dividers |

Use the authentic school logo supplied by the owner; preserve proportions, padding and colors. Do not recolor without approval. Suggested licensed open typography: Fraunces (display, headings) + Manrope (body/navigation); verify font licenses and use locally hosted WOFF2. Body 16–18px, line-height 1.6; heading sizes responsive with clamp. Large hero type 48–112px depending on line length and viewport. H2 34–64px. Small labels 13–15px. No tiny light-gold text on white. Aim for WCAG AA contrast.

Desktop grid: 12 columns, max content width 1440px, margins 56–80px, gap 24px. Tablet: 8 columns, margins 28–40px. Mobile: 4 columns, margins 18–24px. Visual rhythm: 96–144px section gaps desktop, 56–88px mobile. Mix full-bleed visuals and restrained reading widths (max 72 characters). Prefer sharp editorial framing with selectively rounded corners (8–16px), avoid a sea of uniformly rounded cards.

## 4. Public navigation and page map

Use the verified-from-inventory legacy URLs and acceptance decisions in Section 14, not guessed URLs. Proposed menu architecture (each parent opens a real dropdown with actual links):

- Home /
- About: /about/, /principal/, /manager/
- Information: /about-us/admission/, /school-rules/
- Campus: /infrastructure/, /science-labs/, /computer-lab/, /math-lab/, /library/, /music-room/, /sports-activities/, /school-life/transport/
- Academics: /news/, /events, /curriculum/, /exam-schedule/, /staff/
- Gallery: /gallery/
- CBSE and documents: /tc/, /mandatory-public-disclosure/
- Contact: /contact-us/
- Login: /wp-admin only after deciding the role of the legacy WordPress admin; do not confuse it with a parent/student portal or expose it unnecessarily.

Desktop header: transparent over suitable dark hero only with contrast, otherwise ivory; compact opaque navy or ivory on scroll, original crest left, menu groups middle, admissions CTA right. Utility link for disclosure and portal when present. Dropdowns on click and keyboard, with optional desktop hover; Escape closes, focus returns. Mobile full-height sheet: crisp links, nested disclosure accordion, visible admissions action, close button and background scroll management. Header remains operable from first paint; never hide interaction until intro ends.

## 5. Home page — high-fidelity creative specification

### Section A — signature opening ("The opening page")

**Primary mandate:** Build a high-impact, self-contained intro, not a generic image carousel. The composition and animation below are an original MSD storyboard. Use an approved hero headline or source school name if no approved tagline exists. Don't fabricate promotional claims.

Desktop settled state: a campus film fills a cinematic 16:10 inset frame on a deep navy canvas. A large ivory serif heading is positioned in the left lower third, on a controlled contrast gradient. The crest and functional menu remain at top; an approved action and scroll cue form a small lower strip. A slim gold line connects the intro to the next section. One smaller offset photograph may partially overlap the right frame only where it doesn't block text.

Initial state: a full-bleed navy/ivory composition with a thin gold vertical line and two or three cropped campus stills arranged asymmetrically, visible page title and navigation. Use a shared-layout or clip reveal of the major media frame and supporting photos, then collapse supporting photos behind the main one into the finished cinematic composition.

**Storyboard / nominal elapsed time after hero poster is ready:**

| Time | Action | Implementation |
|---|---|---|
| 0–180ms | Render layout and usable navigation; poster already visible | SSR/static markup; no blank full-screen loader |
| 100–580ms | Gold line draws vertically; supporting stills rise into view | scaleY 0→1, y 24→0, opacity 0→1; stagger 80ms |
| 260–900ms | Main frame opens from a narrow vertical crop to broad landscape shape | clip-path inset transition, preserve aspect ratio |
| 600–1250ms | Main frame expands to settled inset cinematic view; smaller images exit behind frame | Motion layout or transform with overflow hidden; use FLIP if appropriate |
| 800–1370ms | Approved title reveals line-by-line, bottom aligned | overflow-hidden line wrappers, y 105%→0; 90ms stagger |
| 1100–1500ms | CTA, supporting caption and scroll cue settle | y 12→0, opacity 0→1 |
| after 1500ms | Muted video crossfades over poster once decoded; CTA still visible | 250–350ms crossfade; otherwise poster remains |
| first scroll 0–280px | Media drifts subtly, line leads into introduction; no forced scroll snap | useScroll + useTransform, limited 24px drift |

Use once per session on home landing, shorter 250ms reveal on back navigation, and skip entirely if reduced motion enabled, user starts scrolling, clicks navigation, activates Skip intro, or the intro exceeds its time budget. No forced waiting for video or fonts. On initial cold mobile connections don't mount offscreen images just to animate. Poster is always immediately useful. Do not animate text via opacity 0 before JS loads.

Mobile: instead of desktop overlapping composition, use a portrait/mid-frame poster, title below/in a readable bottom overlay, action in normal flow. The gold line opens a single masked image, one optional supporting still; 800–1000ms max. No parallax on low-power or reduced-motion mode.

**Media spec:** production media must use actual approved MSD photos/video with guardian/publication approval where required. Suggest film montage of campus exterior, classroom activity, collaboration, sports or other school-approved scenes; capture only real verified activities. A muted 6–10 second loop with controlled cut points, no fake pupils, no invented location. Poster WebP/AVIF, provide MP4 and optionally WebM, preload poster only; lazy start video after meaningful paint. Provide visible pause/play, never start audio automatically. If no footage, use two or three approved stills with gentle crossfades rather than third-party reference school visuals.

### Section B — welcome and identity

Use the real /about/ Vision & Mission, Aims and M.S.D.P.S. Advantage inventory in Appendix A; obtain exact copy or owner approval of the paraphrased transcription. Use an approved heading. A two-column editorial spread: left title and full text, right uncropped meaningful campus image. Gold vertical path continues to the next block. The image reveal uses a mask and slight independent scale; copy rises in 16px groups. Include an about-page link if source has it. Preserve long copy on the linked page and ensure homepage copy is accounted for, not silently deleted.

### Section C — the immersive school story

Signature scroll narrative inspired by the general concept of a continuous chapter story, but uniquely rendered with a gold page-edge/pathway motif and real school photos. Use 3–4 scenes only if supported by the original content inventory. Possible themes: learning, campus, activities, community. Replace these themes with real source headings.

Desktop: in a 12-column frame, 7 columns of sticky media (top 120px, approx 68vh) and 5 columns of normal-flow chapter text. Each chapter min-height 64vh, with visible progress at each actual section title; no numeric decoration without meaning. Media may crossfade between actual chapter photos while the path traces through the frame. Scroll remains native; text never pinned or inaccessible. At each threshold use progress-based crop, opacity and 16px drift rather than binary snapping. Keep scene text readable across transitions. Use subtle motion on the recurring gold motif; do not construct an unrelated scientific helix, fake school statistics or expensive WebGL merely for effect.

Progress mapping example for 4 verified chapters: p=0–0.20 first frame; 0.20–0.27 crossfade; 0.27–0.45 second; 0.45–0.52 transition; 0.52–0.70 third; 0.70–0.77 transition; 0.77–1.0 final. Compute range dynamically for actual scene count. Active chapter derived from IntersectionObserver or normalized offsets; make chapter links keyboard accessible and anchors functional.

Mobile: normal stacked image+text story cards, small reveal per chapter, no sticky scene, no scroll traps. Use plain ordering with reduced motion.

### Section D — academic / facility / school-life pathways

Feature the verified existing source categories (Science Labs, Library, Infrastructure, Computer Lab, Transport); where approved media is available, style them with landscape/portrait photography in a 2:1 asymmetric grid. Link to actual destination routes. Hover: image scale 1→1.04, caption and arrow translate 4px, focus equivalent. In-view reveal: 60ms stagger on 2–4 tiles, no sequential delay on dozens of cards. Mobile 1-column or accessible 2-column only if text fits. Use descriptive headings and avoid unverified facility/grade text.

### Section E — announcements and school events

Show real notice/event title, date, details and PDF link. No current notice was identified in the inventory. Treat ADMISSION 2025/26 and We Are Hiring! as historical posts; show the actual dates in an archive. Current urgent notices appear near the header only when supplied and verified; main collection lower on homepage. Provide a static first row or next/previous controls instead of auto-moving marquee. Editorial featured image on left and chronological list on right. Date and primary action always visible. If there is no content, omit homepage block rather than generating a fake event.

### Section F — achievements and gallery (if present)

Use verified titles, descriptions, photos, credits and dates. Avoid invented counters. Real achievement figures, if source supplies them, animate as optional enhancement while accessible static numbers remain. Gallery may use staggered rows and subtle vertical parallax; lightbox uses a shared layout transition, close/Escape, arrows, focus trap, carousel position and alt/caption. No autoplay carousel; keep all source images available in albums.

### Section G — admissions and trust

Strong navy or ivory contrast section with gold action and approved copy. Link to actual admissions page/form or call action verified in migration. If original source contains affiliation or disclosure information, surface a compact trust strip with exact facts; no stock award badges. Verified CBSE affiliation no. 2134233 may be shown after school review. Do not reproduce another school's ratings or testimonials.

### Section H — footer

School logo, exact contact details, approved quick links, original social accounts and statutory links. Full name and postal address legible. Group footer navigation semantically. Back-to-top button returns focus appropriately and honors reduced motion. Keep social links real. Preserve all original legal/disclosure links.

## 6. Interior templates and motion behavior

- About: 56–70vh hero with original heading and photo, then text-led content, alternating image placement, approved portraits/messages. Long passages readable; animate headings once, not every paragraph.
- Academic/facility pages: 40–55vh hero, anchored subsections, cards only for actual source categories. Expandable details use height/opacity transitions (200–300ms), keyboard-operable controls. Prefer persistent text for essential information.
- Admissions: clear timeline only if actual process established, document checklist, contact/call-to-action. No hidden requirements; no delays on form labels, inline validation or navigation. A confirmation state must report actual backend outcome, not simulated success.
- Gallery: optimized thumbnail grids, images with aspect-ratio reservation, pagination, focus-restoring lightbox. Video requires user play control.
- Notifications/events: dates, correct sorting and link preservation. Past events are labeled based on verified dates; avoid stale enrollment/session claims.
- Mandatory disclosure: accessible headings, searchable text, document sizes where known, original PDFs, valid links, no parallax or entrance delay on tables.
- Contact: verified address/map, phone/email, actual enquiry fields. Use explicit labels, error/help text, privacy disclosure and spam prevention. Do not collect additional sensitive student information in a general public form.
- 404: real search/navigation where supported, direct home and admissions links; no trap. Maintain legacy redirects and track unresolved paths.

## 7. Motion engineering specification

### Stack
Recommended: Next.js App Router + React + TypeScript, Motion for React (package `motion`, import from `motion/react`), CSS modules or Tailwind, server/static rendering, Next Image or equivalent responsive image pipeline, locally hosted fonts. Use an approved existing CMS or content MDX/JSON adapter. Keep content separate from choreography. Check current dependency compatibility and pin versions/lockfile before implementation.

References for implementer: [Motion documentation](https://motion.dev/docs/react), [Next.js documentation](https://nextjs.org/docs).

Do not add GSAP, Lenis, React Three Fiber or WebGL by default. Native scroll plus Motion is sufficient for planned scenes. Add narrowly scoped tools only when benchmarked, necessary and approved; avoid two animation libraries controlling the same transform. Optional custom canvas path/particles should be subtle, capped, lazy loaded and decorative only. No copying reference source.

| Motion | Duration | Curve | Rules |
|---|---|---|---|
| Hover, icon, focus equivalent | 140–220ms | ease-out | transform only where possible |
| Dropdown/drawer | 240–400ms | cubic-bezier(.22,1,.36,1) | escape/focus restoration |
| Heading reveal | 450–700ms | same | line mask and stagger 70–90ms |
| Editorial media reveal | 550–850ms | same | clip inset + mild scale 1.04→1 |
| Hero opening | <=1500ms nominal | custom stages | interruptible, no blocking nav |
| Route overlay | 150–250ms out; 250ms in | ease-out | no slow artificial loading |
| Story scroll | progress-linked | spring or linear | 20–30px max drift, no janky layout |
| Button press | 100–150ms | ease-out | scale .98; always legible |
| Modal/lightbox | 250–360ms | ease-out | reduced motion static state |

Define shared motion defaults:
```ts
export const ease = [0.22, 1, 0.36, 1] as const;
export const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: .55, ease } }
};
export const stagger = {
  visible: { transition: { staggerChildren: .075 } }
};
```

Illustrative client-side enhancement for below-fold decorative motion. In production ensure content is visible if JavaScript is unavailable, and avoid hiding critical H1/forms/nav. Apply only after hydration/in-view enhancement.
```tsx
"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function StoryMedia({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [18, -18]);
  return <div ref={section} className="story-media-frame">
    <motion.div style={reduce ? {} : { y: drift }}>{children}</motion.div>
  </div>;
}
```
Use separate wrappers for layout, mask, and parallax ownership; never combine independent transforms on the same DOM node. Store spring configuration centrally (e.g. stiffness 150, damping 28, mass 0.9 for visual scroll smoothing; tune against actual interaction). MotionValue transforms should not cause state rerender for every scroll pixel. Avoid creating long lists of observers; disconnect on unmount. Use AnimatePresence for locally scoped modal/drawer transitions. In App Router use persistent layout with route-level enter enhancement; avoid fragile global exit delays and preserve browser back/forward scroll/focus.

### Interaction and graceful fallbacks

- Native scroll, anchor jumps and keyboard scrolling always work. No scroll hijacking, forced page snapping, cursor replacement, auto-play sound or custom pointer requirement.
- Provide Skip intro button, pause/play video, skip-to-content link and reduced motion support. Disable scroll-driven sticky visuals and transforms under prefers-reduced-motion. Hidden decorative layers aria-hidden; readable text remains semantic, not duplicated by animation spans.
- With no JS, blocked video, missing poster, font failure or slow network, display semantic layout and useful text. Never leave page opacity at 0. Images need reserved dimensions, meaningful alt/captions. Decorative art alt empty.
- Test focus visibility, modal focus trap restoration, nav keyboard movement, zoom to 200%, touch targets >=44px, high contrast, screen-reader reading order and safe-area padding. Avoid flashing or high-frequency effects.
- Optional chapter progress indicator has actual anchors and current state; use aria-current carefully. No decorative progress percentages masquerading as loading status.

## 8. Architecture and suggested component tree

```
app/
  layout.tsx
  page.tsx
  about/page.tsx
  [other approved routes]/
  not-found.tsx
  sitemap.ts
  robots.ts
components/
  shell/{Header,MegaMenu,MobileMenu,Footer,SkipLink}
  home/{OpeningPage,Welcome,StorySequence,Pathways,Notices,GalleryPreview,AdmissionsCTA}
  content/{EditorialSplit,TextSection,MediaGrid,DocumentList,Timeline,ContactPanel}
  motion/{MotionProvider,Reveal,MaskReveal,StoryMedia,RouteEnter,MotionSettings}
  media/{SchoolVideo,ResponsiveImage,GalleryLightbox}
  ui/{Button,Link,Accordion,Dialog,FormField}
lib/
  content.ts
  motion.ts
  routes.ts
  validation.ts
  analytics.ts
styles/
  tokens.css
  global.css
content/                       # approved migrated source
public/media/approved/
public/documents/
tests/{content,accessibility,e2e,visual,performance}
```

Data-driven blocks with typed schemas, not handcrafted duplicate copy in components. Keep server components for text and static content; client boundaries only for motion or interactive widgets. Avoid dynamic hydration mismatch. Use route-specific metadata with canonical URL, sitemap, OG images from approved assets and structured education organization details that match approved facts. Preserve original SEO URLs and redirects. Add robots policy only according to environment (staging noindex; production school-approved). Sanitize imported HTML before rendering. Validate and rate-limit any actual form endpoint, keep email/API secrets server-side, and never include private school portal data in this public site.

## 9. Asset production and performance budget

Build owner-approved shot list: campus exterior, wide classroom, school life, principal portrait where approved, relevant facilities exactly as existing content, landscape hero and mobile crop. Do not obtain images of unrelated schools or misrepresent generated imagery as real MSD footage. Preserve the approved school crest. If new creative abstract textures are needed, keep subtle and original.

- Hero poster goal <=250KB desktop, <=140KB mobile; use responsive sizes and priority only for actual LCP image.
- Desktop opening film goal <=4MB optional; mobile <=1.5MB or poster-only, based on capability and network. Do not preload full video. Lazy decode next chapter images with current/next priority.
- Use modern responsive image formats, dimensions, lazy-loading beyond key visuals, compression and non-intrusive art-directed crops. Don't upsample low-res images to fake quality.
- Core Web Vitals targets: LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile when sufficient field data available; use lab tests as prelaunch proxies, not guarantees. Aim Lighthouse mobile 90+ performance/SEO/accessibility in representative staging tests.
- Target smooth 60fps on modern devices and usable performance on lower-end Android. Audit real low/mid-tier phones, reduced CPU and network profiles; if frame rate drops turn off per-pixel canvas, blur, decorative parallax and video first. Don't use will-change on dozens of elements permanently.
- Default to one hero video and one active story visual; avoid simultaneous autoplay and multiple large filters. Use IO offscreen pause; respect visibility state and reduced-data preference when detectable.
- No dependency on third-party reference servers. Serve all approved assets through school hosting or a configured CDN.

## 10. Build order for coding agent

**Phase 0** Audit, capture source routes/media/files/forms and verify rights. Create route/asset parity ledger. Use Appendix A immediately for staging content and request the remaining exact page copy and original assets; do not publish unverified content.

**Phase 1** Scaffold app, tokens, grid, typography, reusable navigation, footer, accessibility, content types, route redirects. Implement base page rendering without animation; verify semantic reading order and real links.

**Phase 2** Create opening hero (poster-first, timeline, reduced mode, skip, mobile variant). Test rapid scroll, back/forward, low bandwidth, disabled JS, video error. Implement welcome and story scene prototype with real approved assets. Get design sign-off.

**Phase 3** Populate sections, announcements, approved galleries, admission action and content-specific pages. Maintain inventory; allow administrator to update actual notices without modifying motion code.

**Phase 4** Implement media-driven interactions, route entrance, menu/drawer, lightbox, gentle hover and scroll reveals. Test keyboard/touch, focus, visual continuity and responsive behavior.

**Phase 5** Complete content migration, disclosures/downloads, redirects, metadata and backend integration. Run parity verification, compare screenshots and exact text against original approved source. Fix all missing links and inaccessible text.

**Phase 6** QA, device performance, school content approval, staging demonstration, rollback plan, production release with preserved domain. Back up existing site and documents before cutover.

## 11. QA and acceptance checklist

| Area | Must pass |
|---|---|
| Content | Every approved page, title/body, link, photo, caption and download accounted for; exact copy except explicitly approved changes |
| Landing | Cinematic real-media intro, clear hierarchy, nav works from first render, skip interrupts sequence, <=1.5s nominal timeline |
| Motion | Chapter narrative works forwards/backwards; no jitter; no blocking, no gratuitous motion; reduced-motion static alternative |
| Desktop | 1440x900 and 1920x1080 scene composition, readable headline, no overlap, proper content width |
| Tablet | 768px and 1024px layout, menu and media work, no excessive empty gaps |
| Mobile | 320, 390, 430px widths; true mobile variant; no horizontal overflow; touch interactions and usable admission action |
| Accessibility | WCAG AA contrast target, keyboard navigation, meaningful alt, pause control, focus handling, visible content at 200% zoom |
| Performance | Budget tracked with real media; representative slow-network tests; no oversized hero scripts; stable dimensions |
| Function | Existing routes/redirects, document downloads, contact links, portal links, forms, errors/retry and success work correctly |
| Reliability | No console/hydration errors, 404s from internal links, broken images or missing production environment variables |
| Release | Authorization and school sign-off, backup, deployment checklist, rollback and verified production smoke test |

Use Playwright for E2E and screenshot comparison, accessibility checks (e.g. axe), Lighthouse lab profiling, and manual browser review. Capture screenshots at intro t=0, 400ms, 900ms, settled, first-scene scroll, middle narrative, mobile menu, gallery/lightbox, admission form error and disclosure page. Compare against this *original MSD specification*, never pixel-match reference sites. Freeze animation during ordinary screenshot tests, add separate animation-state tests, and run tests with reduced-motion enabled. Acceptance requires production content parity and design approval.

## 12. Copy-paste build instruction for the coding agent

You are the lead frontend engineer designing an original cinematic school website for MSD Public School, Sidki. Use this document as the implementation contract. Rebuild the public website using React/Next.js, TypeScript, and Motion for React. First capture all approved source routes, copy, media, documents and functional links; track status in a parity ledger and DO NOT fabricate content. Preserve exact wording and approved assets across redesigned pages. Use Appendix A and Section 14 as the authoritative supplied source inventory and route plan. Preserve exact headings and listed details, and verify original wording of explicitly paraphrased sections before release.

Prioritize the distinctive original navy/ivory/gold cinematic opening, real campus film or approved photo fallback, editorial typography, an uninterrupted gold page-edge visual thread, and a scroll-responsive story section. All motion must be intentional, interruptible, responsive and accessible. Implement the staged timeline from section 5, not a generic carousel and not a visual copy of either reference. Build working navigation, pages, disclosure downloads, contact and admissions actions. Complete the layout first, then motion, then full content parity and QA. No invented achievements, fake images of this school, copied reference assets, lorem ipsum in production, dead CTAs or simulated form responses.

Before release, return the source/destination route inventory, asset manifest, page parity report, list of content exceptions requiring approval, screenshots at motion checkpoints, mobile/desktop test report, accessibility/performance findings, test commands and deployment instructions. If you cannot access source content, explicitly report the blocker and request the site export instead of pretending the migration is finished.


## 13. Content-driven homepage and page layouts — mandatory implementation override

This supplements the creative choreography in Sections 3–7. The source page is not a modern school marketing site; do not fill its gaps using the reference websites' content. Preserve the school's substance, not its old WordPress theme. For exact words, use original headings as reported in Appendix A and source export for body copy that the inventory labels as paraphrased.

### Home — final section order

| Order / block | Actual school content to render | Original motion direction and interaction |
|---|---|---|
| A. Opening Page | M.S.D. Public School; Sidki, Saharanpur, U.P.; school name as headline (no invented slogan). CTA: Admission → /about-us/admission/; secondary: About → /about/ | Section 5 timeline. Crest/page-edge motif, asymmetric approved campus photos, film/poster reveal, masked title. Use photos until authorized video obtained. |
| B. Welcome | About Aims; core ethics, moral values, technology-savvy personality; link to Vision & Mission | Editorial split, slide-in text lines, photo mask; source heading “Aims” |
| C. School journey | Four chapters using genuine source headings/bodies: Vision & Mission; Science Lab; Library; M.S.D.P.S. Advantage. | Scroll-responsive sticky image stage, original gold thread connecting chapters, image crossfade and line reveal. Text remains in the DOM. |
| D. Why choose us | “Why choose us” and “OUR LEARN BASED PROGRAM” — curriculum and instruction, student support services, human resources, early childhood center, auditorium with stage, M.S.D. middle school. Confirm all labels before treating them as proven operational programmes. | Editorial rows or 2×3 grid, numbered only when useful; 60ms stagger, image hover only where approved asset exists. |
| E. Campus | Science Labs, Library, Infrastructure, Computer Lab, Transport from source descriptions; links to actual routes. Math Lab/Music/Sports have no current body; don't invent claims. | Uneven photo tiles, hover zoom 1.04, focus-visible link. |
| F. Leadership | Genuine Manager quote excerpt and Principal's Message introduction, with links to both exact pages. | Navy/ivory editorial spread, photo only if approved; line-mask reveal and gentle offset. |
| G. School tour | Existing “Why us? Watch now” content; verify YouTube tour link and distinguish from the 2026 inspection link. | Real clickable play opens accessible modal or YouTube on demand, no surprise audio. If tour URL absent, omit watch action until provided. |
| H. News and events | “KEEP UPDATED”; ADMISSION 2025/26 (19 Sep 2024), We Are Hiring! (20 Jan 2025) marked archive, actual events list currently empty. | Latest news date-based list, link to /news/ and /events. No fake new date; no invented subscriber backend. |
| I. Gallery | 41 original gallery links (assets not yet supplied). | Approved image mosaic with keyboard-accessible lightbox and gallery link. Defer until images are available. |
| J. Admissions/trust | Registration process summary, link to Admission page; CBSE affiliation 2134233 and school code 80187 sourced from 2026 disclosure; disclosure link. | Clear static CTA with restrained accent reveal. No claim that 2026–27/2027–28 applications are open until school confirms. |
| K. Contact and footer | Original institution, road, city, phone and approved email/PIN; working hours distinguished from class and visiting hours. | Static click-to-call, mail and real links; no broken brochure/social destinations. |

Source homepage also has “STUDENTS” and “RESULT RATE 100%” tiles with generic theme-style text. Preserve them in the migration audit only until administrator verifies and approves a real claim; *never* display 100% result as fact because board-result tables are blank. The newsletter/request-a-quote prompts and dead homepage controls are not functioning integrations. Replace with approved navigation or implement a genuine opt-in endpoint only on request. Do not create a fake subscription or enquiry success.

### Interior pages — design and content assembly

- **About /about/**: editorial introduction → the five main vision/mission concepts → Aims → all twelve M.S.D.P.S. Advantage concepts from Appendix A, grouped in clear thematic rows without dropping points. The advantage claims about international exposure, equipment, CCTV and pedagogy require school validation; preserve in audit until approved. Intro image expands on entry, groups reveal as scrolled, body text not animated word-by-word.
- **Messages /principal/ and /manager/**: one heading, portrait only if verified, letter-style text with generous line width, actual source message and closing. Principal name/qualification derived from 2026 disclosure; display only after confirming current incumbent. Manager name absent: do not invent it. Do not attribute a quotation to someone beyond source wording.
- **Admission /about-us/admission/**: registration/session timeline (April–March, registration 1 December onward according to source; no current announcement implied), test/interview/merit, Nursery exception, form requirements, all eight document items, age notes, TC/document cancellation/fee conditions, withdrawals and dismissal, summer/winter hours and visiting hours. Build anchors and accessible headings; critical policy content is visible, not hidden by animation. Keep Aadhaar/document requirements informational, do not collect IDs or child images in a public form. No online application/payment workflow unless school supplies one.
- **School Rules /school-rules/**: legal/policy-like reading page with “General Rules” and “REQUEST TO PARENTS”, exact individual points, no paraphrase masquerading as exact policy. Source provisions must receive administrative review; no motion on policy bullets except optional section title. Provide print styles and accessible in-page jump links.
- **Infrastructure /infrastructure/**: source paragraph on campus/classrooms and listed rooms; image-led hero, roster of confirmed facilities, optional verified 2026 disclosure facts with date. Source says classroom capacity 45; do not derive a school capacity or enrolment from this. Separate regular campus narrative from dated disclosure dimensions.
- **Science Labs /science-labs/**: Physics, Chemistry and Biology from source. Do not assert three separate current labs if facilities review disagrees with disclosure; preserve original prose in audit. Photo-strip reveal with real images only.
- **Computer Lab /computer-lab/**: computer literacy and school Wi-Fi/internet statement. Avoid claims about speed or 24/7 access not established independently; use exact approved wording.
- **Library /library/**: full reading-material and magazine/journal/newspaper content. Use a split reading image and book-spine-inspired motion; no fake catalogue.
- **Transport /school-life/transport/**: source fleet, surrounding areas, safety and GPRS statement; school must confirm operating status and routes. No invented timetable, fare, or track-my-bus control.
- **Math Lab /math-lab/, Music Room /music-room/, Sports Activities /sports-activities/, Curriculum /curriculum/, Exam Schedule /exam-schedule/**: no body text captured. Preserve URL and accurate heading with an honest empty state or owner-approved retirement; do not use foreign theme demo or fabricated timetables. Link to real source docs only if verified (academic calendar/fee document are inventoried but not opened). Exclude empty feature teasers from home until material exists.
- **Staff /staff/**: current public faculty directory is empty. 2026 disclosure Appendix A has 53 printed rows, including principal and vice principal. Build typed directory from the table only after school confirms public display and current accuracy. Show designation/qualification exactly as printed; do not add photos, personal details, corrected qualifications or deduplicated names without confirmation. Keep 2024 and 2026 counts separate.
- **News /news/**: two historical posts and categories. Card list with proper date and link. Original admission notice image (848×1500) unavailable; mark as pending asset. Hiring body empty, no fabricated jobs. Do not revive unmoderated public comment submissions without owner decision.
- **Events /events**: no upcoming events, clear empty listing. Provide accessible calendar only when real dates and event feed supplied. Preserve legacy non-trailing-slash URL through canonical redirect policy.
- **Gallery /gallery/**: 41 linked images, no captions or albums. Render approved original files in a responsive grid with no invented event names, dates, or faces. Add neutral accessibility labels where context is known, otherwise descriptive alt supplied by school. No fake albums. The inventory also lists 184 media-library images; that is not permission to publish them all. Match the 41 links, verify rights/consent and remove unapproved assets from public view.
- **TC /tc/**: legacy DOWNLOAD HERE has no href; show accessible “Transfer Certificate” heading and a source-approved contact path or clear unavailable state. Never fabricate a certificate/download. Any actual individual TC delivery must follow privacy/access controls approved by school.
- **Mandatory Public Disclosure /mandatory-public-disclosure/**: primary 2026 MPD link, separate 2024 archive, and accessible HTML mirrors only after review. Use Section A–F from Appendix A with general information, certificate links, academics, staff, results, infrastructure and teacher table; table filter optional, no animation hiding information. Empty results explicitly say “Not provided in source disclosure”; never present 0% or 100%. No public document link until actual bytes checked. Preserve official PDF bytes and link original filename paths or redirect mapping. Mark 2026 current only if confirmed by administration. Never replace an official signed PDF with the HTML version.
- **Contact /contact-us/**: original fields Name, Email, Subject, Message and Send, link to phone +91-8439359002, actual road address. Keep provisional contact email/PIN off live display until reconciled. The original form was not submitted; implement authorized deliverability/validation, rate limiting, error state, real backend response. Maps should link to confirmed place not fabricated directions. The duplicate /contact/ redirects only after approval.
- **Login**: /wp-admin was inaccessible. This is WordPress admin, not evidence of a public student portal. Maintain admin securely if still used; don't expose an unverified portal or build fake accounts. If the new website needs a separate school portal, link only to the confirmed deployment.

## 14. Route disposition ledger, factual checks, and release gates

All source paths below come from the attached inventory. Proposed decisions are subject to owner approval. KEEP = implement on original URL; EMPTY = preserve heading with honest status until content supplied; ARCHIVE = retain factual historical metadata and real available content; REVIEW = owner decides whether to retain, consolidate, redirect, archive or retire. Every decision must be logged before release. Do not publish theme-demo content as fact. A redirect must go to genuinely equivalent content, otherwise return a helpful 404/410 under an approved migration strategy; do not blanket redirect to home.

| Source path | Proposed treatment |
|---|---|
| / | KEEP — cinematic homepage |
| /about/ | KEEP — real Vision & Mission, Aims, Advantage |
| /principal/ | KEEP — genuine message |
| /manager/ | KEEP — genuine message |
| /about-us/admission/ | KEEP — original application information |
| /school-rules/ | KEEP — full approved rules |
| /infrastructure/ | KEEP |
| /science-labs/ | KEEP |
| /computer-lab/ | KEEP |
| /math-lab/ | EMPTY |
| /library/ | KEEP |
| /music-room/ | EMPTY |
| /sports-activities/ | EMPTY |
| /school-life/transport/ | KEEP |
| /news/ | KEEP — historical posts |
| /events | EMPTY — preserve valid listing |
| /curriculum/ | EMPTY |
| /exam-schedule/ | EMPTY |
| /staff/ | EMPTY until authorized directory populated from reviewed disclosure |
| /gallery/ | KEEP — original 41 linked photos pending asset acquisition |
| /tc/ | EMPTY — dead download requires repair |
| /mandatory-public-disclosure/ | KEEP — 2026 and 2024 original PDFs |
| /contact-us/ | KEEP — verified details and actual form |
| /admission-2024-25/ | ARCHIVE — 2025/26 admission announcement; missing image |
| /430-2/ | ARCHIVE — hiring post, no body |
| /category/admission/ | KEEP or canonical archive equivalent |
| /category/uncategorized/ | KEEP or canonical archive equivalent |
| /author/admin/ | REVIEW — archive/author page without exposing private details |
| /about-us/ | REVIEW — duplicate/demo; candidate redirect /about/ |
| /about-us/at-a-glance/ | REVIEW — verify facts before consolidation into /about/ |
| /about-us/faculty-and-staff/ | REVIEW — fictional names; retire/redirect /staff/ once approved |
| /about-us/vision-and-mission/ | REVIEW — duplicate/demo, candidate redirect /about/ |
| /about-us/principals-message/ | REVIEW — duplicate, candidate redirect /principal/ |
| /about-us/history/ | REVIEW — historical claim conflicts with SARAS, preserve audit |
| /about-us/map-and-directions/ | REVIEW — template; candidate redirect /contact-us/ |
| /about-us/accreditation/ | REVIEW — false theme accreditation, do not publish; optionally redirect to disclosure if approved |
| /school-life/ | EMPTY or REVIEW — parent page, avoid fabricating content |
| /school-life/after-school/ | REVIEW — fictional schedule, retire unless real content supplied |
| /school-life/art/ | REVIEW — generic demo |
| /school-life/athletics/ | REVIEW — generic demo |
| /school-life/school-fee/ | REVIEW — fake dollar plans; refer to verified fee PDF only when actual file obtained |
| /school-life/school-menu/ | REVIEW — generic demo |
| /sample-page/ | REVIEW — WordPress demo, retire |
| /home-alt/ | REVIEW — duplicate/demo, redirect home if approved |
| /academics/ | REVIEW — theme demo; replace only with approved academic hub or retire |
| /academics/single-class-alt/ | REVIEW — demo |
| /academics/single-class/ | REVIEW — demo |
| /academics/graduate/ | REVIEW — demo |
| /academics/middle-school/ | REVIEW — demo |
| /academics/elementary/ | REVIEW — demo |
| /academics/preschool/ | REVIEW — demo |
| /gallery-icon/ | REVIEW — duplicate/demo, candidate redirect /gallery/ |
| /gallery-alt/ | REVIEW — duplicate/demo, candidate redirect /gallery/ |
| /contact/ | REVIEW — duplicate, candidate redirect /contact-us/ |
| /wp-admin | REVIEW — secure legacy administrative route, inaccessible in capture |

Also account for four known 404s (/about-us/pupil/, /hello-world/, /msd-public-school-2/, /page-sitemap.xml), robots.txt, /sitemap.xml and /wp-sitemap.xml. Recreate valid sitemap including only approved canonical public pages after HTTPS is fixed; return proper status codes. Avoid exposing administrative routes or allowing sitemap URLs with broken redirects.

### School administrator approval queue

| Issue | Source values | Required action |
|---|---|---|
| Postal code | Contact 251311; 2024/2026 MPD and official CBSE 247551 | Verify post office/address before launch |
| Email | Site/2024 MPD msdpschool@hotmail.com; 2026 MPD msdpskool@gmail.com | Confirm primary monitored inbox |
| School founding/management | Source: 2009 and M.S.D. Shiksha Samiti Trust; CBSE: foundation 2024 and Maa Shakumbhari Devi Educational and Welfare Trust | Clarify history, legal entity and whether both dates relate to different milestones |
| Timings | Home office/working hours vs different admission class and visiting times | Confirm and label separately; not necessarily contradictory |
| Staffing | 2026 total 51; teacher table 53 rows; 2024 total 23 | Do not reconcile by deleting rows; confirm current directory/count and label document year |
| Infrastructure | 2024 vs 2026 different classrooms/labs/toilet/campus dimensions | Preserve both dated PDFs; use only confirmed current figures in marketing |
| Board results | 100% homepage tile vs blank X/XII tables | Hold unsupported claim until result evidence provided |
| Admissions | 2025–26 notice archived; no present session confirmed | Obtain current announcement/date, don't announce a new open session |
| Principal and manager | Principal in MPD; no manager name in message page | Confirm current identity/portrait and message attribution |
| Facilities/policy | Several empty bodies; broad About and Transport claims; exact admission/rules language paraphrased | Get owner-approved exact text and verify claims, especially policy wording |
| Contact/forms | Form untested; placeholder social/brochure/TC/home links | Real destinations, validation, admin approvals; omit or explicitly mark unavailable rather than dead # links |
| Media | 184 image items and 41 linked gallery photos; bytes not captured | Export approved logo/photos/media, identify source URLs, confirm consent, create poster and actual hero film |
| Disclosure | Two MPD inventories with linked certificates, linked PDFs not individually checked | Obtain all original PDFs, verify URLs/bytes/version; no fake PDF links |
| HTTPS | Inventory reports expired certificate/HSTS; research browser had protocol errors | Renew trusted certificate, configure redirects/canonical host and test HTTPS, HSTS and mixed content after repair |

### Meaningful additional deliverables expected from agent

- Content inventory JSON normalized into actual typed blocks from Appendix A, with explicit fields for exact/summary/empty/demo, source path and date, verification status and owner approval.
- Route ledger CSV reproducing all rows above and all separately inventoried PDF URLs, actual status/redirect/destination, approval decision and test status.
- Document manifest containing each file path from both 2024 and 2026 disclosures; mark actual bytes missing until received, SHA256 after file acquisition; prevent broken “Download” buttons.
- Asset shot/rights manifest for real school crest logog-1.png, science.png, library-e1726732985326.jpeg, all approved assets and the gallery. No reference-site assets used.
- Functional and visual tests of the original opening/story with offline/media fallback; test that no unsupported claims, demo content, placeholder links or unpublished notices appear.
- Staging build can proceed now with this inventory. Production release depends on exact-copy/asset completion and approval, not on guessing missing data.

## 15. Sources and evidence limits

- Primary supplied source: “MSD Public School Website Content Inventory MD.md” (23 December 2026), reproduced as Appendix A. This is a user-supplied content audit, including expressly paraphrased body copy and disclosure extraction. It is not raw HTML, original asset bytes, or proof that every statement remains current.
- Official CBSE affiliation details: https://saras.cbse.gov.in/SARAS/AffiliatedList/AfflicationDetails/2134233 (earlier research, 23 December 2026).
- Visual inspiration: https://www.quakerschool.org/ — observed opening photo and immersive video phase; https://avelion.health/ — observed loading/staged chapter narrative. The reference animation timings and framework were not measured or identified; all timing/technology specifications in this handoff are proposed for the original MSD design.
- Existing MSD Android UI/UX specification (21 December 2026): proposed navy/gold identity, not evidence of actual current public site appearance.

---

# Appendix A — User-supplied original website content inventory

The following is included verbatim from the user's supplied Markdown audit as a content-source appendix. Its descriptions are not all verbatim page text: it explicitly identifies paraphrases, template copy, unresolved discrepancies, and unavailable assets. Apply the implementation and disposition rules above; do not automatically display everything described here.

# MSD Public School — Complete Website Content Inventory

**Source website:** msdpublicschoolsidki.in (MSD Public School, Sidki, Saharanpur, U.P.)
**Starting page given:** https://msdpublicschoolsidki.in/about/
**Date crawled:** 23 December 2026 (read-only; no form submitted, no login attempted)
**Coverage:** 55 URLs checked — 49 published WordPress pages, 2 news posts, category/author archives, events listing, login page, robots.txt, 2 sitemap files, 4 confirmed 404s, and 2 Mandatory Public Disclosure PDFs extracted in full. Media library cross-checked: 184 image items, no PDFs in the media library itself.

## Important access note

The site's HTTPS certificate is expired, so every https:// address (including the About link above) shows a browser privacy error with no "proceed" option because HSTS is on. The identical pages were therefore read over http:// addresses. All URLs in this document are written as http:// for that reason; the site's own internal links point to the https:// equivalents. Over HTTP the pages render largely unstyled and the logo image fails to load, because the site's assets are referenced over the expired-certificate HTTPS. Text and links are readable. The Login page (/wp-admin) and both sitemap files force HTTPS, so they could not be opened at all.

## Key facts at a glance

| Item | Detail (as stated on the site / in its disclosure PDFs) |
|---|---|
| School name | M.S.D. Public School / MSD PUBLIC SCHOOL |
| Location | Muzaffarnagar–Saharanpur Road, Sidki, Saharanpur, Uttar Pradesh |
| PIN code | 251311 on the Contact page; 247551 in both disclosure PDFs — inconsistent, verify |
| Phone | +91-8439359002 |
| Email | msdpschool@hotmail.com (site + 2024 disclosure); msdpskool@gmail.com (2026 disclosure) — inconsistent |
| Website | www.msdpublicschoolsidki.in |
| CBSE affiliation no. | 2134233 (2026 disclosure; blank in 2024) |
| School code | 80187 (2026 disclosure; blank in 2024) |
| Principal | Minakshi Dhiman, MA, B.Ed (named in disclosure PDFs, not on the Principal page) |
| Vice Principal | Shubham Tyagi, B.Com (2026 teacher list) |
| Established | 2009, by M.S.D. Shiksha Samiti Trust (per homepage/About-family content) |
| Type | CBSE-affiliated, English-medium, co-educational |
| Campus area | 6162 sq m (2026 disclosure); 6162.38 sq m (2024) |
| Classrooms | 34 rooms of 46.8 sq m (2026); 15 & 47 (2024) |
| Laboratories | 5 incl. computer lab, 46.8 sq m (2026); 6 & 56 (2024) |
| Teachers | 51 total — PGT 11, TGT 14, PRT 18 (2026); 23 total (2024). Teacher-section ratio 1.5; 1 special educator; 1 counsellor/wellness teacher |
| Toilets | Girls 4, Boys 4 (2026); Girls 08, Boys 10 (2024) |
| Internet | Yes |
| Inspection video | youtube.com/watch?v=1h2IAnjpyxU (linked in 2026 disclosure) |
| Site credit | "Designed and Developed by I.T. SOLUTION" (footer) |

## Site-wide elements (repeated on every page)

### Header
- Logo image (alt text "logo", file logog-1.png) linking to the homepage; image broken over HTTP.
- Top links: **News** (/news/) and **Login** (/wp-admin — inaccessible, see access note).
- Three social icons (Google, Facebook, YouTube glyphs) — all link to "#" (placeholders; no real profiles linked).

### Main navigation
Parent items FROM THE DESK, INFORMATION, FACILITIES, LAB, ACADEMICS, ACTIVITIES and CBSE DOC link to "#" and only open dropdowns.

- FROM THE DESK → PRINCIPAL (/principal/), MANAGER (/manager/)
- ABOUT (/about/)
- INFORMATION → ADMISSION (/about-us/admission/), SCHOOL RULES (/school-rules/)
- FACILITIES → Infrastructure (/infrastructure/); LAB → Science Labs (/science-labs/), Computer Lab (/computer-lab/), Math Lab (/math-lab/); Library (/library/); Music Room (/music-room/); Sports Activities (/sports-activities/); Transport (/school-life/transport/)
- ACADEMICS → News (/news/), Calendar (/events), Curriculum (/curriculum/), Exam Schedule (/exam-schedule/), Staff (/staff/)
- ACTIVITIES → Gallery (/gallery/)
- CBSE DOC → TC (/tc/)
- MANDATORY PUBLIC DISCLOSURE (/mandatory-public-disclosure/)
- CONTACT US (/contact-us/)

### Sidebars
- Most inner pages: a Search box; "Latest News" showing ADMISSION 2025/26 (19 Sep 2024); "Contact Info" with address, phone +91 8439359002 and msdpschool@hotmail.com.
- About-Us-family pages: an "ADMISSION" sidebar list — ADMISSION, At a glance, Faculty and staff, Vision and mission, Principal's message, History, Map and directions, Accreditation.
- School-life-family pages: After school, Art, Athletics, School fee, School menu, Transport.
- Academics-family pages: Single class alt, Single class, Graduate, Middle school, Elementary, Preschool.

### Footer
- "ABOUT THE SCHOOL" — the school's aim in brief: strong ethics and moral values plus a technology-savvy personality; preparing the future through how each day is lived. (Same aim text as the About page.)
- "OUR LINKS" — Events (/events), News (/news/), Brochure ("#" placeholder).
- "GET IN TOUCH" — Muzaffarnagar Saharanpur Road, Sidki, Saharanpur, Uttar Pradesh; +91-8439359002; msdpschool@hotmail.com (all three are "#" placeholder links).
- "GET BROCHURE" button — links to "#" (placeholder).
- Copyright line for MSD PUBLIC SCHOOL, all rights reserved.
- No popup, banner or notice was seen on any page.
- External links anywhere on the site: only inside the disclosure PDFs — CBSE SARAS (saras.cbse.gov.in), the YouTube inspection video, and the school's own document PDFs. Everything else external-looking is a "#" placeholder.

## Page-by-page content — main (navigation) pages

### 1. Homepage — http://msdpublicschoolsidki.in/
Title: "MSD PUBLIC SCHOOL – SIDKI, SAHARANPUR, U.P."
- A subscribe prompt asking for an email to get the latest news / request a quote.
- **Science Lab** tile: separate Physics, Chemistry and Biology labs, well equipped with the latest apparatus. (Image: science.png)
- **Library** tile: well-stocked library and reading room — classics, fiction, encyclopedia, thesaurus, reference material on all subjects. (Image: library-e1726732985326.jpeg)
- **"Why us? Watch now" / School Tour** section linking to YouTube, with the line about employing "only the best of the best" and two "Click Here" links.
- **Why choose us** — "OUR LEARN BASED PROGRAM": curriculum and instruction, student support services, human resources, early childhood center, auditorium with stage, M.S.D. middle school.
- **Working hours:** Mon–Fri 9:00–3:00; Sat 9:00–12:00 noon; office and school closed on gazetted holidays. (Note: these differ from the Admission page timings — see Discrepancies.)
- **MANAGER** quote tile: today's children as the most precious resource for a better tomorrow, to be nurtured with the best education possible. (Same text as the Manager page.)
- **STUDENTS** tile: this age group playing its way to greater independence and socio-emotional growth. (Template-style text.)
- **RESULT RATE 100%** tile: children forging social skills through collaboration. (Template-style text.)
- **Events — "KEEP UPDATED"** section with another email-input prompt.
- Admission/news items surfaced on the homepage: "Admission Open for Academic Year 2025-26" and the two news posts (ADMISSION 2025/26, We Are Hiring!).

### 2. ABOUT — http://msdpublicschoolsidki.in/about/
Headings: **Vision & Mission**, **Aims**, **M.S.D.P.S. Advantage**.
- Vision & Mission points (paraphrased): students develop a realistic approach to life — assuming responsibilities, accepting failures, living through tragedies without losing an inspiring idealism; a balance between moral, spiritual and vocational instruction; making extraordinary people out of ordinary human beings; a conducive learning environment for the child; being a fountainhead of new ideas and innovation and a continuing source for the community.
- Aims: instilling strong ethics and moral values and a technology-savvy personality that equips students with the best the world offers; preparing the future in the way each day is lived. (This paragraph is reused in the footer.)
- M.S.D.P.S. Advantage list: pioneering application of "Accelerated Learning" methodology; innovative and enriching learning culture; computer technology used in every subject area; enormous range of intellectual and physical development opportunities; emphasis on personal enrichment — art-craft, music, theatre, outdoor/indoor sports; talent incubation; educational outings and trips; international exposure for children; a strong value system; highly committed and well-qualified staff; world-class equipment and facilities; every classroom equipped with CC cameras for monitoring/recording classroom activity.

### 3. PRINCIPAL — http://msdpublicschoolsidki.in/principal/
Heading: **Principal's Message — Welcome to M.S.D. PUBLIC SCHOOL**. No principal name or photo caption on the page itself (the name, Minakshi Dhiman, appears in the disclosure PDFs).
Message content (paraphrased): opens with a Mahatma Gandhi thought on education as the all-round drawing out of the best in child and man — body, mind and spirit. Education should make children responsible, productive, useful members of society; knowledge, skills and attitudes are built through learning experiences and opportunities in school. The school prepares students for life's challenges and moulds them into civilised, better citizens, helping them identify their talents and develop them to the optimum, in the right learning environment under qualified, dynamic teachers. The school believes in "thinking BIG" — every small thought has weight; students are encouraged to think and rethink in depth and come out with unique ideas, with activities giving wide exposure and confidence of the "I can do it / we will do it" kind. Parental involvement is described as a gift to both child and school, strongly encouraged and highly valued. It closes by welcoming the child and promising all possible facilities and opportunities for success in society.

### 4. MANAGER — http://msdpublicschoolsidki.in/manager/
Manager's message (paraphrased); no manager name on the page. Cornerstones of the institution: Care, Compassion, Commitment, Discipline and Creative Vision. Today's children are the most precious resource for a better tomorrow, so nurturing them with the best education possible is of utmost importance. Learning does not happen only within four classroom walls; all senses are needed to grasp what is happening around, so great importance is laid on co-curricular activities. Signed off "Warm regards".

### 5. ADMISSION — http://msdpublicschoolsidki.in/about-us/admission/
Headings: **Admission Information**, documents list, **NOTE**, **Withdrawals**, **Dismissal**, **School Timings**.
- Academic session runs April to March. Registration opens in December each year (registrations open from 1 December onwards); the registration card is filled and submitted in the office. A written test on a specific date is followed by an interview of the child with parents; admission is on merit, based on the child's performance. The admission form must be duly filled with all entries and signature. No written test for Nursery admission.
- Documents to submit at admission: Aadhaar card / Aadhaar number; birth certificate (from an authorised municipal body, for K.G.); transfer certificate from the school last attended; report card of the school last attended; three passport-size photographs of the child; one stamp-size photograph for the identity card; family photograph of parents with the admitted child; photograph of the designated guardian.
- Notes: Nursery child should be 3+ in April; Pre-Nursery 2+ in April; TC from an unaffiliated school must be countersigned by the local BSA office at G.I.C.; if proper documentation is not submitted to the Accounts Office by the given date, admission stands cancelled immediately with no fee refund.
- Withdrawals: TC application should reach the Principal's office before 31 March; six months' fee is liable for mid-session withdrawal; TC is issued only on application plus clearance of all dues; all school dues must be cleared for the TC to be granted.
- Dismissal grounds: indiscipline and issue of third yellow card; immoral influence, unsatisfactory performance, threat to school security; non-payment of dues; repeated detention in the same class; attendance shortage (less than 75%); bunking school; vandalising school property; guardian misdemeanour (physical/verbal violence, forced mob entry without identification or stated relationship to the student).
- School timings: Summer (April–October) Classes I–VIII 7:20 a.m.–1:20 p.m.; Winter (November–March) Classes I–VIII 7:50 a.m.–1:50 p.m. Visiting hours — Principal 12 noon–1 p.m. strictly with prior appointment; Supervisor 9:00–10:00 a.m. Monday, Tuesday and Wednesday; Accounts Office 9:00 a.m.–12 noon, no public dealing on Saturday or school holidays.

### 6. SCHOOL RULES — http://msdpublicschoolsidki.in/school-rules/
Headings: **General Rules**, **REQUEST TO PARENTS**.
General rules (paraphrased, all points): proper school uniform compulsory, including at all school functions, PTMs and any visit during working hours; punctuality — reporting five minutes before the first bell, no entry after; at the first bell students move to assembly in absolute silence, assembly commences at the second bell; changing rooms between periods in silence and order; no visitors during school hours and lunch/tiffin boxes are not delivered to children under any circumstances; no objectionable literature/material; cell phones strictly prohibited on the premises and confiscated phones are not returned; no mehndi, jewellery, expensive watches or cosmetics including kajal; boys keep hair short; school property must be cared for — writing/scribbling on walls or damaging property is a breach of discipline; minimum 60% marks through the session to keep any fee concession (scholarship, teacher's ward, management), otherwise withdrawn immediately; section choice/allotment is solely the school authorities' prerogative and change requests are not entertained; conversing in English is mandatory on the premises, Hindi conversation may lead to deduction of marks from the English paper; disobedience, disrespect to teachers, bad moral influence, third yellow card, or jeopardising school safety (by student or guardian) justifies immediate dismissal; bunking by any class/age leads to immediate rustication and expulsion without explanation; the school is not responsible for unforeseen accident/illness/mishap during school hours or trips; parent attendance at all PTMs is mandatory and parents must ensure correct authentic signatures on report cards and notices; only parents are entertained at PTMs; report card must be signed by parents within a week of result declaration; private tuitions are discouraged — contact the Principal if absolutely essential; the Principal's decision on promotion/detention is final; helmet and learner's licence mandatory for students riding two-wheelers.
Request to parents (paraphrased, all points): the school attaches great importance to building sound character, so parents should cooperate by teaching children that a disciplined way of life matters at home as in school; punctuality, regular attendance, proper uniform, earnest homework effort and exemplary behaviour inside and outside school are insisted upon; parents must sign report cards/documents when requested or sent home; change of address/telephone must be intimated in writing without delay, else the school is not responsible for non-receipt of communication; students are not allowed home during school hours, so no social engagements or medical appointments should be fixed in working hours, and children needing short leave should not be sent that day; participation in school excursions/picnics is obligatory, organised in detail under staff supervision; parents should not criticise school authorities/staff in front of their wards and should teach respect for teachers and elders; attend all PTA meetings to know the child's progress and give suggestions; discourage under-sixteens from driving any vehicle; over-sixteens may drive gearless vehicles with a proper licence and crash helmet; arrange a helmet for any ward coming by two-wheeler; complete fee-deposition details as soon as payment is made, discrepancies resolved only on production of the fee booklet; monitor children's whereabouts and friend circle strictly, given rising bunking incidents under peer pressure.

### 7. Infrastructure — http://msdpublicschoolsidki.in/infrastructure/
One paragraph (paraphrased): the school stands with fine architecture spread over lush green fields and impressive premises giving a silent, inspiring ambience for the pursuit of excellence. Spacious, well-designed, subject-oriented classrooms with plenty of natural light and ventilation, comfortably accommodating 45 students with ample working space. Besides classrooms, the building has a huge library, art and craft room, computer lab, dance room, activity room, maths lab and much more. (Campus/classroom/lab figures are in the disclosure PDFs — see Key facts.)

### 8. Science Labs — http://msdpublicschoolsidki.in/science-labs/
Separate Physics, Chemistry and Biology labs, well equipped with the latest apparatus to facilitate the students. (One sentence; same text as the homepage tile.)

### 9. Computer Lab — http://msdpublicschoolsidki.in/computer-lab/
Computer literacy is a prerequisite for every child in the competitive world; to access the boundless world of knowledge with a single click, the school provides a sophisticated internet facility through a Wi-Fi system for round-the-clock high connectivity.

### 10. Math Lab — http://msdpublicschoolsidki.in/math-lab/
**Empty** — heading/breadcrumb only, no body text.

### 11. Library — http://msdpublicschoolsidki.in/library/
A well-stocked library and reading room open to students with ample reading material — classics, fiction, encyclopedia, thesaurus, reference material on all subjects. The school regularly subscribes to good magazines, computer and science journals and a host of national dailies.

### 12. Music Room — http://msdpublicschoolsidki.in/music-room/
**Empty** body.

### 13. Sports Activities — http://msdpublicschoolsidki.in/sports-activities/
**Empty** body.

### 14. Transport — http://msdpublicschoolsidki.in/school-life/transport/
The school operates its own fleet of buses from different places in the surrounding areas; buses are in excellent condition, fitted with all safety features and a GPRS-enabled system. (No routes or fee figures shown.)

### 15. News — http://msdpublicschoolsidki.in/news/
Listing of exactly 2 posts, each with date, author "admin", category and READ MORE:
- **We Are Hiring!** — 20 Jan 2025, category Uncategorized, /430-2/
- **ADMISSION 2025/26** — 19 Sep 2024, category Admission, /admission-2024-25/

### 16. Calendar / Upcoming Events — http://msdpublicschoolsidki.in/events
"Upcoming Events" heading with **no events listed** — empty listing, no dates.

### 17. Curriculum — http://msdpublicschoolsidki.in/curriculum/
**Empty** body.

### 18. Exam Schedule — http://msdpublicschoolsidki.in/exam-schedule/
**Empty** body — no dates or tables.

### 19. Staff — http://msdpublicschoolsidki.in/staff/
**Empty** body — no names. The real staff list is in the 2026 disclosure PDF (Section F below); the separate Faculty and staff page is template placeholder content.

### 20. Gallery — http://msdpublicschoolsidki.in/gallery/
No page text, captions or album names. **41 linked images** with Facebook-style numeric filenames (of the form 422822187_890402289757907_..._n through 312719382_553953636736109_..._n), no captions.

### 21. TC — http://msdpublicschoolsidki.in/tc/
The entire body is a single "DOWNLOAD HERE" button with **no link target at all** — dead/placeholder. No document and no other text. (Verified in the page source: a button block whose anchor has no href; no attached media.)

### 22. MANDATORY PUBLIC DISCLOSURE — http://msdpublicschoolsidki.in/mandatory-public-disclosure/
Heading plus three download links:
- "DOWNLOAD HERE" → wp-content/uploads/2024/06/MPD.pdf
- "MPD" → wp-content/uploads/2026/10/MPD.pdf
- "Download" → same 2026/10/MPD.pdf
Both PDFs are extracted in full in the Documents section below.

### 23. CONTACT US — http://msdpublicschoolsidki.in/contact-us/
- Name of Institution — M.S.D. PUBLIC SCHOOL
- Postal Address — Muzaffarnagar Saharanpur Road, Sidki, Saharanpur, Uttar Pradesh
- Pin Code — **251311** (differs from the disclosure PDFs' 247551)
- Phone — +91-8439359002
- Email — msdpschool@hotmail.com
- Website — www.msdpublicschoolsidki.in
- A contact form is present on the site (Your name, Your email, Subject, Your message, Send) — not submitted.

### 24. Post: ADMISSION 2025/26 — http://msdpublicschoolsidki.in/admission-2024-25/
Dated 19 Sep 2024, category Admission, author admin. The body is essentially an admission notice image (848×1500, failed to load over HTTP) with little/no extractable text. A comment form is present (Comment, Name, Email, Website, save-details checkbox, Post Comment) — not used. Previous/next navigation points to We Are Hiring!

### 25. Post: We Are Hiring! — http://msdpublicschoolsidki.in/430-2/
Dated 20 Jan 2025, category Uncategorized, author admin. **Empty** body text; same comment form as above.

### 26–28. Archives
- Category Admission (/category/admission/) — lists ADMISSION 2025/26 only.
- Category Uncategorized (/category/uncategorized/) — lists We Are Hiring! only.
- Author archive (/author/admin/) — lists both posts with READ MORE links.

## Hidden / secondary pages (not in the main navigation)

These exist and are published, but most are unedited theme-demo (template) content rather than real school content. They are inventoried here so nothing is missed; template text is summarised, not treated as school fact.

### 29. About Us — http://msdpublicschoolsidki.in/about-us/
A second, different About page (parent of the Admission and sidebar pages). Headings: **Our Vision**, **Our Mission**, **Core Beliefs**, **Pupil Care** — but the body text under them is template tour/admissions text, repeated: tours are booked well in advance, limited parents per tour on first-come-first-serve basis, a tour does not guarantee acceptance (depends on availability and eligibility); applications accepted throughout the year, contact by telephone/email/contact form, attend a school tour before applying. Four stock images (slajder-20.jpg, about-us-022.jpg, about-us-033.jpg, about-us-044.jpg). Note: this conflicts with the real /about/ page — the site has two overlapping About pages, and only /about/ carries the school's actual vision/aims/advantage content.

### 30. At a glance — http://msdpublicschoolsidki.in/about-us/at-a-glance/
Template-style overview: school facts/highlights in short lines (founded, campus, facilities, affiliation); largely generic.

### 31. Faculty and staff — http://msdpublicschoolsidki.in/about-us/faculty-and-staff/
Template placeholder staff listings with fictional English names/roles — **not** the school's real staff. Real staff: 2026 disclosure PDF, Section F.

### 32. Vision and mission — http://msdpublicschoolsidki.in/about-us/vision-and-mission/
Headings "Our Vision" / "Our Mission" with template paragraphs similar to About Us.

### 33. Principal's message — http://msdpublicschoolsidki.in/about-us/principals-message/
Template/duplicate principal-message page, distinct from the real /principal/.

### 34. History — http://msdpublicschoolsidki.in/about-us/history/
Short history paragraphs with timeline-style entries; the school-established-2009-by-M.S.D.-Shiksha-Samiti-Trust line appears in this family of content.

### 35. Map and directions — http://msdpublicschoolsidki.in/about-us/map-and-directions/
Heading "Map and direction"; sections "Ed School address:" [sic], "From the South:", "From the North:" with template direction text — not real local directions.

### 36. Accreditation — http://msdpublicschoolsidki.in/about-us/accreditation/
Headings "National Association of Independent Schools", "Association of the French Schools", "New Jersey Association", each with placeholder conference/athletics text — clearly unedited theme demo content, not applicable to this school.

### 37. School life — http://msdpublicschoolsidki.in/school-life/
**Empty** parent page (breadcrumb + sidebar only).

### 38. After school — http://msdpublicschoolsidki.in/school-life/after-school/
Template table (Class | Teacher | Day): Art | Turner, Hannah | Mon, Wed, Fri; Science | Morrisey, Anna | Sat, Sun; Atletics [sic] | Turner, Hannah | Mon, Wed, Fri; Football | Edison, Molley | Tue, Wed, Fri; Music | Smiley, Barney | Tue, Wed, Thu; Art | Turner, Hannah | Mon, Wed, Fri. Placeholder names.

### 39. Art — http://msdpublicschoolsidki.in/school-life/art/
Headings include "After school club" and "Plan and details"; template art-programme text.

### 40. Athletics — http://msdpublicschoolsidki.in/school-life/athletics/
Template athletics text with a sports list.

### 41. School fee — http://msdpublicschoolsidki.in/school-life/school-fee/
Heading "School fee's"; payment plans A–D with template dollar-style figures — theme demo content, **not** this school's fees. No rupee fee table exists anywhere on the site; the fee-structure document is linked inside the disclosure PDFs as FEE.pdf.

### 42. School menu — http://msdpublicschoolsidki.in/school-life/school-menu/
Heading "School menus", weekday sections Monday–Saturday with template menu items.

### 43. Sample Page — http://msdpublicschoolsidki.in/sample-page/
Default WordPress sample page (example text about a bike messenger / XYZ Doohickey Company) — not school content.

### 44. Home Alt — http://msdpublicschoolsidki.in/home-alt/
Alternate/demo homepage layout with hero, features and news sections — theme demo variant of the homepage.

### 45–51. Academics family (all theme demo, not in main navigation)
- Academics (/academics/) — overview with class-level tiles linking to the six pages below.
- Single class alt (/academics/single-class-alt/) — H1 "Single class"; template class page (age group, class size, subjects, placeholder teacher).
- Single class (/academics/single-class/) — same template class content, alternate layout.
- Graduate (/academics/graduate/) — template graduate-level programme text.
- Middle school (/academics/middle-school/) — template middle-school programme text.
- Elementary (/academics/elementary/) — template elementary programme text.
- Preschool (/academics/preschool/) — template preschool programme text.

### 52–53. Gallery Icon / Gallery Alt
/gallery-icon/ and /gallery-alt/ — alternate gallery layouts; filters All / Admission / Uncategorized; 2 items (We Are Hiring!, ADMISSION 2025/26); no photos rendered, no captions.

### 54. Contact — http://msdpublicschoolsidki.in/contact/
Duplicate contact page (address/phone/email + same contact form fields as Contact Us), with an image that failed to load. Not in the main navigation.

### 55. Login — https://msdpublicschoolsidki.in/wp-admin
**Inaccessible**: forces HTTPS, expired certificate, no proceed option; login fields could not be viewed. No credentials entered.

### 404 / non-existent
- /about-us/pupil/ — listed as published in the site's page index but live 404.
- /hello-world/ — 404.
- /msd-public-school-2/ — 404.
- /page-sitemap.xml — 404.
The site's standard 404 page reads (in short): "This is somewhat embarrassing, isn't it? It seems we can't find what you're looking for. Perhaps searching can help." plus a Search box.

### robots.txt (loaded in full)
User-agent: * — Disallow: /wp-admin/ — Allow: /wp-admin/admin-ajax.php — Sitemap: https://msdpublicschoolsidki.in/sitemap.xml. Both /sitemap.xml and /wp-sitemap.xml force HTTPS and could not be read; page discovery was cross-checked against the site's public page index instead (49 published pages, all accounted for above; homepage = "Home Default").

### Media library
184 items, all images, no PDFs: 100 files from 2025/11 (IMG_0215.jpg–IMG_0314.jpg) and 84 files from 2025/02 (IMG_20161217_*.jpg, in pairs with/without a -1 suffix). The Gallery page itself shows 41 linked images with Facebook-style numeric filenames and no captions.

## Documents / PDFs extracted in full

### A. Mandatory Public Disclosure 2026 (SARAS 7.0) — 6 pages
File: wp-content/uploads/2026/10/MPD.pdf — header timestamp 10/9/26, 12:02 PM; footer saras.cbse.gov.in/SARAS/MandatoryDisclosure/Details. Appendix-IX / Mandatory Public Disclosure.

**A: General Information**
1. Name of the school — MSD PUBLIC SCHOOL
2. Affiliation No. — 2134233
3. School Code — 80187
4. Complete address with PIN — Muzaffarnagar Saharanpur Road, Sidki, Saharanpur, Saharanpur, Uttar Pradesh-247551
5. Principal name — Minakshi Dhiman
6. Principal qualification — MA, BEd
7. School email — msdpskool@gmail.com
8. Contact details — 8439359002

**B: Documents and Information** (links under msdpublicschoolsidki.in/wp-content/uploads/)
1. Affiliation/upgradation letter — 2026/09/letter.pdf
2. Societies/trust/company registration — 2026/09/trust-deed.pdf
3. NOC from State Govt./UT — 2026/09/NOC-STATE.pdf
4. Recognition certificate under RTE Act 2009 — 2026/09/msd-bsa.pdf
5. Building safety certificate (National Building Code) — 2026/10/NBC.pdf
6. Fire safety certificate — 2026/09/FIRE-NOC.pdf
7. DEO certificate / self-certification — 2026/10/SELF.pdf
8. Water, health and sanitation certificates — 2026/09/WATER.pdf

Note printed under the table (paraphrased): schools must upload self-attested copies (by Chairman/Manager/Secretary and Principal); if uploaded documents are found not genuine at any stage, the school is liable for action as per norms. (The word "DOCUMETNS" is misspelt in the document.)

**C: Result and Academics**
1. Fee structure — 2026/09/FEE.pdf
2. Annual academic calender [sic] — 2026/09/ACADEMIC.pdf
3. School Management Committee (SMC) list — 2026/09/School-Management-Committee.pdf
4. Parents Teachers Association (PTA) list — 2026/09/Parents-Teachers-Association-List.pdf
5. Last three-year board examination result — **blank**

**D: Staff (Teaching)**
Principal 1; Total teachers 51 (PGT 11, TGT 14, PRT 18); Teachers-section ratio 1.5; Special educator 1; Counsellor and wellness teacher 1.

**Result Class X** and **Result Class XII** tables (Year / Registered / Passed / Pass % / Remarks): 3 rows each, **every cell blank**.

**E: School Infrastructure**
Total campus area 6162 sq m; Classrooms 34 & 46.8 sq m; Laboratories incl. computer labs 5 & 46.8 sq m; Internet facility Y; Girls toilets 4; Boys toilets 4; YouTube inspection video: https://www.youtube.com/watch?v=1h2IAnjpyxU

**F: Teacher Details (53 rows — name, designation, qualification as printed)**

| # | Name | Designation | Qualification |
|---|---|---|---|
| 1 | Minakshi Dhiman | PRINCIPAL | MA, BEd |
| 2 | ANIL SHARMA | PGT | B.Ed |
| 3 | Sanjeev Kumar | PGT | M.Sc |
| 4 | Satendra Singh | PGT | B.Sc |
| 5 | Ankit Kumar | PGT | B.Sc |
| 6 | Ankur Kumar | PGT | B.Sc |
| 7 | Deepak Kumar | TGT | B.Sc |
| 8 | Prerna Sharma | TGT | B.A |
| 9 | Vikas Kumar | TGT | B.Sc |
| 10 | Shivani Sharma | TGT | B.Sc |
| 11 | Abhishek Kumar | TGT | B.Sc |
| 12 | Shubham Pal | TGT | B.Sc |
| 13 | Mohd. Faizan | TGT | B.Sc |
| 14 | SACHIN KUMAR | TGT | B.Sc |
| 15 | Abhay Pratap | PRT | B.Sc |
| 16 | Vishant Kumar | PRT | B.Sc |
| 17 | Nandani | PRT | B.Sc |
| 18 | Harsh Tyagi | PRT | B.Sc |
| 19 | Akshay Kumar | PRT | B.Sc |
| 20 | Anjali Saini | PRT | B.Sc |
| 21 | Piyush Kumar | PRT | B.Sc |
| 22 | Anshul Sharma | PRT | B.Sc |
| 23 | Aastha | PRT | B.Sc |
| 24 | Komal | PRT | B.Sc |
| 25 | Akshit Kumar | PRT | B.Sc |
| 26 | Arpit Sharma | PRT | B.Sc |
| 27 | Akansha Sharma | NTT | B.Sc |
| 28 | Tanu | NTT | B.Sc |
| 29 | Shrishti | NTT | B.Sc |
| 30 | Vanshika | NTT | B.Sc |
| 31 | Neha | NTT | 12 |
| 32 | Manisha | NTT | 12 |
| 33 | Ankit Kumar Poswal | PGT | B.Ed |
| 34 | Kunal Raghuvanshi | TGT | 12 |
| 35 | Mohd.Shahrukh | TGT | 12 |
| 36 | Prerna Bedla | NTT | 12 |
| 37 | Sonia | PRT | 12 |
| 38 | Meenakshi | PRT | 12 |
| 39 | Komal tyagi | PRT | 12 |
| 40 | Vibhanshu Tyagi | PRT | 12 |
| 41 | Simran | PRT | 12 |
| 42 | Ankit | PRT | 12 |
| 43 | Kavita Sharma | PRT | 12 |
| 44 | Bharti devi | PGT | 12 |
| 45 | Bhuvneshwari | PRT | 12 |
| 46 | Radhika | NTT | 12 |
| 47 | Chhaya Malik | TGT | B.A. |
| 48 | Pintu Kumar | NTT | 12 |
| 49 | Sonu | TGT | 12 |
| 50 | Muskan Aneja | TGT | B.com |
| 51 | Ritika Tyagi | PGT | M.Sc |
| 52 | sachin kumar | PGT | MA |
| 53 | Shubham Tyagi | VICE PRINCIPAL | B.com |

### B. Mandatory Public Disclosure 2024 (SARAS 5.0) — 4 pages
File: wp-content/uploads/2024/06/MPD.pdf — header timestamp 6/27/24, 12:13 PM.

**A: General Information** — Name M S D PUBLIC SCHOOL; Affiliation No. **blank**; School Code **blank**; Address Muzaffarnagar Saharanpur Road, Sidki, Saharanpur, Saharanpur, Uttar Pradesh-247551; Principal Mrs MINAKSHI DHIMAN (MA, B.Ed); Email msdpschool@hotmail.com; Contact 8439359002.

**B: Documents and Information** [heading misspelt "DOCUMETNS" in the document] (links under wp-content/uploads/2024/06/)
1. Affiliation/upgradation letter — only the homepage URL (no document)
2. Trust registration — TRUST.pdf
3. NOC — NOC.pdf
4. RTE recognition — BSA.pdf
5. Building safety — NBC.pdf
6. Fire safety — FIRE.pdf
7. DEO/self-certification — SELF.pdf
8. Water/health/sanitation — WATER.pdf
Same self-attestation note as the 2026 document.

**C: Result and Academics** — Fee structure FEE.pdf; Annual academic calender [sic] CALENDAR.pdf; SMC list SMC.pdf; PTA list PTA.pdf; Last three-year board result RESULT.pdf (all 2024/06/).

**D: Staff (Teaching)** — Principal Mrs MINAKSHI DHIMAN (MA, B.Ed); Total teachers 23; PGT 01; TGT 05; PRT 16; Teachers-section ratio 1.5; Special educator 01; Counsellor and wellness teacher 01.

**Result Class X / XII** — 1 row each, **every cell blank**.

**E: School Infrastructure** — Campus 6162.38 sq m; Classrooms 15 & 47; Laboratories 6 & 56; Internet YES; Girls toilets 08; Boys toilets 10; YouTube inspection link — only the homepage URL.

The individual certificate PDFs linked inside both disclosure documents (affiliation letter, trust deed, NOC, BSA/RTE, building safety, fire, self-certification, water, fee structure, academic calendar, SMC list, PTA list, result) are inventoried by URL above but were not separately opened or extracted.

## Empty, placeholder and broken — summary

- **Empty body pages:** Math Lab, Music Room, Sports Activities, Curriculum, Exam Schedule, Staff, School Life; We Are Hiring! post; Events listing has no events.
- **Dead "#" links:** all dropdown parent items, social icons, homepage tiles / Apply Now / Read More / SEE ALL, footer Brochure and address/phone/email links, GET BROCHURE button.
- **TC page** "DOWNLOAD HERE" button has no link at all.
- **Unedited theme demo content:** Sample Page, Home Alt, Academics + its 6 subpages, Gallery Icon/Alt, Accreditation, Map and Directions, Faculty and Staff, After School, Art, Athletics, School Fee, School Menu, and the template text inside About Us / Vision and mission / Principal's message / At a glance / History.
- **Duplicate pages:** /about/ vs /about-us/; /principal/ vs /about-us/principals-message/; /contact-us/ vs /contact/; three gallery pages.
- **Board result tables blank** in both disclosure PDFs; 2026 "last three-year result" link blank.

## Discrepancies worth verifying before reuse

- PIN code: 251311 (Contact page) vs 247551 (both disclosure PDFs).
- Email: msdpschool@hotmail.com (site, 2024 PDF) vs msdpskool@gmail.com (2026 PDF).
- Timings: homepage working hours Mon–Fri 9:00–3:00, Sat 9:00–12:00 vs Admission page school timings (Classes I–VIII 7:20–1:20 summer, 7:50–1:50 winter) and visiting/office hours.
- Staff strength: 51 teachers (2026) vs 23 (2024); classrooms 34 (2026) vs 15 (2024); toilets 4+4 (2026) vs 08+10 (2024).
- Principal/manager names appear only in PDFs, not on their message pages.
- "Result rate 100%" (homepage tile) vs blank board-result tables in both disclosure PDFs.

## Full URL index (55 checked)

1. http://msdpublicschoolsidki.in/ — Homepage
2. http://msdpublicschoolsidki.in/about/ — ABOUT
3. http://msdpublicschoolsidki.in/principal/ — PRINCIPAL
4. http://msdpublicschoolsidki.in/manager/ — MANAGER
5. http://msdpublicschoolsidki.in/about-us/admission/ — ADMISSION
6. http://msdpublicschoolsidki.in/school-rules/ — SCHOOL RULES
7. http://msdpublicschoolsidki.in/infrastructure/ — Infrastructure
8. http://msdpublicschoolsidki.in/science-labs/ — Science Labs
9. http://msdpublicschoolsidki.in/computer-lab/ — Computer Lab
10. http://msdpublicschoolsidki.in/math-lab/ — Math Lab (empty)
11. http://msdpublicschoolsidki.in/library/ — Library
12. http://msdpublicschoolsidki.in/music-room/ — Music Room (empty)
13. http://msdpublicschoolsidki.in/sports-activities/ — Sports Activities (empty)
14. http://msdpublicschoolsidki.in/school-life/transport/ — Transport
15. http://msdpublicschoolsidki.in/news/ — News
16. http://msdpublicschoolsidki.in/events — Upcoming Events (empty)
17. http://msdpublicschoolsidki.in/curriculum/ — Curriculum (empty)
18. http://msdpublicschoolsidki.in/exam-schedule/ — Exam Schedule (empty)
19. http://msdpublicschoolsidki.in/staff/ — Staff (empty)
20. http://msdpublicschoolsidki.in/gallery/ — Gallery (41 images)
21. http://msdpublicschoolsidki.in/tc/ — TC (dead download button)
22. http://msdpublicschoolsidki.in/mandatory-public-disclosure/ — Mandatory Public Disclosure
23. http://msdpublicschoolsidki.in/contact-us/ — CONTACT US
24. http://msdpublicschoolsidki.in/admission-2024-25/ — ADMISSION 2025/26 post
25. http://msdpublicschoolsidki.in/430-2/ — We Are Hiring! post (empty)
26. http://msdpublicschoolsidki.in/category/admission/ — Admission category
27. http://msdpublicschoolsidki.in/category/uncategorized/ — Uncategorized category
28. http://msdpublicschoolsidki.in/author/admin/ — Author archive
29. http://msdpublicschoolsidki.in/about-us/ — About Us (template text)
30. http://msdpublicschoolsidki.in/about-us/at-a-glance/ — At a glance
31. http://msdpublicschoolsidki.in/about-us/faculty-and-staff/ — Faculty and staff (placeholder)
32. http://msdpublicschoolsidki.in/about-us/vision-and-mission/ — Vision and mission
33. http://msdpublicschoolsidki.in/about-us/principals-message/ — Principal's message (duplicate)
34. http://msdpublicschoolsidki.in/about-us/history/ — History
35. http://msdpublicschoolsidki.in/about-us/map-and-directions/ — Map and directions (template)
36. http://msdpublicschoolsidki.in/about-us/accreditation/ — Accreditation (template)
37. http://msdpublicschoolsidki.in/school-life/ — School life (empty)
38. http://msdpublicschoolsidki.in/school-life/after-school/ — After school (template table)
39. http://msdpublicschoolsidki.in/school-life/art/ — Art (template)
40. http://msdpublicschoolsidki.in/school-life/athletics/ — Athletics (template)
41. http://msdpublicschoolsidki.in/school-life/school-fee/ — School fee (template figures)
42. http://msdpublicschoolsidki.in/school-life/school-menu/ — School menu (template)
43. http://msdpublicschoolsidki.in/sample-page/ — Sample Page (WordPress default)
44. http://msdpublicschoolsidki.in/home-alt/ — Home Alt (demo)
45. http://msdpublicschoolsidki.in/academics/ — Academics (demo)
46. http://msdpublicschoolsidki.in/academics/single-class-alt/ — Single class alt (demo)
47. http://msdpublicschoolsidki.in/academics/single-class/ — Single class (demo)
48. http://msdpublicschoolsidki.in/academics/graduate/ — Graduate (demo)
49. http://msdpublicschoolsidki.in/academics/middle-school/ — Middle school (demo)
50. http://msdpublicschoolsidki.in/academics/elementary/ — Elementary (demo)
51. http://msdpublicschoolsidki.in/academics/preschool/ — Preschool (demo)
52. http://msdpublicschoolsidki.in/gallery-icon/ — Gallery icon (demo)
53. http://msdpublicschoolsidki.in/gallery-alt/ — Gallery alt (demo)
54. http://msdpublicschoolsidki.in/contact/ — Contact (duplicate)
55. https://msdpublicschoolsidki.in/wp-admin — Login (inaccessible: expired certificate)

Plus: robots.txt (read in full); /sitemap.xml and /wp-sitemap.xml (unreadable — HTTPS-forced, expired certificate); 404s at /about-us/pupil/, /hello-world/, /msd-public-school-2/, /page-sitemap.xml; PDFs wp-content/uploads/2026/10/MPD.pdf and wp-content/uploads/2024/06/MPD.pdf extracted in full.

## What could not be accessed

- Login page and both sitemap files — expired HTTPS certificate with HSTS, no browser bypass.
- The individual certificate PDFs linked inside the two disclosure documents — inventoried by URL, not opened.
- The admission notice image on the ADMISSION 2025/26 post and some page images — failed to load over HTTP.
- Gallery photos themselves — counted and filename-pattern noted, not individually described; no captions exist on the site.
