# MSD PUBLIC SCHOOL — V3 CREATIVE REBUILD
## Visual design and motion engineering specification

**Version:** 3.0 | **Date:** 23 December 2026 | **Audience:** AI coding agent, creative frontend engineer, QA
**Existing deployment:** https://msd-public-school-website.onrender.com/
**Content authority:** MSD_Animated_Website_Master_Handoff_v2.md, Sections 13–14 and Appendix A
**Design authority:** this V3 specification overrides V2's visual layouts, choreography and motion stack. Keep V2's content, legacy routes, disclosures, factual verification and privacy requirements.

> **Mission:** Do not reskin the existing UI. Rebuild the presentation as a cinematic editorial school website. Keep content, real navigation, data, forms and routes intact. Create an original visual identity and motion language with the ambition of the Quaker School and Avelion references, without duplicating their proprietary compositions, visuals, assets, copy or code.

## 0. Immediate instructions to the coding agent

1. Inspect the existing repository before editing. Identify framework, package manager, current page component tree, styles, motion implementation, content source, routes, deployment settings and approved assets. Do not migrate framework simply to comply with examples.
2. Save a baseline of the current home and interior pages and routes. Work on a branch or staging deployment; do not overwrite production while experimenting.
3. Read V2 for content and this file for design. Build the homepage as an original composition, using the precise blueprints here. The first milestone is the hero plus one four-scene story prototype, not all pages with generic cards.
4. Obtain approved original media. A lack of photographs is a blocker for the final immersive look, not an excuse to pass the existing logo-only presentation off as complete.
5. Implement the actual timelines and scroll progress. Use GSAP for cinematic sequence and scroll-linked elements; Motion for React (Framer Motion) for microinteractions and component transitions. Do not just install packages or apply opacity to every section.
6. Render and evaluate screenshots and recordings at the named viewport sizes and progress points. The appearance of the rendered page, not code presence, determines sign-off.
7. Preserve all functioning routes, links, forms, archive content and documents. Do not invent school facts, headings attributed to school, enrolment metrics, results, staff, admissions availability or dates.
8. Stop before production release if approved media, exact copy, disclosure PDFs, data conflicts or functional integrations are unresolved. Report explicitly what is blocked.

## 1. Current-build diagnosis — problems to eliminate

Observed on 23 Dec 2026 in a desktop browser, approximately 1333px content width:

| Actual deployed state | Required replacement | Severity |
|---|---|---|
| Navy-gradient first screen with huge heading touching the left viewport edge; logo inside a generic translucent card | Media-dominated original hero, deliberate gutters, strong editorial hierarchy, clear action | P0 |
| Homepage DOM contained three img elements, all using /logo.svg; no video elements observed | Authentic campus imagery and a poster-first cinematic opening; actual film if available | P0 |
| Welcome section largely empty, headline left and isolated long text right | Designed image-and-copy spread with intentional overlap, source copy connected to image | P1 |
| “Four chapters, one gold thread” section uses a gradient panel and repeats chapter wording | A continuous visual thread moving through four actual media scenes; one semantic copy per chapter | P0 |
| “Why choose us” conventional numbered text list with repetitive descriptions | Interactive editorial index with a preview that changes by section selection; preserve actual list | P1 |
| Campus cards: 3×2 generic rounded text boxes and repeated “Campus” label | Photo-led large asymmetrical composition, fewer repetitive elements, distinct facility imagery | P1 |
| Visible fade-in of text and individual cards during scroll, often empty/washed-out during transitions | Transform meaningfully, reveal media, stage scene changes; no opacity-zero content for long intervals | P0 |
| Standard header and pill CTA; excessive wrapping at desktop width | Compact, high-contrast action header, structured mega-menu, real accessible controls | P1 |

**Not a failure:** school name, navy/gold identity, serif typography, reorganized content, usable admission and document links. Retain useful functionality and strengthen the art direction.

**Acceptance distinction:** The reference websites' exact animation implementations are unknown. The geometry, timing, eases and code below are an original specification, not measured or reproduced source code. There is no requirement to become visually indistinguishable from the references.

## 2. Creative concept: “The Learning Line”

A single gold page-edge line becomes the visual connective tissue: it begins as an elegant opening-book gesture, expands into a photographic aperture, traces a path through the school's story, articulates the chapter progression, and becomes a quiet underline under the admissions invitation.

This is not a school brochure decorated with effects. It is a deliberate editorial sequence with real school life as the subject. Use the school's existing approved name, crest and motto if verified. The metaphor is visual direction, not new claims about MSD.

**Three indispensable qualities**
- **Humanity:** real students, teachers, learning spaces and grounds, where permission is confirmed.
- **Scale:** memorable large imagery and typographic rhythm, with carefully framed negative space.
- **Continuity:** scroll position changes the composition; sections feel connected rather than unrelated blocks.

Never reproduce another school's logo, photos, video, wording, specific hero layout, or Avelion's helix and product renders.

### 2.1 Visual tokens (default implementation values)

| Token | Value | Purpose |
|---|---|---|
| Ink | #081B2A | Deep editorial backgrounds |
| Navy | #102A42 | Header, dark chapter stage |
| Navy soft | #213B51 | Secondary surfaces |
| Paper | #F6F1E5 | Main cream editorial canvas |
| Pale paper | #FFFDF6 | Quiet body text backgrounds |
| Gold | #D89A15 | Accent stroke, interactive highlights |
| Gold light | #F3C45C | Accent on dark backgrounds |
| Text | #11283A | Main dark text |
| Muted | #4D5F6E | Secondary type |
| On dark | #FCF8EF | Body and heading |
| Rule | #C9C1B3 | Thin editorial separation |
| Focus | #2166AB / #F3C45C | Visible focus on light/dark |

Gold is not a default body-text color. Use dark text on gold buttons. Contrast-test actual composites over photos.

**Typography:** Fraunces or an approved locally hosted editorial serif (display 400–600); Manrope or approved clean sans (body 400–600). The crest is an approved asset; no redesign without school approval. Use at most two font families; use variable font files where available. Avoid weight 700 for every heading. No ubiquitous uppercase kicker above every block; labels are used only when helpful.

```css
:root {
  --ink: #081b2a; --navy: #102a42; --paper: #f6f1e5;
  --pale: #fffdf6; --gold: #d89a15; --gold-light: #f3c45c;
  --text: #11283a; --muted: #4d5f6e; --rule: #c9c1b3;
  --gutter: clamp(20px, 4.45vw, 80px);
  --container: 1560px;
  --section: clamp(76px, 8.8vw, 144px);
  --display: clamp(54px, 8vw, 132px);
  --h2: clamp(40px, 5.5vw, 82px);
  --h3: clamp(23px, 2.5vw, 36px);
  --body: clamp(16px, 1.22vw, 19px);
}
```

Typography must scale with container and actual title length. At 1440px hero heading target 100–112px with 0.95–1.0 line height, letter spacing -0.035em. Body max 58–72 characters. Editorial titles often use 2 lines. Uppercase navigational labels 13–14px; never smaller for important actions.

### 2.2 Layout system and framing

- Desktop 1440px: 64px gutter, 1312px inner width; 12-column CSS grid; 24px gap. Desktop max 1560px; intentionally fullbleed media may exceed reading grid.
- At 1920px: 80px gutters, content centered to max width; do not stretch prose.
- Tablet 768–1023px: 8-column, 28–36px gutter, 18px gap.
- Mobile 320–767px: 4-column, 18–24px gutter, 12px gap.
- Normal home section top/bottom space 100–136px desktop; 56–76px mobile. Do not use 100vh merely to manufacture whitespace. Only hero and story need scene-driven height.
- **Radius discipline:** most media edges are sharp or 8px; occasional 18px feature frame. Buttons may be pill or softly rectangular. No 16/24px rounded rectangle surrounding every heading.
- Real imagery and large text deserve space. At least 55% of the initial desktop viewport should be occupied by non-logo media in the approved-media version.
- Header alignment and text gutters must agree. Nothing may touch or bleed outside the viewport unintentionally.
- Each major section should use a different spatial rhythm: cinematic frame, editorial collage, sticky stage, interactive list, asymmetrical image matrix, portraits/text, news ledger, closing invitation.

## 3. Visual reference frames — desktop and mobile

These diagrammatic boards are original design instructions. Coordinates are approximate at 1440×900; responsive CSS must respect actual viewport and content, not absolute screenshot scaling. Media blocks mean approved MSD photos/footage, not reference-site assets.

### Frame H0 — settled desktop opening at 1440×900

```
x=0                                                           x=1440
┌──────────────────────────────────────────────────────────────────┐
│ [crest + school]  About  Information  Campus  Academics  CBSE     │ y0–84
│                                                     Admission ↗  │
├──────────────────────────────────────────────────────────────────┤
│    64px   ┌───────────────────────────────────────────────────┐   │
│           │              APPROVED CAMPUS FILM / POSTER        │   │
│           │       image focal point at right, keep clear      │   │
│           │                                                   │   │
│           │                                           ┌───┐   │   │
│           │                                           │ 2 │   │   │
│ CBSE      │                                           └───┘   │   │
│ M.S.D.    │                                                   │   │
│ Public School                                                 │   │
│ [location]                                                    │   │
│ [Admission →]  [About the School]                             │   │
│           └───────────────────────────────────────────────────┘   │
│                    ↓ Explore               [Pause/Play]           │ y820–900
└──────────────────────────────────────────────────────────────────┘
```

Use a cream or deep ink frame depending on image contrast; default deep ink. Hero content occupies left lower third with a sufficiently opaque localized scrim. The approved photograph starts at x64 y104, ends x1376 y800; min 696px tall at this viewport, width 1312px. Use object-fit cover and art-directed focal points. The still image overlay (marked 2) is optional: roughly 180×132 at right, positioned where it does not obscure subject or CTA. It may exit before settled state if visual crowding occurs. The headline may intentionally overlap the image edge visually by up to 20px, but never the viewport or other UI.

Header is 80–84px, z-index 50, above cinema. Crest 42–48px with name beside it. No massive logo card in first screen. Header text/nav should fit one line at >=1440; at narrower desktop simplify to "Documents" and move less-used items into a structured menu, or collapse responsibly. H1 is semantic and visible from first meaningful paint; do not create duplicate screen-reader text from animation spans.

### Frame H0-mobile — 390×844

```
┌─────────────────────────────────┐
│ crest    M.S.D.           Menu  │ 64px
├─────────────────────────────────┤
│  20  ┌─────────────────────┐ 20 │
│      │   APPROVED PORTRAIT │    │
│      │   CAMPUS POSTER     │    │ 360–430px
│      │                     │    │
│      └─────────────────────┘    │
│  M.S.D.                         │
│  Public School                  │ 48–56px display
│  Sidki, Saharanpur, U.P.         │
│  [Admission →] [About]          │ 48px targets
│  Explore ↓     [Pause]          │
└─────────────────────────────────┘
```

Use genuine art-directed portrait crop; no desktop clip scaled down. Header remains immediately usable. No overlapping right still if it interferes. CTA may wrap to two lines or stack at <=360px. The intro is shorter and simpler; content flow remains normal. Avoid giant hero with hidden CTA.

### Frame H1 — Welcome / Aims (desktop)

```
┌──────────────────────────────────────────────────────────────────┐
│  ┌────────────────────┐         Aims                             │
│  │ approved classroom │         [source introduction]            │
│  │  portrait 5×6      │         [About link →]                    │
│  │                    │                                          │
│  └────────────────────┘  ┌───────────────┐                       │
│          gold line        │ second crop   │                       │
│                           └───────────────┘                       │
└──────────────────────────────────────────────────────────────────┘
```

Main visual occupies columns 1–6 (approx 620px), copy columns 8–12 (approx 510px), secondary photo overlaps at +80px down and +35px right only if available. At 1440px target main image approx 600×510; secondary 240×180. Image subject matters more than visual overlap. Use solid background; no repetitive box stack. Mobile: image → title → source copy → link; secondary image optionally small below.

### Frame H2 — Story stage, desktop

```
┌──────────────────────────────────────────────────────────────────┐
│             Vision, Mission & Learning                          │
│ ┌──────────────────────────────────────┐ ┌─────────────────────┐ │
│ │                                      │ │ Chapter actual title│ │
│ │ APPROVED PHOTO OR FILM STILL         │ │ source passage      │ │
│ │ gold path moves through frame        │ │ explore relevant →  │ │
│ │ edge and aperture                    │ │                     │ │
│ │                                      │ │ chapter progress     │ │
│ └──────────────────────────────────────┘ └─────────────────────┘ │
│  4 selectable real chapter labels; active one indicated           │
└──────────────────────────────────────────────────────────────────┘
```

7 columns media, 5 columns scrolling text; scene canvas roughly 760×610 at desktop. Scroll chapter text actually changes as user progresses. The media stage sticks under header and releases naturally; chapter text is in document flow. Do not render a duplicate active title and paragraph within an irrelevant gradient rectangle. Accessible active chapter navigation uses the real labels below with links, not decoration.

### Frame H3 — Programmes

Large left image changing when a right editorial index row is hovered, focused, or clicked; selected row expands its source-approved description if present. All items keyboard reachable. No numbered faux rankings.

```
┌──────────────────────────────────────────────────────────────────┐
│ Why choose us                                                    │
│ ┌─────────────────────────┐   Curriculum & instruction         → │
│ │ Relevant approved photo │   ───────────────────────────────── │
│ │ preview                 │   Student support services         → │
│ │                         │   Human resources                  → │
│ │                         │   Early childhood center           → │
│ │                         │   Auditorium with stage            → │
│ └─────────────────────────┘   M.S.D. middle school              → │
└──────────────────────────────────────────────────────────────────┘
```

At 1440px image 6/12, index 6/12. Use static school-approved category label if source has no explanatory text; no new filler paragraphs implying unverified services. On mobile use vertical list with an image and accessible selected/expanded item; remove hover dependence.

### Frame H4 — Campus

```
┌──────────────────────────────────────────────────────────────────┐
│ Places that teach                       [Explore campus]        │
│ ┌──────────────────────────────┐  ┌─────────────────────────┐   │
│ │ Infrastructure: landscape    │  │ Science Labs: tall      │   │
│ │ [photo + bottom caption]     │  │ [photo + caption]       │   │
│ └──────────────────────────────┘  │                         │   │
│ ┌────────────────┐ ┌──────────┐  └─────────────────────────┘   │
│ │ Library        │ │ Computer │  ┌─────────────────────────┐   │
│ │ photo          │ │ Lab photo│  │ Transport / gallery*    │   │
│ └────────────────┘ └──────────┘  └─────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

Use real media for every displayed photo tile. Desktop arrangement examples: Infrastructure spans 7 cols; Science spans 5 cols and two rows' visual height; Library spans 4, Computer Lab spans 3; Transport spans 5 below Science. Use CSS grid with intentional aspect ratios, not random masonry. Maintain DOM reading order. Gallery may be a separate continuation, not a misleading campus facility. No forced filler for missing photo; a non-media link list can remain until assets arrive, but this is staging. Mobile art-directed 4/4 widths; two columns only for short readable captions.

## 4. Asset strategy — a hard dependency

### 4.1 Media acquisition checklist

The V2 inventory found 41 gallery links and 184 media-library image entries, but image bytes and contents were not available in our research. Existing deployed homepage showed only school logo images. This is why the earlier design degraded into text. Do not invent assets or misrepresent other schools.

| Asset ID | Needed media | Preferred dimensions / length | Use |
|---|---|---|---|
| hero-campus-wide | Real MSD campus or authentic school-life film poster | >=1600×900; approved focal crop | Hero initial and settled |
| hero-campus-portrait | Real portrait/crop alternative | >=900×1200 | Mobile hero |
| hero-film | Approved calm film of campus day; muted loop | 8–12s, 1080p or 720p based on quality | Desktop hero optional; fallback poster mandatory |
| opening-still-a/b | Two distinct approved candid or architectural stills | >=1200px wide | Opening sequence supporting image |
| welcome-primary | Real approved human-centered campus image | landscape or 4:5 | Welcome spread |
| welcome-secondary | Distinct approved detail photograph | 4:3 | Collage supporting media |
| story-vision | Real approved campus life/learning photo | 4:3 or 5:4 | Story stage 1 |
| story-science | Genuine school lab photograph | 4:3 or 5:4 | Stage 2 |
| story-library | Genuine library photograph | 4:3 or 5:4 | Stage 3 |
| story-advantage | Real approved learning/activity image | 4:3 or 5:4 | Stage 4 |
| facility-infra/science/library/computer/transport | Approved corresponding real photographs | 1200–1800px | Campus matrix |
| principal/manager | Approved identity and portraits if provided | 4:5 | Leadership |
| gallery-[id] | Approved subset of actual 41 gallery photos | archival originals + derivatives | Gallery |
| school-tour | Actual verified official school tour URL/video | user-initiated | Tour section |
| crest | Actual supplied logo, crisp/light/dark safe version | original PNG/SVG permission | Header/footer |

Check the existing project first. Obtain authorized original media archive from the school, including captions/consent, then generate optimized derivatives. Do not scrape private images, bypass TLS restrictions, infer student identities or publish every media-library item. Do not use AI-generated children or unrelated school photos as purported MSD. Generic artwork may serve only as clearly marked non-production mockup, never proof of real campus activities.

**File organization**
```
public/media/msd/
  hero/hero-wide.avif
  hero/hero-mobile.webp
  hero/hero-loop.mp4
  hero/still-a.webp
  hero/still-b.webp
  story/vision.webp
  story/science.webp
  story/library.webp
  story/advantage.webp
  facilities/...
  gallery/...
  leadership/...
  brand/...
content/asset-manifest.json
```

Example manifest item:
```json
{
  "id": "story-science",
  "status": "missing",
  "file": null,
  "source": null,
  "approved": false,
  "consentConfirmed": false,
  "focalPoint": [0.5, 0.5],
  "alt": null,
  "variants": []
}
```

No production media link from a missing manifest item. Verify bytes, alt, copyright/permission, school review, actual subject, and source date. Use local assets/CDN approved by the school. Use approved stills if no video; poster-only hero can pass visual acceptance if genuinely cinematic and media-rich. Do not let an oversized video destroy loading time.

### 4.2 Honest staging fallback

If all media is missing, build a designed **abstract paper-and-gold sequence**: large book-like layered ivory planes, curved gold tracer, sparse typography, real crest small. It should demonstrate intended motion and be clearly marked staging in developer/QA records, not with fake school photo. No logo-only info card, gradient placeholders as final scene, or unapproved images. Final visual gate remains blocked until enough approved media is available. If a specific facility photo is unavailable, make its link a plain editorial text item rather than an anonymous duplicate tile.

## 5. Hero opening sequence — production-grade choreography

The visual mechanics are intentionally distinct from Quaker's central-photo opening. Use a book/page-edge motif and an asymmetric photo aperture.

### 5.1 Layers and exact timeline

Use one hero scene with independent wrappers:
1. Authenticated school header (always present and usable).
2. Base ink stage.
3. Main approved media poster and optional video occupying settled final geometry from first layout.
4. Decorative cropped ivory/gold aperture masks (no input interception) and two smaller stills.
5. Headline, location, approved motto, admission/about actions, visible pause/play when video available.
6. Decorative line and clear scroll cue.

Desktop choreography target 1.70 seconds on a first visit; this is the maximum nominal transfer from opening to settled state, not an artificial blocking splash. User should be able to navigate or scroll immediately. Primary media/heading/CTA must not wait for network/video.

| Timeline | Keyframe | Transform / parameters | Owner |
|---|---|---|---|
| 0ms | First paint | Final layout reserved, poster displayed, H1 and CTA readable; mask decorative only | SSR/CSS |
| 60–420ms | Gold page edge draws | scaleY .05 → 1, transform-origin bottom, ease power3.out | GSAP |
| 100–650ms | Supporting photos fan out | x:-40/45 → 0, y:26 → 0, slight rotation -3/3 → 0, opacity .55→1, stagger .08 | GSAP |
| 220–1050ms | Main image aperture opens | clip-path inset(9% 36% 11% 18%) → inset(0 0 0 0), ease power3.inOut | GSAP |
| 420–1100ms | Media pushes forward | nested image scale 1.08 → 1.0, y 8 → 0 | GSAP |
| 740–1330ms | Supporting images recede or settle | x ±22, scale .92, exit to opacity 0 only if decorative or settle in intentional inset | GSAP |
| 830–1400ms | H1 baseline alignment | y 24→0 and subtle line-mask sweep; text already readable. Do not fully hide H1 | GSAP |
| 1200–1630ms | Gold cue / CTA refinement | y 8→0 on decorative arrow; button text remains usable | GSAP |
| after poster + video ready | Video crossfade | opacity 0→1 over 350ms; muted; no network-block | CSS/GSAP local ownership |
| first 0–350px scroll | Frame-to-welcome | image drift ≤30px, media scales 1→.985, line extends towards next section | ScrollTrigger |

No repeated full intro on every homepage visit. Use session flag with graceful handling, e.g. if browser storage unavailable proceed calmly. On back navigation, skip intro. Skip control is focusable; skip or scroll/focus interaction finishes timeline immediately. A no-JS visitor sees the full content and poster; no page starts in globally hidden state. Avoid fullscreen loader and artificial percentage bars.

Mobile length <=900ms, no two-picture fan if it would crowd viewport; main frame mask from a shallower crop and single line. Skip on reduced motion, low-power mode, decoded poster unavailable or user preference. User's first scroll must never be trapped.

### 5.2 Motion skeleton (React/TypeScript, adapt to actual project)

Illustrative implementation pattern, not a drop-in complete app. CSS owns layout; GSAP owns motion wrappers. If using Next.js, client-only motion component may wrap server-rendered content. Use installed package names/versions compatible with repo. Handle Strict Mode cleanup and accessibility.

```tsx
"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";

gsap.registerPlugin(useGSAP);

export function OpeningScene({ posterReady, children }: {
  posterReady: boolean;
  children: React.ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const reduced = useReducedMotion();
  const settle = () => { tl.current?.progress(1).pause(); };

  useGSAP(() => {
    if (!posterReady || reduced || !root.current) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("msd-opening-seen") === "1";
      sessionStorage.setItem("msd-opening-seen", "1");
    } catch { /* storage unavailable: optional enhancement */ }
    if (seen) return;

    const q = gsap.utils.selector(root);
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const seq = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.current = seq;
      seq.from(q("[data-gold-edge]"), {
        scaleY: .05, duration: mobile ? .25 : .36,
        transformOrigin: "bottom"
      }, .06);
      if (!mobile) seq.from(q("[data-opening-still]"), {
        x: (i: number) => i ? 45 : -40, y: 26,
        rotate: (i: number) => i ? 3 : -3,
        opacity: .55, duration: .55, stagger: .08
      }, .10);
      seq.from(q("[data-hero-aperture]"), {
        clipPath: mobile ? "inset(4% 16% 4% 10%)" : "inset(9% 36% 11% 18%)",
        duration: mobile ? .55 : .83, ease: "power3.inOut"
      }, mobile ? .12 : .22);
      seq.from(q("[data-hero-inner]"), {
        scale: 1.08, y: 8, duration: mobile ? .50 : .68
      }, mobile ? .18 : .42);
      // H1 remains readable. Move only a masked inner title wrapper.
      seq.from(q("[data-hero-title-inner]"), {
        y: mobile ? 12 : 24, duration: mobile ? .35 : .57
      }, mobile ? .35 : .83);
      seq.from(q("[data-cue-arrow]"), {
        y: 8, duration: mobile ? .20 : .43
      }, mobile ? .65 : 1.20);
      const interrupt = () => seq.progress(1).pause();
      window.addEventListener("scroll", interrupt, { passive: true, once: true });
      root.current?.addEventListener("focusin", interrupt);
      return () => {
        window.removeEventListener("scroll", interrupt);
        root.current?.removeEventListener("focusin", interrupt);
        seq.kill();
        tl.current = null;
      };
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [posterReady, reduced], revertOnUpdate: true });

  return (
    <section ref={root} className="opening-scene" aria-label="Welcome">
      {children}
      <button type="button" className="skip-intro" onClick={settle}>
        Skip intro
      </button>
    </section>
  );
}
```

Integrate child markup with the data attributes from the example; use motion state to hide the skip control once settled if desired, never make keyboard focus disappear unexpectedly. Use React ref for poster load/decoding. Implement resize handling: if crossing mobile breakpoint mid-intro, settle before layout changes instead of replaying. Do not run optional intro after user already navigated or scroll started. If no image available, skip the media aperture and use gold/paper illustration with same semantic content; mark preview as staging, not final.

## 6. The signature scroll narrative — four chapters

This is the second most important experience after the hero; implement as a **continuous scene**, not four isolated text panels. Use approved content from V2:

1. Vision & Mission — real school mission passage, /about/.
2. Science Labs — verified source description, /science-labs/.
3. Library — verified source description, /library/.
4. M.S.D.P.S. Advantage — actual approved points, /about/.

### 6.1 Desktop spatial and interaction model

- Story section height is based on chapter count, not fixed pixels. Frame sticky top = measured header height +24px. Target scene height 68–76vh, max 760px; text chapter min-height 75–82vh. At 1440×900 each chapter approximately 640–720px, 4 chapters overall approx 2700px plus section heading.
- Left visual frame occupies seven grid columns. Right content is natural-flow column with 4 semantic H3 passages. Active visual is decorative counterpart, not copy duplication. Each chapter contains clear link and meaningful text.
- The gold thread is an original CSS/canvas path or border-edge gesture, art-directed inside the media stage. Conceptually starts as vertical line, bends into a page fold, slides across to frame next image and closes as underline. Use a small canvas only when simpler CSS cannot match the target. No generic floating particles or helix.
- Images are layered in one scene stage, with correct object-position and different crop/focal point per actual photograph. Crossfade one current and one adjacent scene; no four 4K media layers decoding simultaneously.
- The main gold line should visually connect across section boundaries in a consistent left-side alignment. Continuity > decorative complexity.
- Chapter navigation as four compact links with active state and no arbitrary decorative numbers. Progress line filled according to normalized progress; accessible label for current chapter. Native hash navigation and keyboard scrolling work; no hijacking.

### 6.2 Normalized scroll keyframes

Let p be scroll progress across the story's active travel area, 0 to 1, calculated by ScrollTrigger or measured chapter offsets (account for header/sticky release). Progress should be reversible. Text scrolling is native; only visual properties are scrubbed.

| p range | Scene | Media / line choreography |
|---|---|---|
| 0.00–0.18 | Vision | First image fully visible; scale 1.03→1; gold line rises to frame edge |
| .18–.26 | Transition 1 | Vision drifts -16px / opacity 1→0; Science enters +16px / opacity 0→1; gold fold angle changes |
| .26–.43 | Science | Science image settled; subtle crop moves within frame |
| .43–.51 | Transition 2 | Overlapping crossfade with mask expansion; gold line passes across aperture |
| .51–.68 | Library | Library photo steady, scale 1.025→1.0; quiet line alignment |
| .68–.76 | Transition 3 | Library to Advantage crossfade, line bends toward next heading |
| .76–.94 | Advantage | Last image holds, approved text accessible |
| .94–1.00 | Release | Stage line exits down, static layout flows into programme section |

The actual threshold should map precisely to the visible chapter center and active navigation state; adjust using elements after fonts/media load. Do not force p values that make text and image out of sync. UI active chapter should only change when chapter enters its trigger region, not force a rerender on every tick. If fewer assets are approved, do not fabricate scenes; staging paper design can illustrate motion but production gate requires actual approved images.

### 6.3 Markup and CSS

```tsx
<section ref={storyRoot} className="story" id="school-journey">
  <h2>Vision, Mission &amp; Learning</h2>
  <div className="story-grid" data-story-grid>
    <aside className="story-stage" aria-hidden="true">
      <div className="story-frame">
        {chapters.map((chapter, index) =>
          <div key={chapter.id} data-scene={index}
               className="story-image-layer">
            {/* approved responsive image; only first three near viewport
                need early decode; all actual assets verified */}
            <img src={chapter.image} alt="" loading={index ? "lazy" : "eager"} />
          </div>
        )}
        <div className="thread-path" data-thread />
      </div>
    </aside>
    <div className="story-text">
      {chapters.map((chapter) =>
        <article className="story-chapter" id={chapter.id}
          data-chapter key={chapter.id}>
          {/* On narrow screens render actual image here with meaningful alt;
              responsive picture renderer should avoid duplicate download. */}
          <h3>{chapter.title}</h3>
          <p>{chapter.body}</p>
          <a href={chapter.href}>Explore {chapter.title}</a>
        </article>
      )}
    </div>
  </div>
</section>
```

```css
.story-grid {
  display:grid; grid-template-columns:7fr 5fr;
  gap:clamp(24px,4vw,72px); align-items:start;
}
.story-stage {
  position:sticky; top:calc(var(--header-height, 84px) + 24px);
  height:min(70svh,760px);
}
.story-frame { position:relative; height:100%; overflow:hidden; background:var(--ink); }
.story-image-layer { position:absolute; inset:0; opacity:0; }
.story-image-layer:first-child { opacity:1; }
.story-image-layer img { width:100%; height:100%; object-fit:cover; }
.story-chapter { min-height:78svh; display:flex; flex-direction:column; justify-content:center; }
@media (max-width: 767px), (prefers-reduced-motion: reduce) {
  .story-grid { display:block; }
  .story-stage { display:none; } /* chapter content contains inline media in this mode */
  .story-chapter { min-height:0; padding-block:32px; }
}
```

Use JS enhancement class or a suitable progressive layout to show all actual per-chapter photographs when GSAP or JS is unavailable. Don't display first frame as sole visual for all chapters in a no-JS experience. Respect meaningful photo captions and don't mark essential images inaccessible.

### 6.4 ScrollTrigger implementation example

Use CSS sticky rather than double-pinning; ScrollTrigger scrubs image-layer transitions based on the actual scroll container. This pattern illustrates the coordinated master timeline. Wire decoded image readiness and chapter anchors. Use scoped context/matchMedia cleanup.

```tsx
"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useStoryChoreography(root: React.RefObject<HTMLElement | null>) {
  useGSAP(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(root);
      const layers = q("[data-scene]");
      const grid = q("[data-story-grid]")[0];
      const thread = q("[data-thread]");
      if (layers.length !== 4 || !grid) return;

      gsap.set(layers, { opacity: 0, x: 16 });
      gsap.set(layers[0], { opacity: 1, x: 0 });
      const scene = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: grid,
          start: "top top+=108",
          end: "bottom bottom",
          scrub: 0.45,
          invalidateOnRefresh: true
        }
      });
      // Explicit 0–1 timeline duration; all child times normalized.
      const clock = { p: 0 };
      scene.to(clock, { p: 1, duration: 1 }, 0);
      [0.18, 0.43, 0.68].forEach((at, i) => {
        scene.to(layers[i], { opacity: 0, x: -16, duration: .08 }, at);
        scene.fromTo(layers[i + 1], { opacity: 0, x: 16 },
          { opacity: 1, x: 0, duration: .08, immediateRender: false }, at);
      });
      scene.fromTo(thread, { scaleY: .12, transformOrigin: "top" },
        { scaleY: 1, duration: .94 }, 0);
      // Add art-directed gold fold animation using separate wrappers for edge
      // and bend, never overwrite transforms on the same image layer.
      return () => scene.kill();
    });
    return () => mm.revert();
  }, { scope: root });
}
```

Calibrate start/end based on actual header height rather than leave the example's 108px if header differs. Use ResizeObserver or measured layout + ScrollTrigger.refresh after media/fonts when necessary (debounce, no refresh per scroll). Respect native sticky constraints (avoid overflow-hidden ancestor or transform applied to sticky parent). Use normalized ranges derived from chapter geometry if actual chapter typography changes height. Under reduced motion, show each chapter with a fixed meaningful image; no scrub, no pin, no decorative large effects.

For a higher quality result, implement a **continuous gold-thread canvas** as enhancement only: 1 canvas with capped device pixel ratio (<=1.5), fixed control points in normalized coordinates, interpolate between scene-specific path control points based on scroll progress, stroke 2–3px gold with one restrained highlight. It must be aria-hidden, no pointer events, lazy-loaded and disabled offscreen or on reduced motion. Original shape language should resemble turning pages, not a copied 3D model. Canvas is not necessary to pass if CSS path produces visible, polished continuity.

## 7. Remaining home sequence — precise media and interaction design

### A. Welcome/Aims

Use original /about/ Aims and existing about link (V2 verification). Stage the copy on cream with the two photos from Frame H1. When image crosses 30% viewport, GSAP mask opens bottom-to-top over 680ms, nested image scales from 1.045 down to 1; title translates 16px, not global opacity. Gold line shifts subtly toward next story. Body must be readable instantly. One entrance only. Hover optional secondary image translates ≤8px; no distracting permanent float.

### B. Why choose us

Use actual programme list from V2. Build interactive index described in Frame H3. On pointer enter, keyboard focus or click/tap select preview using Motion AnimatePresence or crossfade. Active selected label dark with gold underline or thin border; no decorative "01–06". Use one selected info state, not fake tabs linking nowhere. If approved route exists show link; otherwise render disclosure button only if actual content exists. A fallback list preserves all labels without making inert buttons. No generated one-sentence filler.

Timing: selection crossfade 260ms, photo scale 1.035→1 over 500ms, row underline 160ms. Use image preload for selected and immediately adjacent, no simultaneous videos. On mobile focus/tap changes preview but all text/actions remain readable; no auto-scroll on selection.

### C. Campus matrix

Use original facility names and routes: Infrastructure /infrastructure/, Science Labs /science-labs/, Computer Lab /computer-lab/, Library /library/, Transport /school-life/transport/, Gallery /gallery/. Math Lab/Music/Sports without verified media and copy remain navigational links rather than fabricated showcase.

Tile image face with real title/caption over bottom scrim or paper label immediately below. On hover/focus, image scale 1→1.035; title does not move more than 4px; CTA arrow translates x4. On scroll, frame clip reveal 550ms; never hide every tile waiting for a sequential long chain. Row spacing 20–24px. Avoid repeated category labels, six identical cards or icon-only representations. Tile link has specific accessible name. Images are the visual content.

### D. Leadership — “From the desk”

Large approved Principal/Manager portraits if confirmed, otherwise original letter-style portrait-free layout with serif quote and a thin gold rule. Use original genuine message snippets and actual links /principal/, /manager/. Do not invent names/photos. Two asymmetric columns or alternating full width sections, not generic paired cards. Portrait media crop 4:5; copy max 50 characters per line for quote. Text reveal only on heading accent; body readily visible. No animated fake signatures.

### E. Gallery and tour

If approved original photos available, a horizontal desktop image ribbon can be added with native scroll and keyboard next/previous if wanted; never require dragging. Prefer accessible image mosaic plus real gallery link. No fake album names/dates; use provided captions or descriptive neutral labels. Click opens modal with Motion layout/opacity transition and complete keyboard focus management; no autoplay.
If a verified tour video is available, a large still with clear Play button launches video in accessible modal; user initiates playback/audio. Do not substitute the official inspection video for a marketing tour without labeling it correctly. Missing tour asset means omit teaser.

### F. News & events

Keep existing two historical news posts dated 20 Jan 2025 and 19 Sep 2024. Use actual metadata and archive status, no current admission claim. Editorial news listing: date left, title center, action right, thin separators; visual thumbnail only when real approved file supplied. No countdown, fake upcoming events, or fabricated subscriptions. Motion subtle 160ms hover underline and entrance on heading only.

### G. Admissions and disclosure

Closing visual invitation with real approved copy, plain heading and primary admission action. Use a dark framed image from real school exterior or warm ink/ivory paper composition if no approved image. Gold thread draws into underline, then stops. Official CBSE/School Code info reviewed against V2 and link to disclosure. No fake awards, result stats, current session status. Phone action only if verified. Footer remains clear, not cinematic at expense of legal/contact information. Ensure no repeated giant crest card.

## 8. Global interaction and interior pages

### Header
- Desktop: 76–84px high; fixed/sticky with initial transparent-on-dark only when contrast. After <=80px scroll, opaque paper with navy text and thin border. Gradient isn't necessary. Header logo and name are small enough to keep nav in one row; collapse lower priority links intentionally at 1024px.
- Dropdown menu is a structured panel with categorized actual links, not generic labels. Animate container clip/height and item y8→0 over 240–320ms. Click, Enter, Space, Escape, outside click and focus restoration. Hover only enhancement on fine pointer.
- Mobile: accessible full-height overlay with visible close (48px target); Motion AnimatePresence 280ms; stagger actual links 35ms max. Trap focus in dialog, lock background only while open, support safe areas and restore focus. Don't apply smooth-scroll engine to menu's own scrollable pane.
- Header doesn't disappear during intro or conflict with scroll story. Maintain high contrast against every stage. Active page links use aria-current.

### Interior routes — build a coherent editorial family

Do not give every route same dark banner and 3 cards. Preserve V2 routes and actual copy. Page-specific templates:

| Route / family | Layout | Motion |
|---|---|---|
| /about/ | Split editorial intro with real photo, source Vision & Mission, Aims, Advantage | Heading reveal, photo masks, stagger thematic labels; no missing text |
| /principal/, /manager/ | Authentic letter layout, portrait if approved, distinct pull quote | 450ms frame entry and rule draw; body static |
| /infrastructure/, /science-labs/, /computer-lab/, /library/, /school-life/transport/ | Image-led facility pages; 2-column content, real gallery strip if assets | Media crop/scale, 16px drift max; no invented details |
| /about-us/admission/ | Efficient policy, admission process, documents, hours, real call/contact | Accessible accordion for optional grouping only; essential copy unhidden |
| /school-rules/ | Long-form readable policy with anchored TOC and print CSS | Heading/accent only; no stagger on rules |
| /gallery/ | Photo gallery with responsive approved images, no invented categories | Accessible lightbox, optional shared layout transform |
| /news/, notice posts, /events | Actual archived posts, actual empty upcoming list | Editorial row interactions, no fake dates |
| /mandatory-public-disclosure/ | Documents and structured tables, 2024/2026 archival labeling | No pinning, no hide on scroll, real file links |
| /staff/, /math-lab/, /music-room/, /sports-activities/, /curriculum/, /exam-schedule/, /tc/ | Honest empty/verified content state from V2 | Quiet, clear, never fake content or form |
| /contact-us/ | Actual address, verified email/phone, accessible form | Form feedback only; no fake success |

Route transitions: use Motion entrance 200–320ms (y8→0, opacity .92→1), not app-wide fullscreen reveal after every link. Never wait 700ms before showing documents. Keep browser back/forward, scroll restoration and focus. Current app framework determines exact integration; don't introduce fragile App Router exit middleware or rerender root per route.

### Interaction details (Motion)
```tsx
import { motion, MotionConfig } from "motion/react";

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function FacilityLink({ href, title, children }: {
  href: string; title: string; children: React.ReactNode;
}) {
  return <motion.a href={href} aria-label={title}
    initial={false} whileHover="hover" whileFocus="hover"
    whileTap={{ scale: .99 }}
    className="facility-link">
      <span className="tile-media">
        <motion.span variants={{ hover:{ scale:1.035 } }}
          transition={{ duration:.24, ease:[.22,1,.36,1] }}>
          {children}
        </motion.span>
      </span>
      <span>{title}</span>
      <motion.span aria-hidden="true" variants={{ hover:{ x:4 } }}>→</motion.span>
    </motion.a>;
}
```
Use CSS to make nested media span a block with explicit size. Add rest variant scale 1/x0 or equivalent explicit initial state to reset on leave. Honor reduced motion even for hover (use hook when needed). CSS handles focus ring. Never place nested button inside a link. Avoid pointer-only affordances, custom cursor, magnetic button moving actual click target, and hover dependence.

## 9. Engineering stack and clear ownership

Inspect package.json/lockfile. Suggested if React is already present:
```bash
npm install gsap @gsap/react motion
# Optional only after native scroll passes visual/performance QA:
npm install lenis
```
Use pnpm/yarn if repository uses it. Pin compatible versions with existing lockfile. Confirm licenses, package API versions, runtime compatibility, deployment bundle and build. If the project already uses framer-motion, consistently select existing import path or migrate to motion/react rather than installing redundant versions.

| Mechanism | Owner | Reason |
|---|---|---|
| Hero multi-layer timeline and aperture | GSAP/useGSAP | deterministic sequencing |
| Scroll narrative and synchronized media | ScrollTrigger | scrub and normalized progress |
| Microstates, menu/modal/gallery, shared layout | Motion for React | component interaction |
| Pointer hover / focus ring / normal layout | CSS | fast simple state |
| Optional scroll easing | Lenis (one root only) | can enhance pointer wheel if proven smooth |
| Gold path motif | CSS or one canvas | original effect without heavy 3D |
| Optional WebGL | only after benchmark and visual need | do not add just to advertise 3D |

**No two owners on same transform.** Outer wrapper owns layout, GSAP wrapper owns scroll transform, inner Motion owns hover, image owns object-fit and image-only scale. A common failure is CSS hover transform overwriting GSAP translation or a Framer transition overwriting ScrollTrigger.

Native scroll is mandatory baseline. Lenis is optional, not a release blocker. If enabled use one RAF/ticker, do not create multiple scroll instances, do not hijack keyboard/touch/anchor navigation, avoid on reduced-motion and coarse pointer, clean up listener/ticker/destroy on unmount and test ScrollTrigger integration. Keep CSS sticky unaffected. Use documented integration from upstream repository; example:

```tsx
// Client-side effect structure; import Lenis and its CSS using actual stack.
useEffect(() => {
  if (!enhancedScrollAllowed) return;
  const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false });
  const update = () => ScrollTrigger.update();
  const tick = (seconds: number) => lenis.raf(seconds * 1000);
  lenis.on("scroll", update);
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    lenis.off("scroll", update);
    lenis.destroy();
  };
}, [enhancedScrollAllowed]);
```

Verify actual package API during integration; avoid globally modifying GSAP ticker lag settings unless tested. Handle anchors, menu open/close, modal scroll, resize and route restoration. If Lenis introduces jank, disable it. The cinematic stage should work with native scroll.

**Reference documentation** (official pages consulted 23 December 2026):
- GSAP React integration: https://gsap.com/resources/React/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Motion reduced-motion hook: https://motion.dev/docs/react-use-reduced-motion
- Lenis upstream: https://github.com/darkroomengineering/lenis

### File/component approach (adapt to project)

```
components/
  shell/Header.tsx, MegaMenu.tsx, MobileMenu.tsx, Footer.tsx
  home/OpeningScene.tsx, OpeningMedia.tsx, AimsEditorial.tsx
  home/StorySequence.tsx, ChapterStage.tsx, StoryChapter.tsx, GoldThread.tsx
  home/ProgrammeIndex.tsx, CampusMatrix.tsx, Leadership.tsx
  home/NewsLedger.tsx, GalleryPreview.tsx, AdmissionsClosing.tsx
  animation/AnimationProvider.tsx, useOpeningTimeline.ts
  animation/useStoryChoreography.ts, useMediaReveal.ts, useMotionPolicy.ts
  media/ApprovedImage.tsx, CampusFilm.tsx, MediaAssetProvider.tsx
styles/tokens.css, editorial.css, motion.css
content/approved-pages/...
content/asset-manifest.json
tests/e2e/motion.spec.ts, visual.spec.ts, content-parity.spec.ts
docs/visual-qa.md
```

Don't hardcode duplicate copy in visual components; source content + assets data. Content must remain server-rendered/static or accessible in HTML at first paint. SSR is preserved if existing architecture supports it. Prefer narrowly scoped client boundaries for motion. Add safe default for JS errors.

## 10. Responsive and accessible motion policy

| Environment | Hero | Story | Pointers / interactions |
|---|---|---|---|
| Desktop fine pointer, sufficient capability | Full opening timeline, actual media, optional video | Sticky 7/5 scene, scrub transitions, gold path | hover + keyboard |
| Tablet landscape | Reduced layers, shorter timeline, image/poster | Sticky only if content fits height; otherwise stacked | touch/focus |
| Mobile <=767px | Poster-first shorter mask, CTA in normal flow | Stacked chapters with actual imagery, no long sticky stage | tap + focus |
| Reduced motion | Immediate final composition, no autoplay | static text + media, no scrubbing or pinning | no scale/translation effects |
| Slow/low-power/failure | Optimized approved poster/still, no video preload | static images or simpler crossfades | native scroll |
| No JS | semantic header/links/text, poster | natural content order and actual images | links/forms work to extent backend permits |

Do not rely on device memory/Network Information API being available. Treat hints as optional, keep explicit user preference, and default conservative if runtime budget fails. Provide video pause/play, visible Skip intro, skip-to-content, native back/forward. Respect prefers-reduced-motion changes, pause auto-moving or decorative effects, stop on document hidden. No flashing, zoom of main text, or mandatory sound. Decorative thread always aria-hidden and pointer-events none. Ensure content at 200% zoom, keyboard traversal, focus contrast, visible dialogs, touch targets 44px+.

## 11. Performance requirements

- LCP poster: art-directed AVIF/WebP, reserve geometry. Goal <=250KB desktop and <=150KB mobile; one priority LCP asset. Prioritize poster not video.
- Optional hero video: start after poster meaningful paint, muted playsInline, loop only if appropriate, proper play/pause and stop offscreen; 8–12s encoded target <=4MB desktop, <=1.5MB mobile or poster-only. Never wait for video to finish buffering to reveal site.
- Scene images optimized to displayed resolution, only next scene predecoded. No multiple large full-page video elements/autoplay.
- Animate transform + opacity, clip-path only a few controlled elements; don't animate layout/blur on whole viewport each scroll tick. Prefer static contrast scrims. No full-window backdrop blur.
- One scroll timeline per coordinated scene. Avoid React state changes on every frame; MotionValues/GSAP direct transforms. Cleanup on route changes and resize. Measure on representative physical low-to-mid-range Android phone and desktop.
- Aim for LCP <=2.5s, INP <=200ms, CLS <=0.1 in eventual field metrics. Lighthouse lab tests are proxies, not promises. Set documented JS budget after inspecting baseline; lazy-import animation modules used well below fold, ensure media loading and core navigation are not delayed. Target smooth motion on desktop; automatically simplify effects if sustained jank is observed during QA. No promise of 60fps on every device.
- Test throttled CPU and slow network. Critical copy remains accessible under JS failure and asset errors. Missing asset triggers explicit manifest warning, not a broken image.
- Never use performance target as justification for replacing media-led hero with plain gradient; use still frames and optimize.

## 12. QA: prove it actually looks different

The previous version had a long specification but a weak output. V3 is not complete until the following evidence exists.

### 12.1 Required screenshot and recording suite

Capture baseline and V3 at 1440×900, 1920×1080, 1024×768, 768×1024, 390×844 and 320×700. Desktop tests include normal first visit, returning visit, narrow viewport, and reduced motion. Save screenshots and screen recording into repository's docs or provided QA artifacts. Do not use baseline screenshots as visual target.

| ID | Evidence / checkpoint | Pass criteria |
|---|---|---|
| H-00 | hero initial paint | text, nav, poster visible; no blank loader |
| H-01 | opening ~350ms | visible gold gesture / supporting media movement |
| H-02 | ~800ms | image aperture visibly expanding, no text or CTA lost |
| H-03 | ~1400ms | media composition essentially settled, title aligned |
| H-04 | settled after 1700ms | >=55% first viewport non-logo media, intentional localized scrim, clear CTA, no left-edge clipping |
| H-05 | early click/scroll during intro | no lock; timeline settles and action works |
| H-06 | missing video / slow network | approved poster still renders; no black loader |
| W-01 | welcome mid viewport | meaningful source image/typography and actual source copy |
| S-01–04 | scroll p=.10,.34,.60,.84 | actual different scene photos; visible relevant copy, thread progresses, no generic duplicate cards |
| S-05 | p=.22 and p=.72 | two scene transitions visible, no dead flicker |
| S-06 | reverse scroll, jump to chapter | relevant scene matches chapter, no forced scrolling |
| P-01 | programme selected vs focused | preview changes meaningfully, keyboard works |
| C-01 | campus section wide | real asymmetric image matrix; no six generic text boxes |
| C-02 | gallery lightbox open | selected approved image, next/prev, close, focus restored |
| M-01 | mobile hero | genuine portrait crop, readable H1, accessible admission CTA |
| M-02 | mobile story | each chapter stacked, no horizontally clipped media |
| M-03 | mobile menu | all nav reachable, close and keyboard behavior |
| R-01 | reduced motion | static fully useful page, no forced clips/pin/autoplay |
| R-02 | browser nav back/forward | no repeated blocking intro, restored scroll |
| D-01 | admissions and disclosure | all actual approved content downloadable/navigable |
| E-01 | failed asset/JS or slow network | content remains readable, honest fallback |

Use a dedicated development-only test harness or query flag (not public functional dependency) to seek animation timeline at named checkpoints. For usual screenshot comparison disable animation deterministically or wait for actual settled state, then capture. Record at least one 15–25s desktop scroll walkthrough and one 10–20s mobile scroll walkthrough. Provide actual evidence not prose claiming it works.

### 12.2 Example automated tests

Use project-standard Playwright runner (if not present add as dev dependency). Use actual route names and test IDs after implementation. This is a test outline, not a claim code was executed here.

```ts
import { test, expect } from "@playwright/test";

test("desktop hero never relies on logo-only visual", async ({ page }) => {
  await page.setViewportSize({ width:1440,height:900 });
  await page.goto("/");
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await expect(page.getByTestId("hero-admission")).toBeVisible();
  // Use explicit app state from completed real animation, no blind sleeps.
  await expect(page.getByTestId("opening-scene")).toHaveAttribute("data-settled","true");
  const poster = page.getByTestId("hero-poster");
  await expect(poster).toBeVisible();
  expect(await poster.evaluate((img: HTMLImageElement) =>
    img.complete && img.naturalWidth > 0 && !img.currentSrc.includes("logo")
  )).toBe(true);
  const bounds = await poster.boundingBox();
  expect(bounds).not.toBeNull();
  // At target settled geometry: media occupies >=55% of viewport.
  expect(bounds!.width * bounds!.height / (1440 * 900)).toBeGreaterThanOrEqual(.55);
  await expect(page).toHaveScreenshot("hero-desktop-settled.png",{animations:"disabled"});
});

test("mobile no horizontal overflow and usable nav", async ({ page }) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  expect(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth + 1
  )).toBe(true);
  await expect(page.getByTestId("hero-admission")).toBeVisible();
  await page.getByRole("button",{name:"Menu",exact:true}).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("reduced motion preserves story", async ({ page }) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await expect(page.locator("[data-chapter]")).toHaveCount(4);
  // Add a test for static images and no autoplay based on actual DOM.
  for (const chapter of await page.locator("[data-chapter]").all()) {
    await expect(chapter.getByRole("heading")).toBeVisible();
  }
});
```
Ensure the poster bounds test measures visible viewport intersection rather than just offscreen DOM area in final tests. Use a distinct explicit staging flag for missing approved media; never bypass production media assertions. Test story scroll state against actual page offset, media layer opacity and visible chapter; test route changes for stale ScrollTriggers and event listeners. Use axe/manual keyboard checks and real-device video assessment. Test actual files and links from V2 route ledger; no unsupported claims or broken links.

### 12.3 Visual pass/fail gate (not merely package or code review)

**Reject V3 if any of the following is true:**
- First screen can still be described as a navy text banner with logo card.
- First screen lacks meaningful real media when approved-media build is claimed.
- Main story is a long sequence of fade-ins or repeated active chapter labels, with no visually different stages.
- Campus again consists of same-size generic text cards.
- Content is hidden or partially blank while slowly scrolling.
- Header wraps, title touches viewport edge, text sits over a busy photo without contrast, or mobile CTA is unreachable.
- The source content or docs were removed just to improve screenshot aesthetics.
- Hero animation forces user to wait, takes over wheel input, or fails reduced-motion fallback.
- Actual school facts or files were invented, generic imagery represented as campus, or visual reference assets copied.
- Visual QA screenshots/recordings and test evidence are missing.

**Approval rubric (creative acceptance, subjective but structured)**

| Dimension | Target evidence | Weight |
|---|---|---|
| Initial visual impact | hero settled screenshot, real image quality, type placement | 25 |
| Cinematic motion craft | intro recording + story progress checkpoints | 25 |
| Editorial composition | section screenshots, differentiated compositions | 20 |
| Original visual identity | consistent gold thread, MSD-specific typography and palette | 10 |
| Responsive usability/accessibility | mobile + reduced motion tests | 10 |
| Performance and functional parity | profile and route/data checks | 10 |

A score is not self-certified by installing libraries. Owner reviews visual evidence. Aim >=85/100 after human review, and all mandatory safety, content and functionality gates pass regardless of creative score. Reference-site ambition is a goal, not an award guarantee.

## 13. Implementation milestones and handoff

### Milestone 0 — current repo audit + asset acquisition
- Record baseline route inventory, existing content source, frontend stack, media list; flag current missing assets and verification gaps.
- Preserve branch/rollback. Map V2 content rules to route; test existing real links.
- Obtain media from authorized school archive. If unavailable, produce clearly labeled abstract staging prototype and report blocker; do not silently declare final.

### Milestone 1 — hero design sprint
- Implement token system, header and hero static compositions at desktop/mobile first.
- Get screenshot approval (settled hero at 1440/390); only then implement original animated intro.
- Produce timeline recordings and pass H-00–H-06 tests. Fix title alignment and image contrast.
- Stop if first impression remains generic. Do not rush to redesign 55 routes.

### Milestone 2 — story and visual language
- Build Aims collage + four-scene sticky story, gold thread and accessible fallback.
- Show p=.10,.34,.60,.84 and crossfade/reverse-scroll recording. Obtain design approval before repeating this style elsewhere.

### Milestone 3 — homepage completion
- Programme index, campus image matrix, leadership, gallery, news and admissions, footer.
- Integrate verified source content and real media. Add Motion microinteractions. Ensure no generic duplicate grid, CTA/findability.

### Milestone 4 — interior and data fidelity
- Apply distinct route templates, exact approved paragraphs, PDFs, approved gallery and actual integrations. Preserve V2 route decisions; verify 2024/2026 disclosure files and conflicting facts.
- Do not copy a new layout to every empty route. Maintain honest empty states.
- Run content parity, redirect, form error/success, privacy and accessibility tests. Fix broken legacy URLs.

### Milestone 5 — production QA
- Run screenshot suite, motion recordings, browser/device tests and benchmark. Inspect screenshots at full size. Check reduced motion and no-JS fallback.
- Fix regressions. Review actual deploy preview with owner. Prepare release/rollback only after approval. Do not declare "Awwwards-level" without human visual evaluation.

### Required agent deliverables
1. Actual code changes in existing repository; architecture and dependencies changed only as needed. Build and run instructions.
2. Visual evidence folder: baseline and V3 screenshots, hero timeline captures, desktop/mobile recordings, story progress captures.
3. Asset manifest, missing-media list, source rights and approvals, optimized derivatives.
4. Route/content parity report derived from V2; document link status and factual review queue.
5. Accessibility, performance, device and functional test report; observed limitations.
6. Staging URL for approval, with no unsupported claims. Production release only after required gates.

## 14. Paste this directly to your coding agent

> You are the senior creative frontend engineer hired to creatively rebuild MSD Public School's existing public website. The current website is functional but visually basic: a logo-only navy hero, plain text sections, gradient chapter panels, numbered list and generic campus cards with simple fade-in animations. Do not patch those existing sections with random animation.
>
> Read MSD_Animated_Website_Master_Handoff_v2.md for content/routes and MSD_V3_Visual_Design_and_Motion_Engineering.md for the mandatory visual and engineering specification. Preserve the existing working routes, data, disclosures, verified school facts and functionality. Do not fabricate school media/content or copy reference-site designs or assets.
>
> Build a distinct, cinematic original MSD site using the navy/ivory/gold Learning Line design: actual approved school imagery or poster-first video, an asymmetric opening aperture, precise GSAP timeline, a responsive editorial welcome spread, four-scene scroll-synchronized media stage with continuous gold motif, interactive programme index, asymmetrical photo-led campus matrix, real gallery and an elegant closing admissions action. Use GSAP + ScrollTrigger for cinematic and scroll-driven motion; Motion (Framer Motion) for component interactions. Optional Lenis only after native scroll works.
>
> Follow the specified compositions, desktop/mobile dimensions, normalized scroll ranges and timelines. Do not use generic gradients in place of pictures, text-only uniform card grids or repetitive fade-in-only sequences. The initial hero should show meaningful real media across at least 55% of desktop viewport in the approved-media build. Menu, CTA, and semantic text must work immediately. Honor reduced motion, accessibility and performance.
>
> First audit the repo and approved media, implement only hero + four-scene prototype, and return actual screenshots and video of it at the requested motion checkpoints. If real media is missing, build an explicitly staging-only abstract paper/gold prototype and request the asset archive; don't claim final. Once visual sign-off is obtained, complete homepage and interiors, content parity, QA and staging. No faux school pictures, invented achievements, fake buttons, simulated interactions, or broken downloads.
>
> Evaluate your result using Section 12. If it fails the visual gate, iterate rather than merely listing features. Return actual screenshot/recording evidence, build commands, test outputs, asset inventory and missing approvals, plus staging link. Do not self-certify the design from package installation or passing unit tests alone.

## 15. Sources, decisions and limitations

- Deployed MSD homepage inspected on 23 December 2026: https://msd-public-school-website.onrender.com/. Observed screenshots and rendered DOM established logo-only media, conventional hero, gradient/text scene and basic card layouts. Not a complete source-code, backend or mobile audit.
- V2 master handoff: authoritative supplied inventory, verified identity context, route disposition and content approval queue. Keep that file with this one. This V3 adds visual requirements and does not duplicate every content paragraph.
- Quaker School reference: https://www.quakerschool.org/ — cinematic school-media opening and editorial design ambition.
- Avelion reference: https://avelion.health/ — chapter-based immersive continuity. The exact animation implementation of the references was not identified.
- Original V3 visual decisions: Learning Line motif, composition diagrams, timing, proposed tokens, GSAP/Motion split, only optional Lenis and Canvas. These are intentionally original and must be adapted to existing repo and approved media. They are not measured reference-site timings.
- Code examples are engineering patterns, not tested against the existing app (repository access not supplied). Agent must integrate with actual markup, packages and framework and run visual and functional tests.
- The actual photographs, film, fonts/asset permissions, original PDFs and exact text still require owner confirmation/export. No document by itself can create authentic school footage. The final media-led quality depends on these assets.
