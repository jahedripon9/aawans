# DESIGN_SYSTEM.md

Phase 03 established the AawAns design system. The current page now composes Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, and Footer; no routes, backend features, or external animation dependencies were added.

## 1. Source files

| File | Responsibility |
|---|---|
| `src/index.css` | Imports Tailwind CSS v4, fonts, tokens, base styles, and reusable components. |
| `src/styles/fonts.css` | Local WOFF2-ready `@font-face` rules with `font-display: swap` and local fallbacks. |
| `src/styles/tokens.css` | Centralized colors, typography, spacing, layout, breakpoints, radius, border, shadow, and motion tokens. |
| `src/styles/base.css` | Global resets, base element styles, focus state, and global reduced-motion rules. |
| `src/styles/components.css` | Reusable `ds-*` classes for typography, buttons, links, cards, surfaces, radius, shadows, container, and sections. |
| `src/config/motion.js` | JavaScript motion values and shared reveal/stagger helpers for Motion implementations. |
| `src/components/DesignSystemPreview.jsx` | Temporary internal verification source retained but unmounted by `src/App.jsx`. |

## 2. Tailwind CSS v4 configuration

- `vite.config.js` continues to use `@tailwindcss/vite`; no config was downgraded or replaced.
- Tailwind theme values are declared with `@theme` in `src/styles/tokens.css`.
- `--spacing: 0.25rem` drives numeric spacing utilities such as `p-4`, `gap-6`, and `mt-8`.
- `--breakpoint-*` values define the approved custom responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`, `3xl:`).
- Utility classes are used directly in the preview for layout, grids, gaps, colors, and responsive behavior.
- Reusable design-system classes are prefixed with `ds-` to avoid conflicting with Tailwind utilities.

## 3. Color tokens

All color values are defined once in `src/styles/tokens.css`. Components use theme utilities or `var(--color-*)` references instead of raw hex values.

| Token | Value | Purpose |
|---|---|---|
| `--color-canvas` | `#FFFFFF` | Primary background and card surface |
| `--color-cream` | `#FFF0F0` | Warm section background |
| `--color-cream-soft` | `#FFF8F5` | Subtle background and card variant |
| `--color-sand` | `#F0F0E0` | Warm surface and media placeholder |
| `--color-neutral-100` | `#F0F0F0` | Neutral surface |
| `--color-neutral-soft` | alias of `--color-neutral-100` | Backward-compatible semantic alias |
| `--color-border` | `#E8E2D8` | Borders and dividers |
| `--color-gold` | `#B09060` | Decorative accent and primary button background |
| `--color-gold-deep` | `#8F7048` | Strong accent and hover state |
| `--color-gold-ink` | `#7A5C33` | Accessible text accent, links, focus |
| `--color-ink` | `#202020` | Primary text and gold-surface text |
| `--color-muted` | `#4A4441` | Secondary text |
| `--color-on-gold` | alias of `--color-ink` | Guaranteed dark text on gold |
| `--color-focus` | alias of `--color-gold-ink` | Focus outline |

Usage rules:

- Dark ink is used on gold backgrounds; light gold is never used for small body text on white.
- `--color-gold` is reserved for decoration, borders, large accents, and button fills.
- Small text accents use `--color-gold-ink` or `--color-gold-deep`.

## 4. Typography

### Fonts

- Display: `"Cormorant Garamond", Georgia, "Times New Roman", serif`
- Body/UI: `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- `src/styles/fonts.css` prepares these local files:
  - `/assets/fonts/CormorantGaramond-Variable.woff2`
  - `/assets/fonts/CormorantGaramond-Italic-Variable.woff2`
  - `/assets/fonts/Inter-Variable.woff2`
- Every `@font-face` rule uses `font-display: swap` and tries `local()` sources before the expected WOFF2 file.
- No font files are downloaded from external sources. If the licensed WOFF2 files are absent, the reliable system fallbacks render normally.

### Type tokens

| Token | Small screens | Larger screens | Class |
|---|---|---|---|
| `--text-h1` | `clamp(2.4rem, 10vw, 3.4rem)` | `clamp(3rem, 5.5vw, 5.5rem)` from 1024px | `.ds-h1` |
| `--text-h2` | `clamp(1.75rem, 7vw, 2.25rem)` | `clamp(2rem, 3.4vw, 3.25rem)` from 1024px | `.ds-h2` |
| `--text-h3` | `1.25rem` | `1.35rem` from 768px; `1.5rem` from 1024px | `.ds-h3` |
| `--text-body` | `0.95rem` | `1rem` from 480px; `1.0625rem` from 1024px | `.ds-body` |
| `--text-body-lg` | `1.05rem` | `1.125rem` from 768px | `.ds-body-lg` |
| `--text-eyebrow` | `0.7rem` | `0.75rem` from 480px; `0.8rem` from 1024px | `.ds-eyebrow` |
| `--text-caption` | `0.78rem` | `0.82rem` from 480px; `0.85rem` from 768px | `.ds-caption` |

Additional aliases retained for compatibility: `--text-hero`, `--text-section`, and `--text-card-title`.

Rules implemented:

- Headings use the serif display family, controlled tracking, and balanced wrapping.
- Body, labels, and captions use the sans-serif family.
- `.ds-serif-italic` provides selective italic serif emphasis.
- `.ds-body` and `.ds-body-lg` cap line length at `--measure-prose: 65ch`.
- Line-height tokens: `--leading-display: 1.02`, `--leading-heading: 1.14`, `--leading-body: 1.7`, `--leading-caption: 1.5`.
- Eyebrows are intentionally uppercase and widely tracked; longer copy is not.

## 5. Spacing and layout

The base spacing unit is 4px. Tokens are available as `--space-1` through `--space-32`:

`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `96px`, `112px`, `128px`.

Layout tokens:

| Token | Value | Behavior |
|---|---|---|
| `--container-page` | `80rem` / 1280px | Default `.ds-container` maximum |
| `--container-wide` | `82.5rem` / 1320px | Maximum from 768px |
| `--gutter-mobile` | `1.25rem` / 20px | Default side gutter |
| `--gutter-tablet` | `2rem` / 32px | From 768px |
| `--gutter-desktop` | `3rem` / 48px | From 1280px |
| `--section-y-mobile` | `3.5rem` / 56px | Default `.ds-section` vertical padding |
| `--section-y-tablet` | `5rem` / 80px | From 768px |
| `--section-y-desktop` | `6.5rem` / 104px | From 1280px |

`.ds-container` is centered, width-limited, and uses `min-w-0` on its preview content where needed. `.ds-section` provides responsive vertical rhythm.

## 6. Buttons and links

Reusable classes in `src/styles/components.css`:

- `.ds-button` — shared 44px minimum height, border, radius, transition, focus, active, and disabled states.
- `.ds-button--primary` — gold background, ink text, subtle shadow; hover darkens to gold-deep.
- `.ds-button--secondary` — transparent background, gold border, gold-ink text; hover uses cream-soft and gold-deep.
- `.ds-text-link` — gold-ink text with a scale-based underline animation on hover and focus.
- `.ds-icon-button` — 44×44 circular button with a Lucide icon.

All interactive styles include a visible `:focus-visible` outline using `--color-focus` and `--focus-ring-width`. Hover movement is limited to 2px for buttons and icons.

## 7. Cards and surfaces

- `.ds-card` — white surface, 1px `--color-border` border, `--radius-card: 1.25rem`, `--shadow-card`.
- `.ds-card--soft` — cream-soft surface variant.
- `.ds-card__media` — `4 / 3` media ratio; `.ds-card__media--wide` uses `16 / 10`.
- `.ds-hero-media` and `.ds-about-media` — portrait `4 / 5` ratio, increasing to `5 / 6` from 1024px.
- `.ds-card__media-inner` — token-based gradient placeholder and optional `scale(1.05)` hover zoom.
- `.ds-card__body` — `--space-6` padding and `--space-3` internal gap.
- Card hover: `translateY(-4px)`, stronger border color, and `--shadow-card-hover`.
- Under reduced motion, card and media transforms are disabled while content remains fully visible.
- `.ds-surface`, `.ds-surface--cream`, `.ds-surface--cream-soft`, and `.ds-surface--sand` provide neutral panel backgrounds.

## 8. Radius, border, and shadow tokens

Radius tokens: `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-card`, `--radius-button`, `--radius-pill`.

Border tokens: `--border-hairline: 1px`, `--border-strong: 2px`, `--focus-ring-width: 2px`, `--focus-ring-offset: 2px`.

Shadow tokens: `--shadow-soft`, `--shadow-medium`, `--shadow-card`, `--shadow-card-hover`, `--shadow-button`. All use restrained low-opacity ink or gold-ink shadows; no heavy black shadows.

## 9. Responsive breakpoints

Defined once in `tokens.css` using Tailwind CSS v4 `@theme`:

| Prefix | Width |
|---|---|
| `xs` | 320px |
| `sm` | 480px |
| `md` | 640px |
| `lg` | 768px |
| `xl` | 1024px |
| `2xl` | 1280px |
| `3xl` | 1536px |

The preview uses mobile-first utilities such as `grid-cols-1`, `sm:grid-cols-2`, `md:grid-cols-2`, and `xl:grid-cols-3` to verify reflow.

## 10. Animation conventions

CSS tokens:

- `--duration-fast: 240ms`
- `--duration-reveal: 650ms`
- `--stagger-card: 80ms`
- `--ease-premium: cubic-bezier(0.22, 1, 0.36, 1)`

JavaScript tokens in `src/config/motion.js`:

- `duration.fast: 0.24`
- `duration.reveal: 0.65`
- `stagger.card: 0.08`
- `ease: [0.22, 1, 0.36, 1]`
- `easeCss: "cubic-bezier(0.22, 1, 0.36, 1)"`
- `distance.reveal: 16`, `distance.card: 12`
- `reducedMotion.duration: 0`, `reducedMotion.distance: 0`

`src/config/motion.js` also exports `createRevealVariants`, `createStaggerVariants`, and `createMediaRevealVariants`. About, Why Choose Us, and Practice Areas use these helpers with `useReducedMotion()`; reduced-motion variants use zero duration, zero distance, and no scale.

The retained preview imports `useReducedMotion` from Motion only to report the user's current preference.

Reduced motion:

- `base.css` disables smooth scrolling and compresses animations/transitions globally.
- `components.css` removes hover transforms from buttons, icon buttons, cards, and card media.
- All preview content remains available without animation.

## 11. Preview instructions

`src/components/DesignSystemPreview.jsx` is retained as a Phase 03 verification source but is no longer mounted by `src/App.jsx`.

Run:

```bash
npm run dev
```

Open the Vite URL shown in the terminal. The preview demonstrates:

1. Color palette swatches.
2. H1, H2, H3, eyebrow, body, large body, caption, and italic serif styles.
3. Primary, secondary, disabled, text-link, and icon-button states.
4. Standard, soft, wide-media, and text-only card examples.
5. Radius and shadow variations.
6. Full spacing scale.
7. Motion token values and reduced-motion preference.
8. Responsive grids from 320px upward.

After the final audit, `src/App.jsx` renders Navbar, Hero, About, Why Choose Us, Practice Areas, Attorney Profiles, Popular Cases, Testimonials, Newsletter, Blog, and Footer. The preview can be temporarily mounted again for verification, then unmounted without deleting its source.
