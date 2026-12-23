# Content parity report — 23 December 2026 staging build

Source: `content/source-inventory.md` (55 URLs checked, 49 published pages,
2 posts, 2 disclosure PDFs) + master handoff §§13–14.

## Accounted for

- **KEEP (implemented on original URL):** `/`, `/about/`, `/principal/`,
  `/manager/`, `/about-us/admission/`, `/school-rules/`, `/infrastructure/`,
  `/science-labs/`, `/computer-lab/`, `/library/`, `/school-life/transport/`,
  `/news/`, `/gallery/`, `/mandatory-public-disclosure/`, `/contact-us/`,
  `/category/admission/`, `/category/uncategorized/`.
- **EMPTY (honest status page, original URL):** `/math-lab/`, `/music-room/`,
  `/sports-activities/`, `/curriculum/`, `/exam-schedule/`, `/staff/`,
  `/events`, `/tc/`, `/school-life/`.
- **ARCHIVE:** `/admission-2024-25/` (19 Sep 2024, notice image pending),
  `/430-2/` (20 Jan 2025, empty body).
- **REVIEW → redirect to equivalent approved content:** see `route-ledger.csv`
  (26 redirects in `next.config.ts`). No blanket redirect to home except the
  duplicate demo `/home-alt/`.
- **Disclosure:** 2026 + 2024 PDFs linked at original upload paths; HTML mirror
  of 2026 §§A–F including all 53 teacher rows as printed; blank board results
  shown as "not provided in the source disclosure".
- **Media:** crest only. 41 gallery photos + 184 media-library images not yet
  supplied as approved bytes — gallery page states this; no stock imagery used.

## Exceptions requiring school approval before production

1. Body copy was paraphrased in the source inventory; exact original wording
   (especially Admission/School Rules policy text) must be approved.
2. PIN 251311 (contact page) vs 247551 (disclosure/CBSE) — site currently shows
   the address without PIN in the footer/contact and 247551 inside disclosure.
3. Email msdpschool@hotmail.com (site) vs msdpskool@gmail.com (2026 disclosure)
   — both shown, each labelled with its source.
4. Founding/management: crest "ESTD 1999" vs inventory 2009 / M.S.D. Shiksha
   Samiti Trust vs CBSE foundation 2024 / Maa Shakumbhari Devi Educational and
   Welfare Trust — no founding claim is displayed on the site.
5. Staff counts 51 (2026) vs 53 table rows vs 23 (2024) — kept separate, dated.
6. Homepage working hours vs admission class/visiting hours — labelled separately.
7. "RESULT RATE 100%" homepage tile withheld; results blank in both disclosures.
8. Certificate PDFs linked, bytes not yet migrated/verified (see
   `document-manifest.csv`).
9. Expired TLS/HSTS on the live domain must be repaired before cutover;
   `/wp-admin` intentionally not exposed by this site.
