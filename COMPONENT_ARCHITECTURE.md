# COMPONENT_ARCHITECTURE.md

## 1. Current folder structure

```txt
aawans/
|- index.html
|- package.json
|- vite.config.js
|- public/
|  |- assets/
|     |- fonts/
|     |- images/
|        |- brand/
|        |- hero/
|        |- about/
|        |- attorneys/
|        |- cases/
|        |- testimonials/
|        |- blog/
|- src/
   |- main.jsx
   |- App.jsx
   |- index.css
   |- components/
   |  |- DesignSystemPreview.jsx
   |  |- layout/
    |     |- Navbar.jsx
    |     |- MobileMenu.jsx
    |     |- Footer.jsx

   |- config/
   |  |- motion.js
     |- data/
      |  |- about.js
      |  |- attorneys.js
      |  |- hero.js
      |  |- navigation.js
      |  |- popularCases.js
       |  |- practiceAreas.js
        |  |- testimonials.js
         |  |- newsletter.js
          |  |- blog.js
          |  |- footer.js
         |  |- whyChooseUs.js



      |- sections/
      |  |- About.jsx
      |  |- AttorneyProfiles.jsx
       |  |- Hero.jsx
        |  |- PopularCases.jsx
         |  |- Testimonials.jsx
          |  |- Newsletter.jsx
          |  |- Blog.jsx
         |  |- PracticeAreas.jsx


     |  |- WhyChooseUs.jsx


   |- styles/
      |- base.css
      |- components.css
      |- fonts.css
      |- tokens.css
```

Only `public/assets/images/brand/favicon-placeholder.svg` and `og-image-placeholder.svg` currently exist. The font directory is empty and no portrait or other section images are available.

## 2. Implemented components

| Component | File | Responsibility |
|---|---|---|
| `App` | `src/App.jsx` | Renders Navbar, Hero, Why Choose Us, About, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, then Footer in that order. |
| `Navbar` | `src/components/layout/Navbar.jsx` | Sticky brand area, planned-section links, desktop CTA, active-link state, and mobile trigger. |
| `MobileMenu` | `src/components/layout/MobileMenu.jsx` | Animated accessible drawer, focus trap, Escape handling, scroll lock, link dismissal, and mobile CTA. |
| `Hero` | `src/sections/Hero.jsx` | Two-column editorial hero, responsive CTAs, decorative background, and image-ready visual placeholder. |
| `About` | `src/sections/About.jsx` | Two-column About section with an image-ready portrait frame, clearly marked placeholder copy, pending-detail highlights, and a documented placeholder CTA. |
| `WhyChooseUs` | `src/sections/WhyChooseUs.jsx` | Compact white three-feature strip with icon-left/text-right columns, the three supplied remote PNG icons with Lucide fallbacks, staggered Motion reveal, and neutral proposed copy. |
| `PracticeAreas` | `src/sections/PracticeAreas.jsx` | Responsive 1/2/3-column draft service grid with stable card IDs, visible draft status, Lucide icons, and staggered Motion reveal. |
| `AttorneyProfiles` | `src/sections/AttorneyProfiles.jsx` | Attorney profile section with a data-driven 1/2/3-column grid, balanced single-profile layout, draft disclosure, image-ready portrait frame, and staggered Motion reveal. |
| `PopularCases` | `src/sections/PopularCases.jsx` | Popular Cases section with a data-driven 1/2/3-column grid, balanced single-case layout, confidentiality note, draft disclosure, image-ready case visual, approved-only metadata rendering, and staggered Motion reveal. |
| `Testimonials` | `src/sections/Testimonials.jsx` | Accessible testimonial carousel with a centered quote card, draft disclosure, image-ready client visual, approved-only metadata rendering, keyboard arrows, dots, previous/next controls, hover/focus pause, reduced-motion handling, and optional autoplay for approved multi-item data. |
| `Newsletter` | `src/sections/Newsletter.jsx` | Frontend-only email form with controlled state, trimmed required/format validation, accessible error and honest valid feedback, no storage or API calls, reserved feedback space, reduced-motion-aware Motion transitions, and responsive two-column card layout. |
| `Blog` | `src/sections/Blog.jsx` | Editorial article section with a draft-only placeholder card, verified-only metadata, safe conditional Read More links, token-based visual placeholder, accessible semantic cards, reduced-motion-aware Motion reveal/hover, and a grid ready for approved articles. |
| `Footer` | `src/components/layout/Footer.jsx` | Dark editorial site footer with reused brand data, verified-only section links, reused practice-area labels, omitted unverified contact/social/legal content, safe conditional external-link handling, dynamic copyright year, responsive columns, and reduced-motion-aware Motion reveals. |
| `DesignSystemPreview` | `src/components/DesignSystemPreview.jsx` | Retained Phase 03 verification source; no longer mounted by `App.jsx`. |

## 3. Implemented data files

| File | Exports | Notes |
|---|---|---|
| `src/data/navigation.js` | `brand`, `navigationItems`, `navigationCta` | All planned section anchors are centralized. CTA is a documented placeholder that scrolls to the Footer `id="contact"` until verified contact details are supplied. |
| `src/data/hero.js` | `heroContent` | Temporary hero copy, CTA labels, accessibility note, and visual placeholder metadata. No invented qualifications or statistics. |
| `src/data/about.js` | `aboutContent` | Temporary About narrative, pending-detail highlights, documented placeholder CTA, and image-ready visual metadata. No invented firm history or credentials. |
| `src/data/whyChooseUs.js` | `whyChooseUsContent` | Three exact feature titles/descriptions, supplied remote icon URLs, decorative alt handling, and Lucide fallback names. Copy is explicitly neutral and pending lawyer review; no invented experience, awards, memberships, outcomes, counts, or success rates. |
| `src/data/practiceAreas.js` | `practiceAreasContent` | Draft practice-area titles, plain-language descriptions, icon names, per-card status, and explicit approval notes. No verified specialization or outcome claims. |
| `src/data/attorneys.js` | `attorneyProfilesContent` | Attorney section copy, section and per-profile publication status, centralized portrait/image metadata, expertise, qualifications, links, and explicit draft/approval notes. No invented names, credentials, experience, awards, or contact details. |
| `src/data/popularCases.js` | `popularCasesContent` | Popular Cases section copy, section and per-case publication status, confidentiality/approval notes, centralized image metadata, and optional case fields. No invented cases, clients, courts, case numbers, dates, outcomes, settlements, or achievements. |
| `src/data/testimonials.js` | `testimonialsContent` | Testimonials section copy, carousel labels, section and per-testimonial publication status, confidentiality/approval notes, centralized client image metadata, optional approved-only fields, and autoplay interval. No invented clients, quotes, roles, locations, ratings, sources, dates, matter types, or confidential details. |
| `src/data/newsletter.js` | `newsletterContent` | Newsletter section copy, input label/placeholder, button labels, helper/privacy notes, empty/invalid validation messages, honest valid-submission feedback, and local validation delay. No frequency schedule, subscription guarantee, privacy policy, or invented service claims. |
| `src/data/blog.js` | `blogContent` | Blog section copy, publication status, approval/draft/image notes, labels, null section CTA, and one draft article placeholder with id, status, isPlaceholder, category, title, excerpt, null publication metadata, null Read More URL, and centralized visual metadata. No published articles, authors, dates, citations, decisions, advice, URLs, or copied article text. |
| `src/data/footer.js` | `footerContent` | Footer copy, verified section anchors, supplemental Newsletter link, practice-area link target, heading labels, availability note, null contact data, empty social arrays, and empty legal arrays. No phone number, email address, WhatsApp number, physical address, office hours, social URL, or policy destination is supplied. |

Content is intentionally centralized so approved copy, contact details, and a real portrait can replace placeholders without editing JSX.

`practiceAreasContent.publicationStatus` and every `area.status` are `"draft"`. The lawyer must review and approve all titles, descriptions, and icons before publication. No section CTA is rendered because `cta` is `null` and the current `#contact` link scrolls to the Footer placeholder destination.

`attorneyProfilesContent.publicationStatus` and the single `profile.status` are `"draft"`. The profile is explicitly marked `isPlaceholder: true`, uses pending-detail labels instead of a name or designation, and displays a visible "not a real attorney" notice. No section CTA is rendered because `cta` is `null`; the current `#contact` link remains a documented placeholder.

`popularCasesContent.publicationStatus` and the single `case.status` are `"draft"`. The case is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays a visible "not a real case" notice. Optional `court`, `year`, `caseStatus`, and `outcome` fields are omitted from the draft record, and the component only renders them for `approved` records. No section CTA is rendered because `cta` is `null` and no valid case-detail destination exists.

`testimonialsContent.publicationStatus` and the single `testimonial.status` are `"draft"`. The testimonial is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays a visible "Draft placeholder — not a real client testimonial." notice. Optional `source`, `date`, `rating`, and `caseReference` fields are `null` in the draft record and are rendered only for `approved` records. Autoplay is disabled unless every testimonial is approved and more than one testimonial exists. No section CTA is rendered because `cta` is `null` and the current `#contact` link scrolls to the Footer placeholder destination.

## 4. Shared styles and motion

- Phase 03 tokens in `src/styles/tokens.css` remain the single source for color, type, spacing, radius, shadow, and breakpoints.
- Phase 03 component classes in `src/styles/components.css` were extended with `.ds-nav-link`, `.ds-hero-media`, and `.ds-about-media`; Phase 07 added `.ds-attorney-media`; Phase 08 reuses `.ds-card`, `.ds-card__media--wide`, `.ds-card__media-inner`, and `.ds-card__body`; Phase 09 reuses `.ds-surface`, `.ds-card`, `.ds-card--soft`, `.ds-card__body`, `.ds-icon-button`, and typography/spacing utilities; Phase 10 reuses `.ds-section`, `.ds-container`, `.ds-eyebrow`, `.ds-h2`, `.ds-body`, `.ds-caption`, `.ds-surface`, `.ds-shadow-soft`, `.ds-button`, and `.ds-button--primary`; Phase 11 reuses `.ds-section`, `.ds-container`, `.ds-eyebrow`, `.ds-h2`, `.ds-h3`, `.ds-body`, `.ds-caption`, `.ds-card`, `.ds-card__media`, `.ds-card__media-inner`, `.ds-card__body`, `.ds-text-link`, `.ds-button`, and `.ds-button--primary`; Phase 12 reuses `.ds-container` plus Tailwind color, typography, spacing, border, focus, and motion utilities without new CSS.
- `src/config/motion.js` supplies durations, easing, stagger, reduced-motion values, and shared `createRevealVariants`, `createStaggerVariants`, and `createMediaRevealVariants` helpers through `motion/react`.
- No new animation library or dependency was added.

## 5. Navigation behavior

- Desktop links appear from the `xl` breakpoint (1024px); the compact menu trigger is used below it.
- Links target IDs: `#home`, `#about`, `#practice-areas`, `#attorneys`, `#popular-cases`, `#testimonials`, `#blog`, and `#contact`.
- `#home`, `#about`, `#practice-areas`, `#attorneys`, `#popular-cases`, `#testimonials`, and `#blog` now exist; `#why-choose-us` and `#newsletter` also exist although they are not navbar links. `#contact` resolves to the Footer placeholder destination.
- Footer quick links use only the verified anchors `#home`, `#about`, `#practice-areas`, `#attorneys`, `#popular-cases`, `#testimonials`, `#newsletter`, and `#blog`; `#contact` is excluded from quick links because no verified contact section or contact details exist.
- The existing "Cases" link was repointed from the unimplemented `#cases` placeholder to `#popular-cases` during Phase 08; label and navigation behavior are otherwise unchanged.
- Active state follows `window.location.hash` and uses `aria-current="location"`.
- The menu closes on Escape, overlay click, close button, link selection, or resize to desktop width.

## 6. Hero, About, and Why Choose Us asset strategy

- No suitable lawyer portrait exists in `public/assets/images`.
- `heroContent.visual.image` and `aboutContent.visual.image` are `null`, so both sections render graceful token-based placeholders with Lucide `Scale` icons.
- When an approved local image is supplied, set the matching `visual.image` to its real path and update `alt`/`imagePosition`. Existing `<img>` branches use `object-fit: cover` and aspect-ratio frames.
- Why Choose Us uses the three exact user-supplied Webflow CDN PNG URLs at source level; each icon is decorative with empty alt text, and a Lucide fallback renders if the remote image fails. No local icon asset path is invented.

## 7. Attorney asset strategy

- No approved attorney portrait exists in `public/assets/images/attorneys`.
- Every profile's `visual.image` is `null`; the section renders a token-based placeholder with a descriptive `role="img"` label and Lucide `Scale` icon.
- The shared `.ds-attorney-media` class keeps a consistent `4 / 5` portrait ratio, increasing to `5 / 6` from 1024px.
- When a local portrait is approved, set `visual.image` to its real local path, update `visual.alt`, and adjust `visual.imagePosition`. Existing `<img>` rendering uses `object-fit: cover`.

## 8. Popular Cases asset strategy

- No approved case-related local image exists in `public/assets/images/cases`.
- The single draft record has `image: null`; the section renders a token-based visual placeholder with a descriptive `role="img"` label and Lucide `FileText` icon.
- The shared `.ds-card__media--wide` class keeps a `16 / 10` visual ratio for approved case images.
- When an authorized local image is supplied, set `image` to its real path, update `imageAlt`, and adjust `imagePosition`. The real-image `<img>` branch uses `object-fit: cover` and lazy loading.

## 9. Testimonials asset strategy

- No approved client testimonial image exists in `public/assets/images/testimonials`.
- The single draft record has `image: null`; the carousel renders a round token-based client visual with a descriptive `role="img"` label and Lucide `UserRound` icon.
- When an approved local client image is supplied, set `image` to its real path, update `imageAlt`, and adjust `imagePosition`. The real-image branch uses `object-fit: cover` and lazy loading.
- No rating, review count, platform badge, or aggregate review schema is rendered unless verified data is explicitly supplied for an approved testimonial.

## 10. Newsletter form behavior

- `Newsletter.jsx` uses controlled `useState` for the email value, validation error, feedback message, and brief local validation state.
- Submission trims leading/trailing whitespace, requires a value, checks a basic email pattern, and blocks empty or invalid submissions.
- Validation feedback is shown only after blur or submit. The input has a real label, `type="email"`, `required`, `aria-invalid`, and `aria-describedby` links to helper/error/feedback text.
- Error messages use `role="alert"`; the honest valid message uses `role="status"` and `aria-live="polite"`. Feedback space is reserved with `min-h-12` to avoid layout shifts.
- A 300ms local validation delay drives a `Validating...` button label, disables the input/button, and prevents repeated submits. It is not a network request.
- The valid message is "Your email is valid. Newsletter delivery is not connected yet." The form does not send, store, or subscribe an address, and no success message claims a subscription was created.
- Motion section reveal, staggered form entrance, feedback transitions, button hover/tap, and reduced-motion branches reuse `src/config/motion.js`.

## 11. Blog publication and link behavior

- `blogContent.publicationStatus` and the single `article.status` are `"draft"`. The article is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays the visible "Draft placeholder — not a published article." notice.
- `publishedAt`, `author`, and `readMoreUrl` are `null`; publication metadata and Read More links render only for `approved` records with verified values.
- `getValidUrl()` rejects empty values, `#`, and `javascript:` URLs. No fake Read More link, invented article route, or card-level click handler is rendered.
- External URLs are rendered only when already supplied and use `target="_blank"` with `rel="noopener noreferrer"`. The current data contains no external URLs.
- No Article structured data is added because no article is approved and no required metadata is verified.
- `cta` is `null` because no valid article index or View All Articles destination exists.
- No approved article image exists in `public/assets/images/blog`; the draft card uses a token-based `role="img"` placeholder with centralized alt text. The approved-image branch uses `object-fit: cover`, centralized `objectPosition`, and lazy loading.
- Motion section reveal, staggered article entrance, card/ media hover, and Read More hover reuse `src/config/motion.js` with reduced-motion branches.

## 12. Footer content and link policy

- `Footer.jsx` uses a dark ink surface, cream text, serif brand/heading typography, restrained gold hairlines/icons, responsive gutters, and no new CSS.
- Brand identity reuses `brand.name`, `brand.descriptor`, `brand.homeHref`, and the same Lucide `Scale` mark pattern used by the Navbar; no logo image is invented.
- Quick links are derived from `navigationItems` plus the centralized Newsletter link, then filtered against `footerContent.verifiedSectionHrefs`; `#contact` is excluded from quick links because no verified contact section or contact details exist, while the Footer element carries `id="contact"` as the CTA scroll target.
- Practice-area labels are derived from `practiceAreasContent.areas`. Each label and the browse link target only `#practice-areas`; no individual practice-area pages are created.
- `footerContent.contact` is `null`, so no phone, email, WhatsApp, physical address, or office-hours content renders. The component contains conditional support for verified contact fields but supplies none by default.
- `footerContent.socialLinks` and `footerContent.legalLinks` are empty, so no Facebook, LinkedIn, Instagram, YouTube, Privacy Policy, Terms, or similar placeholder links render. Conditional rendering preserves safe `target="_blank"` and `rel="noopener noreferrer"` behavior for genuine external URLs.
- The copyright year is generated at render time with `new Date().getFullYear()`; no year is hardcoded.
- Navigation regions use labelled `nav` elements, unique heading IDs, 44px minimum link targets, visible focus outlines, decorative icon hiding, and `min-w-0`/`break-words` overflow safeguards.
- Motion column reveals reuse `createRevealVariants` and `createStaggerVariants` with `useReducedMotion()`; reduced motion uses zero duration and zero distance.

## 13. Planned components for later phases

These are intentionally not implemented:

| Component | Future responsibility |
|---|---|
| `Layout.jsx` / `SkipLink.jsx` | A full page-shell abstraction remains intentionally unimplemented; the source-level skip link now lives inline in `App.jsx`. |
| `Reveal.jsx`, `ImageFrame.jsx`, `Button.jsx`, `SectionHeading.jsx` | Shared primitives for remaining sections. |

## 14. Routing decision

- No React Router is installed or used.
- The current page is composed directly in `App.jsx`.
- Navigation uses anchor hrefs only.

## 15. Final audit status

- A final read-only audit was completed before any correction; Git status was checked and no repository was found.
- Integration order, component imports, section IDs, CTA targets, semantic structure, design-system reuse, responsive class strategy, Motion reduced-motion branches, draft-content disclosures, metadata, assets, and dependency configuration were reviewed at source level.
- Applied audit fixes: inline skip-to-content link, Footer `id="contact"` placeholder destination, `#home`/Footer scroll offsets, active `aria-current="location"` styling, conditional mobile-menu `aria-controls`, production robots metadata, and non-stale SEO description copy.
- Static duplicate-ID check found no duplicate IDs after fixes; no `href="#"`, fake contact/social/legal link, backend/storage call, console logging, debugger statement, or new dependency was found.
- `npm run build` succeeded after fixes and `npm audit --omit=dev` reported 0 production dependency vulnerabilities.
- Browser-rendered viewport, focus/keyboard, console, and screen-reader verification remain unavailable; canonical URL, raster OG image, licensed fonts, approved content/assets, and verified contact/social/policy details remain outstanding.
