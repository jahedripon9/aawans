# ANIMATION_PLAN.md

## 1. Library Strategy

- Use **Motion** for nearly all React animations.
- Use CSS transitions for simple hover/focus states.
- Do not introduce GSAP initially.
- Revisit GSAP only if a future requirement needs advanced scroll pinning, complex timelines, or SVG morphing Motion cannot handle cleanly.

## 2. Global Rules

- Wrap repeated reveals in a shared `Reveal` component.
- Use `whileInView` with `viewport={{ once: true, amount: 0.2-0.3 }}`.
- Use variants for parent/child stagger.
- Animate `opacity` and `transform` only where possible.
- Use `useReducedMotion` to disable transforms and autoplay.
- CSS:
  - `html { scroll-behavior: smooth; }`
  - `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`

## 3. Section-Wise Animation Strategy

| Section | Entrance | Hover/Interaction | Notes |
|---|---|---|---|
| Navbar | Fade + slight `translateY(-12px)` on mount | Link underline, button lift, logo subtle opacity | Sticky background transition on scroll. |
| Mobile Menu | `AnimatePresence` opacity + slide/height | Menu item stagger | Lock body scroll, Escape to close, focus management. |
| Hero | H1 line/word mask reveal; subtext fade; CTAs stagger | Button hover, image frame zoom | Decorative blobs float slowly using CSS or Motion. |
| Why Choose Us | Heading reveal; cards stagger upward | Icon lift, card shadow, border accent | Keep stagger under ~300ms total. |
| About | Image clip/reveal + scale down to `1`; text stagger | Image hover zoom | Optional stat count-up only if real stats are supplied. |
| Practice Areas | Grid cards stagger | Card lift, icon rotate slightly, image zoom | Avoid large simultaneous motion. |
| Attorneys | Cards reveal in rows | Image overlay slide, social icons stagger | Mobile: native scroll-snap rather than drag JS. |
| Popular Cases | Case cards fade/slide | Image zoom, title underline | Optional lightbox only if requested later. |
| Testimonials | Carousel `AnimatePresence` fade/slide | Prev/next, dots, keyboard arrows | Pause autoplay on hover/focus; reduced motion uses instant/crossfade. |
| Newsletter | Section reveal; feedback message animate in | Button hover, input focus ring | Success/error must be honest: demo-only, not stored. |
| Blog | Cards stagger | Image zoom, read-more underline | Dates/meta fade subtly. |
| Footer | Logo/link columns fade on view | Social icon lift, back-to-top smooth scroll | Keep understated. |

## 4. Performance Considerations

- Avoid animating layout properties such as `height`, `margin`, or `top`.
- Use GPU-friendly transforms.
- Use `will-change` sparingly and remove after animation where practical.
- Lazy-load below-fold images; preload hero image and fonts.
- Keep decorative animations low-frequency and pause when offscreen/reduced motion.
- Avoid scroll listeners where Intersection Observer via Motion `whileInView` suffices.
- Keep testimonial autoplay interval comfortable, e.g. `6-8s`.

## 5. Reduced Motion Behavior

- No entrance slide/scale; use simple opacity or instant state change.
- No carousel auto-slide.
- No parallax/floating decorations.
- No image zoom on hover.
- Smooth scrolling disabled.
- All content must remain fully visible and usable without animation.
