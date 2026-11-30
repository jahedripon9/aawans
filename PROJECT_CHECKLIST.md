# PROJECT_CHECKLIST.md

## Feature Section Implementation — Best Client Support, Awesome Lawyer & All Solutions

- [x] Mandatory inspection completed: `App.jsx`, `WhyChooseUs.jsx`, `whyChooseUs.js`, all data files, tokens, component styles, motion config, architecture, roadmap, and checklist.
- [x] Confirmed the existing WhyChooseUs section was the only feature section and reused it instead of creating a duplicate.
- [x] Three feature titles and descriptions centralized in `src/data/whyChooseUs.js` exactly as supplied.
- [x] Three exact CDN icon URLs centralized in data; each verified as HTTP 200 `image/png` at 34×34 pixels.
- [x] Icons render with decorative empty alt handling and Lucide fallbacks if a remote image fails.
- [x] Compact white feature strip implemented with icon-left/text-right alignment, no heavy cards, no large shadows, and no unnecessary borders.
- [x] Source-level responsive review completed: vertically stacked mobile layout and balanced three-column layout from 768px upward.
- [x] Existing design tokens, container, typography, spacing, and Motion helpers reused; no new dependency or CSS token added.
- [x] Semantic section label, hidden H2, H3 feature headings, and reduced-motion branches preserved.
- [x] `App.jsx` current order is Navbar, Hero, Why Choose Us, About, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, then Footer.
- [x] Existing section IDs and anchor destinations remain unchanged.
- [x] `npm run build` succeeded after implementation: `dist/index.html` 1.24 kB, `dist/assets/index-D__kAMTM.css` 42.28 kB, `dist/assets/index-HShC869k.js` 432.90 kB; built in 2.01s. Only pre-existing unresolved local font warnings remain.
- [ ] Browser-rendered screenshot, live remote-image, hover/focus, keyboard, and screen-reader verification was not performed.

## Final Audit & Integration QA

- [x] Read-only audit completed across documentation, application source, data, config, styles, metadata, public assets, and package configuration.
- [x] Git status checked; no Git repository is present in the project directory.
- [x] Integration order verified as Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, then Footer; no section is missing or duplicated.
- [x] Static duplicate-ID check found no duplicate IDs after corrections.
- [x] Internal anchors and CTAs verified; `#contact` now resolves to the footer placeholder destination without fabricated contact details.
- [x] Skip-to-content link added and targets `#main-content`.
- [x] Active navigation styling supports the existing `aria-current="location"` value.
- [x] Mobile menu `aria-controls` is emitted only while the dialog element exists.
- [x] Production robots metadata set to `index, follow`; canonical URL remains pending a verified deployment domain.
- [x] Source-level responsive, accessibility, motion, content-integrity, SEO, and design-system audit completed.
- [x] `npm run build` succeeded after audit fixes; only pre-existing unresolved local font warnings remain.
- [x] `npm audit --omit=dev` reported 0 production dependency vulnerabilities.
- [ ] Browser-rendered viewport, hover/focus, keyboard, console, and screen-reader verification was not performed because browser automation was unavailable.
- [ ] Verified fonts, canonical domain, raster OG image, approved content/assets, and real contact/social/policy data remain outstanding.

## Phase 12 — Footer Section Development

- [x] Mandatory inspection completed: requirements, design system, architecture, animation plan, roadmap, checklist, App, Navbar, MobileMenu, all implemented sections, all data files, motion config, shared CSS/tokens, assets, and available contact/social information.
- [x] Source review confirmed no Footer component or footer data existed before implementation and no duplicate functionality was added.
- [x] Footer content centralized in `src/data/footer.js`, separate from JSX.
- [x] Footer reuses `brand` and `navigationItems` from `src/data/navigation.js` and practice-area labels from `src/data/practiceAreas.js`.
- [x] `Footer.jsx` uses a semantic `<footer>`, labelled navigation regions, unique IDs, responsive columns, dark ink surface, cream text, serif headings, restrained gold accents, and no new CSS.
- [x] Quick links include only verified existing section anchors: `#home`, `#about`, `#practice-areas`, `#attorneys`, `#popular-cases`, `#testimonials`, `#newsletter`, and `#blog`.
- [x] `#contact` is excluded from Footer quick links; the Footer element carries `id="contact"` only as a placeholder CTA scroll destination with no fabricated contact details.
- [x] Practice-area labels link only to `#practice-areas`; no individual practice-area routes or pages were created.
- [x] No phone number, email address, WhatsApp number, physical address, office hours, social URL, Privacy Policy, Terms, or similar link was invented or rendered.
- [x] `contact: null`, `socialLinks: []`, and `legalLinks: []` keep unsupported areas omitted while preserving conditional support for verified data later.
- [x] Conditional external links use accessible labels and safe `target="_blank"`/`rel="noopener noreferrer"` attributes; no `href="#"`, `javascript:`, or fake destination is present.
- [x] Copyright year is generated dynamically with `new Date().getFullYear()` and is not hardcoded.
- [x] Decorative icons are hidden from assistive technology, links have 44px minimum height, focus outlines are visible, and `min-w-0`/`break-words` reduce overflow risk.
- [x] Motion column reveals reuse `createRevealVariants`, `createStaggerVariants`, and `useReducedMotion()` from `src/config/motion.js`; reduced-motion branches use zero duration and zero distance.
- [x] Responsive source review completed at 320px, 375px, 480px, 640px, 768px, 1024px, 1280px, and 1536px using mobile-first stacked layout, `md:grid-cols-2`, `xl:grid-cols-4`, `min-w-0`, `gap-10`, and 44px targets.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, then Footer.
- [x] No new dependencies, routes, backend, database, auth, admin, contact-form, newsletter backend, or further-phase sections added.
- [x] Anchor integrity verified: all footer internal anchors resolve to existing section IDs and no duplicate footer IDs were found.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 12 edits; only pre-existing unresolved local font warnings were reported.
- [ ] Browser-based viewport, hover, focus, keyboard, console, and screen-reader verification was not performed because browser automation was unavailable.

## Phase 11 — Blog Section Development

- [x] Mandatory inspection completed: structure, requirements, design system, architecture, animation plan, roadmap, checklist, App, all existing sections, all data files, motion config, component styles, Navbar navigation data, and available images.
- [x] Source review confirmed no Blog component, blog data, approved article content, verified authors, publication dates, legal citations, court decisions, approved article URLs, or article images exist in approved project files.
- [x] Blog content centralized in `src/data/blog.js`, separate from JSX.
- [x] `blogContent.publicationStatus` and the single `article.status` are `"draft"`; 0 approved articles and 1 draft placeholder article.
- [x] Draft article is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays the visible notice "Draft placeholder — not a published article."
- [x] No published articles, authors, dates, citations, court decisions, legal advice, unsupported legal claims, external URLs, copied article text, or statistics were added.
- [x] `Blog.jsx` uses a semantic `section`, meaningful H2, H3 article title, stable ID `blog`, hidden approval/image notes, visible draft notice, and `<article>` card.
- [x] Navbar Blog link still points to `#blog`, which now resolves to the implemented section; other navigation behavior preserved.
- [x] Current one-article state uses a balanced centered single-card layout; multi-article state is data-driven with 1 column below 640px, 2 columns from 640px, and 3 columns from 1024px using `auto-rows-fr`.
- [x] No approved local article image exists in `public/assets/images/blog`; `image` is `null`, so a token-based `role="img"` placeholder renders instead of a broken image, stock photo, or unrelated legal imagery.
- [x] Real-image branch is ready for a future approved local asset with centralized `image`, `imageAlt`, `imagePosition`, `object-fit: cover`, and lazy loading.
- [x] Publication metadata is verified-only: `publishedAt` and `author` are `null` in the draft record and render only for `approved` records.
- [x] Read More links are conditional: `readMoreUrl` is `null`, no fake `href="#"` or card click handler exists, invalid `javascript:` URLs are rejected, and future external URLs use safe `rel="noopener noreferrer"` behavior.
- [x] No View All Articles CTA is rendered because `cta` is `null` and no valid article index or destination exists.
- [x] No Article structured data is added because no article is approved and no required metadata is verified.
- [x] Existing `.ds-section`, `.ds-container`, `.ds-eyebrow`, `.ds-h2`, `.ds-h3`, `.ds-body`, `.ds-caption`, `.ds-card`, `.ds-card__media`, `.ds-card__media-inner`, `.ds-card__body`, `.ds-text-link`, `.ds-button`, and `.ds-button--primary` classes reused; no new CSS or design token added.
- [x] Motion section reveal, staggered article entrance, card hover elevation, media hover zoom, Read More hover, and reduced-motion branches reuse `src/config/motion.js`; reduced-motion branches use zero duration and zero distance.
- [x] Decorative Lucide icons are hidden from screen readers; article cards use unique heading IDs and accessible status labels.
- [x] Responsive source review completed at 320px, 375px, 480px, 640px, 768px, 1024px, 1280px, and 1536px using mobile-first layout, `md:grid-cols-2`, `xl:grid-cols-3`, `auto-rows-fr`, `min-w-0`, `max-w-md`, media ratio, and text wrapping rules.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, then Blog.
- [x] No new dependencies, routes, backend, database, auth, admin, or Phase 12 sections added.
- [x] Anchor integrity verified: `#blog` exists and current section IDs are unique.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 11 edits; only pre-existing unresolved local font warnings were reported.
- [ ] Browser-based viewport, hover, focus, keyboard, and console verification was not performed because browser automation was unavailable.

## Phase 10 — Newsletter Section Development

- [x] Mandatory inspection completed: structure, requirements, design system, architecture, animation plan, roadmap, checklist, App, all existing sections, all data files, motion config, component styles, Navbar navigation data, and available images.
- [x] Newsletter content centralized in `src/data/newsletter.js`, separate from JSX.
- [x] No newsletter frequency, legal-update schedule, confirmed service, privacy policy, or invented claim was created.
- [x] `Newsletter.jsx` uses a semantic `section`, meaningful H2, stable ID `newsletter`, visible privacy note, and labelled form.
- [x] Existing Navbar navigation was preserved; there was no Newsletter nav item to repoint, and `#newsletter` is available for future navigation if requested.
- [x] Form is controlled with React `useState`; no form library or new dependency was added.
- [x] Email field uses `type="email"`, `required`, a real label, `autoComplete="email"`, and a clear placeholder.
- [x] Submission trims leading/trailing whitespace and blocks empty or invalid email values.
- [x] Basic email format validation rejects malformed addresses without claiming external verification.
- [x] Errors appear only after blur or submit and include explicit text, not color alone.
- [x] Valid feedback is exactly "Your email is valid. Newsletter delivery is not connected yet." and does not claim a subscription was created.
- [x] Form does not send, subscribe, store, or retrieve email data; no `fetch`, `axios`, `localStorage`, or `sessionStorage` was added.
- [x] A short local `Validating...` state disables the input/button and prevents repeated submission; it is not a backend request.
- [x] Input has `aria-invalid` and `aria-describedby` references to existing helper, error, and feedback IDs.
- [x] Errors use `role="alert"`; valid feedback uses `role="status"` and `aria-live="polite"`.
- [x] Feedback container reserves height with `min-h-12` to reduce layout shift.
- [x] Existing `.ds-section`, `.ds-container`, `.ds-eyebrow`, `.ds-h2`, `.ds-body`, `.ds-caption`, `.ds-surface`, `.ds-shadow-soft`, `.ds-button`, and `.ds-button--primary` classes reused; no new CSS or design token added.
- [x] Section reveal, staggered form entrance, feedback transitions, and button hover/tap reuse `src/config/motion.js`; reduced-motion branches use zero duration and zero distance.
- [x] Decorative Lucide icons are hidden from screen readers.
- [x] Responsive source review completed at 320px, 375px, 480px, 640px, 768px, 1024px, 1280px, and 1536px using stacked/mobile-first layout, `sm:flex-row`, `lg:grid-cols-2`, `min-w-0`, `w-full`, 48px input height, and 44px+ button target.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, then Newsletter.
- [x] No new dependencies, routes, backend, database, auth, admin, or Phase 11 sections added.
- [x] Anchor integrity verified: `#newsletter` exists and current section IDs are unique.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 10 edits; only pre-existing unresolved local font warnings were reported.
- [x] Newsletter limitation message verified in production build output.
- [ ] Browser-based viewport, hover, focus, keyboard, and console verification was not performed because browser automation was unavailable.

## Phase 09 — Testimonials Section Development

- [x] Mandatory inspection completed: structure, requirements, design system, architecture, animation plan, roadmap, checklist, App, all existing sections, all data files, motion config, component styles, Navbar navigation data, and available images.
- [x] Source review confirmed no verified or authorized client testimonial content exists in approved project documentation or data; no real testimonial was created.
- [x] Testimonials content centralized in `src/data/testimonials.js`, separate from JSX.
- [x] `testimonialsContent.publicationStatus` and the single `testimonial.status` are `"draft"`; 0 approved testimonials and 1 draft placeholder testimonial.
- [x] Draft testimonial is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays the visible notice "Draft placeholder — not a real client testimonial."
- [x] No invented client names, roles, locations, quotes, ratings, review counts, review sources, dates, matter types, case outcomes, confidential details, or client images added.
- [x] Approval note documents that publication requires lawyer review and explicit client permission; confidentiality note documents anonymization requirements.
- [x] `Testimonials.jsx` uses semantic `section`, `article`, `blockquote`, and `footer` elements, a meaningful H2, stable section ID `testimonials`, unique carousel slide labelling, and labelled section copy.
- [x] Navbar Testimonials link still points to `#testimonials`, which now resolves to the implemented section.
- [x] Carousel supports data-driven previous/next controls, dot controls, visible position text, polite live-region updates, and ArrowLeft/ArrowRight keyboard navigation when multiple testimonials exist.
- [x] Current one-testimonial draft state renders visible but disabled carousel controls instead of implying additional slides.
- [x] Autoplay is disabled for the current draft state and enabled only when more than one testimonial exists and every testimonial is approved.
- [x] Autoplay uses a comfortable 7-second interval and pauses on hover, focus, or manual pause/resume; reduced motion disables autoplay and slide distance.
- [x] No rating, review count, platform badge, or aggregate review schema is rendered; optional `source`, `date`, `rating`, and `caseReference` fields are null in the draft record and approved-only in JSX.
- [x] No approved local client image exists in `public/assets/images/testimonials`; `image` is `null`, so a round token-based `role="img"` placeholder renders instead of a broken image or stock photo.
- [x] Real-image branch is ready for a future approved local asset with centralized `image`, `imageAlt`, `imagePosition`, `object-fit: cover`, and lazy loading.
- [x] Existing `.ds-section`, `.ds-container`, `.ds-surface`, `.ds-card`, `.ds-card--soft`, `.ds-card__body`, `.ds-icon-button`, typography, spacing, border, radius, focus, and shadow classes reused; no new CSS or design token added.
- [x] Motion section reveal and directional slide transitions reuse `createRevealVariants`, `motionTokens`, `AnimatePresence`, and `useReducedMotion()` from `src/config/motion.js`; reduced-motion branches use zero duration and zero distance.
- [x] Decorative Lucide icons are hidden from screen readers; the carousel region is focusable only when keyboard slide navigation is available.
- [x] No section CTA is rendered because `cta` is `null` and the current `#contact` destination is a documented placeholder.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, then Testimonials only.
- [x] No new dependencies, routes, backend, database, auth, admin, or Phase 10 sections added.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 09 edits; only pre-existing unresolved local font warnings were reported.
- [x] Source-level responsive review performed at 320px, 375px, 480px, 640px, 768px, 1024px, 1280px, and 1536px.
- [ ] Browser-based viewport, hover, focus, keyboard, and console verification at all requested widths was not performed because browser automation was unavailable.

## Phase 08 — Popular Cases Section Development

- [x] Mandatory inspection completed: structure, requirements, design system, architecture, animation plan, roadmap, checklist, App, all existing sections, all data files, motion config, component styles, Navbar navigation data, and available images.
- [x] Source review confirmed no verified or authorized case information exists in approved project documentation or data; no real cases were created.
- [x] Popular Cases content centralized in `src/data/popularCases.js`, separate from JSX.
- [x] `popularCasesContent.publicationStatus` and the single `case.status` are `"draft"`; 0 approved cases and 1 draft placeholder case.
- [x] Draft case is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays a visible "not a real case" notice.
- [x] No invented client names, court names, case numbers, outcomes, verdicts, settlement amounts, legal achievements, case dates, or success-rate claims added.
- [x] Confidentiality note documents that details are omitted unless verified, authorized for publication, and anonymized where required.
- [x] Case status and outcome are separate concepts; optional `court`, `year`, `caseStatus`, and `outcome` fields are omitted from the draft record and rendered only for `approved` cases.
- [x] No outcome is inferred from a case status and no case is automatically labelled successful.
- [x] `PopularCases.jsx` uses semantic `section` and `article` elements, a meaningful H2, H3 case title, stable section ID `popular-cases`, unique case heading ID, and labelled section copy.
- [x] Navbar "Cases" link was repointed from the unimplemented `#cases` placeholder to `#popular-cases`; label and navigation behavior are otherwise unchanged.
- [x] Current one-case state uses a balanced centered single-card layout; multi-case state is data-driven with 1 column below 640px, 2 columns from 640px, and 3 columns from 1024px plus `auto-rows-fr`.
- [x] Existing `.ds-card`, `.ds-card--soft` not required, `.ds-card__media`, `.ds-card__media--wide`, `.ds-card__media-inner`, `.ds-card__body`, typography, spacing, border, radius, focus, and shadow classes reused; no new CSS or design token added.
- [x] No approved local case image exists in `public/assets/images/cases`; `image` is `null`, so a token-based `role="img"` placeholder renders instead of a broken image, stock photo, or unrelated courthouse/gavel image.
- [x] Real-image branch is ready for a future authorized local asset with centralized `image`, `imageAlt`, `imagePosition`, `object-fit: cover`, and lazy loading.
- [x] Card elevation and media zoom reuse existing design-system hover behavior; decorative icons are hidden from screen readers with `aria-hidden="true"`.
- [x] Motion section reveal and stagger reuse `createRevealVariants`, `createStaggerVariants`, and `useReducedMotion()` from `src/config/motion.js`; reduced-motion branches use zero duration and zero distance.
- [x] Publication status uses an accessible `aria-label`, and any future case status/date/outcome metadata uses accessible `<dt>`/`<dd>` labels.
- [x] Cards are not clickable because no genuine case-detail destination exists; no section CTA is rendered because `cta` is `null`.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, then Popular Cases only.
- [x] No new dependencies, routes, backend, database, auth, admin, or Phase 09 sections added.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 08 edits; only pre-existing unresolved local font warnings were reported.
- [x] Source-level responsive review performed at 320px, 375px, 480px, 640px, 768px, 1024px, 1280px, and 1536px.
- [ ] Browser-based viewport, hover, focus, keyboard, and console verification at all requested widths was not performed because browser automation was unavailable.

## Phase 07 — Attorney Profiles Section Development

- [x] Mandatory inspection completed: structure, requirements, design system, architecture, animation plan, roadmap, checklist, App, Hero, About, Why Choose Us, Practice Areas, all data files, motion config, Navbar links, CSS tokens/card classes, and available images.
- [x] Source review confirmed no verified attorney names, designations, biographies, qualifications, memberships, appointments, awards, specializations, social profiles, phone numbers, or email addresses exist in approved project content.
- [x] Attorney content centralized in `src/data/attorneys.js`, separate from JSX.
- [x] `attorneyProfilesContent.publicationStatus` and the single `profile.status` are `"draft"`; 0 approved profiles and 1 draft placeholder profile.
- [x] Draft profile is explicitly marked `isPlaceholder: true`, uses pending-detail labels, and displays a visible "not a real attorney" notice.
- [x] No fictional team members, invented credentials, invented Bar Council memberships, invented court appointments, invented experience, invented awards, invented specializations, or invented contact links were added.
- [x] `AttorneyProfiles.jsx` uses semantic `section` and `article` elements, a meaningful H2, H3 attorney heading, stable section ID `attorneys`, unique profile heading ID, and labelled section copy.
- [x] Navbar Attorneys link still points to `#attorneys`, which now resolves to the implemented section.
- [x] `ds-attorney-media` added to the existing design-system stylesheet: `4 / 5` portrait ratio below 1024px and `5 / 6` from 1024px; no new arbitrary color or typography token introduced.
- [x] No approved local portrait exists in `public/assets/images/attorneys`; `visual.image` is `null`, so the component renders a token-based placeholder with descriptive `role="img"` label instead of a broken image or external stock photo.
- [x] Real-image branch is ready for a future local asset with centralized `image`, `alt`, `imagePosition`, and descriptive alt text; `object-fit: cover` is applied.
- [x] Current one-profile state uses a balanced centered single-card layout; multi-profile state is data-driven with 1 column below 640px, 2 columns from 640px, and 3 columns from 1024px plus `auto-rows-fr`.
- [x] Existing `.ds-card`, `.ds-card--soft`, `.ds-card__media`, `.ds-card__media-inner`, `.ds-card__body`, typography, spacing, border, radius, focus, and shadow classes reused.
- [x] Card elevation and media zoom reuse existing design-system hover behavior; decorative icons are hidden from screen readers with `aria-hidden="true"`.
- [x] Motion section reveal and stagger reuse `createRevealVariants`, `createStaggerVariants`, and `useReducedMotion()` from `src/config/motion.js`; reduced-motion branches use zero duration and zero distance.
- [x] Optional profile links are rendered only when data exists, with accessible labels and `rel="noopener noreferrer"` for external links.
- [x] No section CTA is rendered because `cta` is `null` and the current `#contact` link is a documented placeholder.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, Practice Areas, then Attorney Profiles only.
- [x] No new dependencies, routes, backend, database, auth, admin, or Phase 08 sections added.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 07 edits; only pre-existing unresolved local font warnings were reported.
- [x] Source-level responsive review performed at 320px, 375px, 480px, 640px, 768px, 1024px, 1280px, and 1536px.
- [ ] Browser-based viewport, hover, focus, keyboard, and console verification at all requested widths was not performed because browser automation was unavailable.

## Phase 06 — Practice Areas Section Development

- [x] Mandatory inspection completed: structure, requirements, design system, architecture, animation plan, roadmap, checklist, App, About, Why Choose Us, data files, motion config, CSS tokens/card classes, navigation IDs, and assets.
- [x] Practice Areas content centralized in `src/data/practiceAreas.js` with titles, descriptions, icons, and publication status outside JSX.
- [x] All six service areas marked `draft` in data and visibly marked as draft content pending lawyer approval.
- [x] No specialization, experience, qualification, case-outcome, or success-rate claims added.
- [x] `PracticeAreas.jsx` uses semantic `section` and `article` elements, meaningful H2/H3 hierarchy, and unique heading IDs.
- [x] Stable section ID `practice-areas` added and matches the existing Navbar link in `src/data/navigation.js`.
- [x] Responsive grid source-reviewed: 1 column below 640px, 2 columns from 640px, 3 columns from 1024px, with `min-w-0` and `auto-rows-fr`.
- [x] Existing `.ds-card`, `.ds-card__body`, typography, spacing, border, radius, and shadow tokens reused; no new CSS or dependency added.
- [x] Lucide icons mapped from data and hidden from screen readers with `aria-hidden="true"`.
- [x] Motion reveal and card stagger reused from `src/config/motion.js` with zero-motion reduced-motion branches and conditional icon lift.
- [x] No section CTA rendered because the only configured contact destination is a documented placeholder.
- [x] `App.jsx` order is Navbar, Hero, About, Why Choose Us, then Practice Areas.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 06 edits.
- [ ] Browser-based viewport, hover, keyboard, and console verification at all requested widths.

## Phase 05 — About and Why Choose Us

- [x] Existing docs, app entry, styles, tokens, data conventions, and available assets inspected before editing.
- [x] About and Why Choose Us content centralized in `src/data/about.js` and `src/data/whyChooseUs.js`.
- [x] About section implemented with a two-column composition, image-ready portrait placeholder, and clearly identified pending-detail highlights.
- [x] Why Choose Us section implemented with responsive 1/2/3-column cards and Lucide icons.
- [x] Feature copy uses general service-value placeholders and does not invent experience, credentials, awards, memberships, outcomes, counts, or success rates.
- [x] Motion implemented with `motion/react`, shared reveal helpers, staggered cards, and zero-motion reduced-motion branches.
- [x] Stable IDs added: `#about` and `#why-choose-us`; `scroll-mt-20` prevents sticky-header overlap.
- [x] Placeholder copy and CTA destinations described to assistive technology via visually hidden notes.
- [x] `App.jsx` order is Navbar, Hero, About, then Why Choose Us.
- [x] No new dependencies installed and no unrelated config changed.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully after Phase 05 edits.
- [ ] Browser-based viewport, keyboard, and console verification at all requested widths.

## Phase 04 — Navbar and Hero Section Development

- [x] Existing docs, app entry, styles, tokens, and all available assets inspected before editing.
- [x] Confirmed only two brand SVG placeholders exist; no portrait, fonts, or other section images are available.
- [x] Navigation and hero content centralized in `src/data/navigation.js` and `src/data/hero.js`.
- [x] Sticky Navbar implemented with brand area, planned section anchors, active state, hover state, and desktop CTA.
- [x] Mobile menu implemented with hamburger trigger, ARIA dialog, animated open/close, focus trap, Escape close, overlay close, close button, and link dismissal.
- [x] Background scroll lock and focus restoration implemented.
- [x] Hero implemented with responsive two-column composition, editorial H1, temporary copy, primary/secondary CTAs, and graceful visual placeholder.
- [x] Motion implemented with `motion/react` and existing tokens; reduced-motion branches avoid transforms and use zero duration.
- [x] No invented phone, email, WhatsApp, credentials, statistics, or image paths.
- [x] Placeholder copy and CTA destinations documented in data and visually hidden accessibility notes.
- [x] `COMPONENT_ARCHITECTURE.md`, `DEVELOPMENT_ROADMAP.md`, and `PROJECT_CHECKLIST.md` updated.
- [x] `npm run build` completed successfully.
- [x] No new dependencies installed and no unrelated config changed.
- [ ] Browser-based viewport, keyboard, and console verification at all requested widths.

## Phase 03 — Design System and Typography

- [x] Existing project structure, package.json, Vite config, and Phase 01 documentation inspected.
- [x] Existing Tailwind CSS v4 `@theme` configuration preserved and extended without duplicate breakpoints.
- [x] Centralized semantic color tokens implemented in `src/styles/tokens.css`.
- [x] Font-family system, responsive type scale, fallbacks, and local WOFF2-ready `@font-face` rules implemented.
- [x] 4px spacing scale, container widths, gutters, and section padding tokens implemented.
- [x] Reusable button, text-link, icon-button, card, surface, radius, and shadow classes implemented.
- [x] Motion tokens defined in CSS and `src/config/motion.js` without section animations.
- [x] Reduced-motion behavior protected in base and component styles.
- [x] Temporary Design System Preview implemented without routes or landing page sections.
- [x] `DESIGN_SYSTEM.md` updated to match actual implementation.
- [x] `npm run build` completed successfully.
- [x] No new dependencies installed.

## Development Checklist

- [x] Vite + React project initialized.
- [x] Tailwind CSS configured with design tokens.
- [x] Lucide React installed.
- [x] Motion installed; GSAP not added.
- [x] No router added.
- [x] No backend, database, auth, REST API, admin, or cloud upload dependencies.
- [x] Local font directory prepared; system fallbacks active until licensed font files are supplied.
- [x] Local image directories organized by section.
- [x] Navigation, hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, and Footer data files created.
- [x] All static data files created.
- [x] All landing page sections implemented.
- [x] Newsletter clearly states submissions are not stored.

## UI/UX Checklist

- [x] Design-system visual direction matches warm, premium, legal aesthetic.
- [x] Original implementation, not a blind copy.
- [x] Clear CTA hierarchy in the current Navbar and Hero.
- [x] Consistent card style and spacing in the design-system preview.
- [x] Hover states on buttons, cards, links, and icons.
- [x] Decorative elements do not compete with content.
- [x] Empty/placeholder states look intentional.
- [ ] Professional imagery with consistent crop/aspect ratios.
- [x] Carousel has visible controls and position indicators.

## Responsive Checklist

- [x] Design-system preview supports 320px and above.
- [x] No horizontal-scroll risk identified by source review of Navbar and Hero at 320–1536px.
- [x] Responsive typography tokens verified across breakpoints.
- [x] Touch targets at least 44×44px in Navbar, mobile menu, and Hero controls.
- [x] Hero content and CTAs are structured to stack on small screens.
- [x] About visual/content, Why Choose Us cards, Practice Areas cards, Attorney Profiles cards, Popular Cases cards, Testimonials carousel, Newsletter form, and Blog cards are structured to stack and reflow at 320–1536px.
- [x] Desktop navigation is structured for the `xl` breakpoint and above.
- [ ] Mobile menu usability verified in a real browser with thumb interaction.
- [ ] Browser viewport screenshots captured at 320, 375, 480, 640, 768, 1024, 1280, and 1536px.
- [ ] Attorney/case/testimonial/blog cards remain readable.
- [ ] Footer columns reflow cleanly.
- [ ] Images use responsive sizing and stable aspect ratios with a real portrait asset.

## Accessibility Checklist

- [x] Visible `:focus-visible` styles from the design system.
- [x] Contrast follows approved token usage.
- [x] `prefers-reduced-motion` respected at the design-system, Navbar, mobile menu, and Hero levels.
- [x] Current page uses a single H1 with logical section labelling.
- [x] Decorative Lucide icons are hidden from screen readers.
- [x] Navbar and mobile menu use ARIA labels, expanded state, dialog semantics, and `aria-current="location"`.
- [x] Mobile menu focus trap, Escape handling, focus restoration, and scroll lock implemented.
- [x] Hero placeholder copy and CTA destinations described to assistive technology.
- [x] About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, and Blog use labelled sections, hidden/inline placeholder notes, decorative icon hiding, and reduced-motion branches; Footer uses labelled navigation regions, unique IDs, visible focus outlines, decorative icon hiding, and reduced-motion branches.
- [ ] Keyboard behavior verified in a real browser.
- [x] Skip-to-content link present and targeting `#main-content` (source-level verification only).
- [x] Carousel supports keyboard controls and pause behavior.
- [x] Newsletter input has a real label or `aria-label`.
- [x] Error/success messages are announced via `role="status"` or `aria-live`.
- [ ] Full touch-target audit in final page components.

## SEO Checklist

- [x] Title tag placeholder set.
- [x] Meta description placeholder set.
- [x] Open Graph placeholders set.
- [x] Favicon placeholder set.
- [x] Theme color set.
- [ ] Canonical URL set for deployment domain.
- [x] Robots meta finalized for production as `index, follow`; canonical URL still requires a verified domain.
- [ ] Optional static `LegalService`/`LocalBusiness` JSON-LD added if appropriate.
- [x] Section IDs stable for anchor links, with no duplicate current section IDs.

## Final Deployment Checklist

- [x] `npm run build` succeeds after Phase 12 and final audit fixes; only pre-existing unresolved local font warnings were reported. Final audit output: `dist/index.html` 1.24 kB, `dist/assets/index-CfIQIgdI.css` 42.22 kB, `dist/assets/index-CAf9J73X.js` 433.93 kB; build succeeded.
- [x] User approval received before Phase 04.
- [ ] Production preview reviewed.
- [ ] Links checked: phone, email, WhatsApp, social, anchors.
- [ ] No console errors/warnings verified in a browser.
- [ ] No secrets, API keys, or private data in client bundle.
- [x] Newsletter limitation message verified in production build output.
- [ ] Performance and accessibility audit complete.
- [ ] Content update guide documented.
- [ ] User approval received before Phase 05 and deployment.
