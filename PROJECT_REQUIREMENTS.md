# PROJECT_REQUIREMENTS.md

## 1. Project Overview

**Project Name:** Lawyer Landing Page  
**Brand Name:** AawAns *(temporary placeholder; keep easy to change)*  
**Type:** Frontend-only, single-page marketing website  
**Objective:** Build a premium, modern, responsive lawyer/law-firm landing page inspired by the provided AawAns screenshot, with elegant visual direction, professional content structure, smooth scrolling, and restrained animations.

**Design Direction:** Warm beige/blush, white, muted gold/bronze, premium serif display type, clean sans-serif body copy, generous spacing, professional imagery, modern cards, balanced layouts.

## 2. Phase 01 Baseline

- Working directory initially contained only `aawans.webflow.io_.png`.
- No `package.json`, source files, configs, or dependencies existed.
- No framework was pre-installed.
- No git repository was detected.
- Screenshot metadata:
  - `3840 x 15152 px`, `14.28 MB`
  - Full-page capture; likely a high-DPI capture of a ~1920px-wide layout.
  - Dominant sampled colors: white `#FFFFFF`, blush/cream `#FFF0F0`, warm bronze/gold `#B09060`, pale sand `#F0F0E0`, ink `#202020`, light gray `#F0F0F0`.

**Limitation:** Exact composition, spacing, typography, and imagery could not be visually inspected in Phase 01. Written requirements plus screenshot metadata were used. Visual confirmation remains an open item.

## 3. Scope

### In Scope

- Single-page React landing page.
- Responsive layouts from `320px` upward.
- Static content from JavaScript/JSON files.
- Local fonts and local image assets.
- Navbar, Hero, Why Choose Us, About, Practice Areas, Attorneys, Popular Cases, Testimonials, Newsletter, Blog, Footer.
- Motion-based animations with reduced-motion support.
- SEO metadata and accessibility foundations.
- Direct phone, email, and WhatsApp links.

### Out of Scope

- Backend, database, admin panel, authentication, REST APIs.
- Node/Express, MongoDB, Mongoose, JWT, Cloudinary.
- Real newsletter storage or email delivery.
- Multi-page routing unless genuinely required later.
- GSAP unless a specific future animation cannot be achieved with Motion.

## 4. Functional Requirements

| ID | Area | Requirement |
|---|---|---|
| FR-01 | Navbar | Logo, anchor navigation, appointment CTA, sticky behavior, accessible mobile menu. |
| FR-02 | Hero | H1, supporting copy, primary/secondary CTAs, lawyer image, decorative background elements. |
| FR-03 | Why Choose Us | Three differentiators: Best Client Support, Experienced Lawyer, Complete Legal Solutions. |
| FR-04 | About | Lawyer/firm introduction, experience details, supporting image, credibility signals. |
| FR-05 | Practice Areas | Healthcare Law, Real Estate Law, Corporate Law, plus additional static services. |
| FR-06 | Attorneys | Profile cards with images, names, designations, short bios. |
| FR-07 | Popular Cases | Case cards with image, title, short description, optional view-case placeholder link. |
| FR-08 | Testimonials | Client quote, name, role, image; slider/carousel with prev/next and dots. |
| FR-09 | Newsletter | Email field, subscribe button, frontend validation, inline success/error feedback; no storage. |
| FR-10 | Blog | Blog cards with thumbnail, title, date, read-more links. |
| FR-11 | Footer | Logo, quick links, practice areas, contact details, social links, copyright. |
| FR-12 | Content | All editable content stored in static JS/JSON data files. |
| FR-13 | Contact | Phone/email/WhatsApp links only; no backend contact form. |
| FR-14 | Navigation | Smooth anchor scrolling to section IDs. |
| FR-15 | Feedback | Newsletter must clearly state that submissions are demo-only and not stored. |

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Performance | Target LCP `< 2.5s`, CLS `< 0.1`, INP `< 200ms` on mobile. |
| NFR-02 | Images | Local WebP/AVIF first, responsive `srcset`, lazy-load below-fold images, eager/preload hero image. |
| NFR-03 | Fonts | Local `woff2` files, `font-display: swap`, preload primary fonts once licensed assets are supplied. |
| NFR-04 | Responsive | Mobile 320px+, large phones, tablets, laptops, desktops, large desktops. |
| NFR-05 | Accessibility | Semantic HTML, one H1, logical headings, alt text, visible focus, keyboard navigation, reduced motion. |
| NFR-06 | SEO | Descriptive title, meta description, OG tags, canonical placeholder, favicon, `theme-color`, optional static JSON-LD. |
| NFR-07 | Maintainability | Reusable components, section-level composition, static data separation. |
| NFR-08 | Security | No secrets in client code; external/social links use safe `rel` attributes; no untrusted HTML rendering. |
| NFR-09 | Browser Support | Modern evergreen browsers; graceful CSS fallbacks. |
| NFR-10 | Motion | Animate `transform`/`opacity`; avoid layout-thrashing animations; respect `prefers-reduced-motion`. |

## 6. Assumptions and Open Questions

### Assumptions

- Single-page site; no React Router needed initially.
- AawAns is the intended temporary brand name.
- Placeholder names, copy, case titles, and blog posts will be used until real content is supplied.
- Professional imagery will be sourced locally; screenshot crops will not be reused as final assets without confirmation.
- Appointment CTA scrolls to contact/footer or opens a configured phone/WhatsApp link.
- Blog/case read-more links are placeholders until real detail pages exist.

### Questions

1. Confirm exact brand name, logo, tagline, and legal firm identity.
2. Provide phone number, email address, WhatsApp number, and social profile URLs.
3. Provide attorney names, designations, bios, and approved photos.
4. Provide case studies and blog post content with publication dates.
5. Confirm preferred fonts or approve the proposed local font pairing.
6. Confirm whether the section order in this brief matches the screenshot.
7. Confirm deployment target/domain for canonical and OG metadata.
8. Confirm whether real client testimonial photos are available or initials/placeholders should be used.
