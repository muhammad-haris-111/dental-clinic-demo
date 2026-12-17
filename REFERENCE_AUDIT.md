# Reference Website Audit — Dental Surgeons (Dr. Aamir Rafiq)

- **Reference URL:** `https://www.thetoothproject.co/`
- **Inspection Date:** 2026-12-15
- **Target Brand:** **Dental Surgeons** (Led by **Dr. Aamir Rafiq**)

## 1. Pages & Sitemap
- `/` — Main studio landing page (Hero, Stats Strip, Welcome Collage, 3-Card Approach, Lead Surgeon Bio & Interactive Photo Swap, 8-Card Services Grid, Team Carousel, Technology Carousel, Emergency Split Checklist, Footer)
- `/patient-guide` — Visit journey, pre-visit prep checklist, clinic & clinical-case lightbox gallery, verified review cards, interactive FAQ accordion, location & clinic hours
- `/contact-us` — Consultation booking hero + 5-field inquiry form (WhatsApp / email handoff)
- `/services/[slug]` — Reusable editorial service detail pages covering Dental Care & Clinical Aesthetics (`cosmetic-dentistry`, `orthodontics-aligners`, `restorative`, `implants-prosthodontics`, `pediatric-dentistry`, `oral-surgery`, `endodontics`, `kids-family-dentistry`, `preventive-hygiene`, `smile-makeover`)

## 2. Design Tokens (`src/styles/tokens.css`)
```css
:root {
  --ink: #0E1712;
  --ink-soft: #16241C;
  --ink-line: rgba(238, 240, 232, 0.14);
  --nav-bg: rgba(14, 23, 18, 0.94);

  --porcelain: #F5EFE6;
  --porcelain-dim: #E8DFD3;
  --paper: #F9F5F0;
  --surface-white: #FFFFFF;

  --jade: #1F4A36;
  --jade-dark: #163527;
  --jade-tint: #CFE0D2;
  --signal: #B8935A;
  --signal-dark: #96733F;
  --hero-accent: #D4C5B2;

  --text: #10201A;
  --text-dim: #4A5C51;
  --line: rgba(14, 23, 18, 0.13);

  --shadow: 0 30px 60px -25px rgba(14, 23, 18, 0.35);
  --ease: cubic-bezier(0.16, 0.84, 0.44, 1);
}
```

## 3. Typography
- Display headings (`h1–h4`): `'Fraunces', Georgia, serif` (600 weight, `-0.01em` tracking, italic 400 accent spans)
- Body copy: `'Inter', system-ui, sans-serif`
- Technical labels, eyebrows, nav items, buttons: `'IBM Plex Mono', monospace` (uppercase, `0.06em–0.14em` tracking)

## 4. User-Supplied Assets Mapped
1. `logo.jpg` — Dental Surgeons emblem (used in preloader badge, header mark, and brand identity)
2. `clinic-operatory.jpg` — Dental Surgeons operatory suite with chair & desk plaque (Hero / Welcome collage / Gallery)
3. `dr-aamir-procedure.jpg` — Dr. Aamir Rafiq performing clinical procedure (Founders/Lead Surgeon & Team)
4. `case-smile-1.jpg` — Anterior smile restoration before/after by Dr. Aamir Rafiq (Welcome / Smile Gallery / Cosmetic)
5. `case-smile-2.jpg` — Full-arch rehabilitation before/after by Dr. Aamir Rafiq (Approach / Smile Gallery / Restorative)
6. `case-smile-3.jpg` — Aesthetic smile makeover before/after by Dr. Aamir Rafiq (Approach / Smile Gallery / Veneers)

## 5. Reference Defects Resolved in This Build
- Zero `404` internal routes (all navigation, footer, and sidebar links resolve cleanly)
- Working gallery lightbox modal (interactive enlargement for clinic & clinical before/after cases)
- Single source of truth for clinic hours, address, phone, email, and WhatsApp placeholders
- Native accessible reviews cards instead of broken external iframe
- Full keyboard accessibility and `prefers-reduced-motion` support
