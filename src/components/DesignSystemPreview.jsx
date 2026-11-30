import { ArrowUpRight, Check, Scale, Sparkles } from "lucide-react"
import { useReducedMotion } from "motion/react"
import motionTokens from "../config/motion.js"

const colors = [
  { token: "--color-canvas", name: "Canvas", hex: "#FFFFFF" },
  { token: "--color-cream", name: "Cream", hex: "#FFF0F0" },
  { token: "--color-cream-soft", name: "Cream Soft", hex: "#FFF8F5" },
  { token: "--color-sand", name: "Sand", hex: "#F0F0E0" },
  { token: "--color-neutral-100", name: "Neutral 100", hex: "#F0F0F0" },
  { token: "--color-border", name: "Border", hex: "#E8E2D8" },
  { token: "--color-gold", name: "Gold", hex: "#B09060" },
  { token: "--color-gold-deep", name: "Gold Deep", hex: "#8F7048" },
  { token: "--color-gold-ink", name: "Gold Ink", hex: "#7A5C33" },
  { token: "--color-ink", name: "Ink", hex: "#202020" },
  { token: "--color-muted", name: "Muted", hex: "#4A4441" },
]

const radiusItems = [
  { label: "Small", className: "ds-radius-sm" },
  { label: "Medium", className: "ds-radius-md" },
  { label: "Large", className: "ds-radius-lg" },
  { label: "Card", className: "ds-radius-card" },
  { label: "Pill", className: "ds-radius-pill" },
]

const shadowItems = [
  { label: "Soft", className: "ds-shadow-soft" },
  { label: "Medium", className: "ds-shadow-medium" },
  { label: "Card", className: "ds-shadow-card" },
  { label: "Card hover", className: "ds-shadow-card-hover" },
]

const spacingItems = [
  { label: "space-1", token: "--space-1", value: "4px" },
  { label: "space-2", token: "--space-2", value: "8px" },
  { label: "space-3", token: "--space-3", value: "12px" },
  { label: "space-4", token: "--space-4", value: "16px" },
  { label: "space-5", token: "--space-5", value: "20px" },
  { label: "space-6", token: "--space-6", value: "24px" },
  { label: "space-8", token: "--space-8", value: "32px" },
  { label: "space-10", token: "--space-10", value: "40px" },
  { label: "space-12", token: "--space-12", value: "48px" },
  { label: "space-16", token: "--space-16", value: "64px" },
  { label: "space-20", token: "--space-20", value: "80px" },
  { label: "space-24", token: "--space-24", value: "96px" },
  { label: "space-28", token: "--space-28", value: "112px" },
  { label: "space-32", token: "--space-32", value: "128px" },
]

function PreviewBlock({ eyebrow, title, description, children, tone }) {
  return (
    <section
      className={`ds-section border-y border-border ${tone ?? "bg-canvas"}`}
    >
      <div className="ds-container min-w-0">
        <header className="mb-8 max-w-3xl space-y-3">
          <p className="ds-eyebrow">{eyebrow}</p>
          <h2 className="ds-h2">{title}</h2>
          <p className="ds-body">{description}</p>
        </header>
        {children}
      </div>
    </section>
  )
}

function DesignSystemPreview() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <main id="preview-top" className="min-w-0 overflow-x-clip bg-canvas text-ink">
      <header className="ds-section bg-cream">
        <div className="ds-container min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="ds-eyebrow">Internal verification</span>
            <span className="ds-caption">Phase 03 · temporary preview</span>
          </div>
          <h1 className="ds-h1 mt-5 max-w-4xl">Design System Preview</h1>
          <p className="ds-body-lg mt-6 max-w-2xl">
            A concentrated reference for the approved AawAns color, type,
            spacing, surface, and interaction tokens. No landing page sections
            are implemented here.
          </p>
        </div>
      </header>

      <PreviewBlock
        eyebrow="01 · Foundation"
        title="Color palette"
        description="Semantic tokens are defined once in tokens.css. Light gold is reserved for decoration; dark ink sits on gold surfaces."
        tone="bg-cream-soft"
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {colors.map((color) => (
            <div
              className="ds-surface min-w-0 overflow-hidden"
              key={color.token}
            >
              <div
                className="h-20 w-full border-b border-border"
                style={{ backgroundColor: `var(${color.token})` }}
              />
              <div className="space-y-1 p-4">
                <p className="ds-token-label">{color.name}</p>
                <p className="ds-caption">{color.hex}</p>
                <p className="ds-caption">--{color.token}</p>
              </div>
            </div>
          ))}
        </div>
      </PreviewBlock>

      <PreviewBlock
        eyebrow="02 · Typography"
        title="Editorial hierarchy"
        description="Cormorant Garamond leads display moments; Inter handles body copy and UI. Local WOFF2 files are optional until licensed assets are supplied."
      >
        <div className="grid gap-8 xl:grid-cols-2">
          <div className="ds-surface min-w-0 p-6 sm:p-8">
            <p className="ds-eyebrow">Eyebrow · 0.7–0.8rem</p>
            <h2 className="ds-h2 mt-3">H2 · Clamped section heading</h2>
            <h3 className="ds-h3 mt-6">H3 · Compact card or subsection</h3>
            <p className="ds-body mt-5">
              Body copy uses a comfortable line height and a 60–70 character
              measure. It stays neutral and readable beside expressive serif
              headings.
            </p>
            <p className="ds-serif-italic mt-4">
              Italic serif is reserved for selective emphasis.
            </p>
          </div>
          <div className="ds-surface min-w-0 bg-sand p-6 sm:p-8">
            <p className="ds-caption">Caption · 0.78–0.9rem</p>
            <div className="ds-divider my-5" />
            <p className="ds-body-lg">
              Larger body copy is available for lead paragraphs without
              changing the font family or color system.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <span className="ds-caption">font-display: swap</span>
              <span className="ds-caption">fallback: Georgia</span>
              <span className="ds-caption">fallback: system-ui</span>
            </div>
          </div>
        </div>
      </PreviewBlock>

      <PreviewBlock
        eyebrow="03 · Interaction"
        title="Buttons and links"
        description="Every interactive primitive has at least a 44px target, a visible focus ring, and restrained hover and active states."
        tone="bg-cream-soft"
      >
        <div className="ds-surface min-w-0 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-4">
            <button className="ds-button ds-button--primary" type="button">
              Primary action
            </button>
            <button className="ds-button ds-button--secondary" type="button">
              Secondary action
            </button>
            <button className="ds-button ds-button--primary" type="button" disabled>
              Disabled action
            </button>
            <button className="ds-icon-button" type="button" aria-label="Open preview link">
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="ds-divider my-8" />
          <div className="flex flex-wrap items-center gap-6">
            <a className="ds-text-link" href="#preview-top">
              Animated text link
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="ds-caption">Focus and hover both reveal the underline.</p>
          </div>
        </div>
      </PreviewBlock>

      <PreviewBlock
        eyebrow="04 · Surfaces"
        title="Cards and media"
        description="Cards use a 1px border, 16–24px radius, layered soft shadows, and an optional 1.05 media zoom on hover."
      >
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <article className="ds-card min-w-0">
            <div className="ds-card__media">
              <div className="ds-card__media-inner">
                <Scale size={44} strokeWidth={1.25} aria-hidden="true" />
              </div>
            </div>
            <div className="ds-card__body">
              <p className="ds-eyebrow">Standard surface</p>
              <h3 className="ds-h3">Balanced content card</h3>
              <p className="ds-body">
                A neutral canvas card with consistent padding and a predictable
                internal rhythm.
              </p>
              <a className="ds-text-link mt-auto" href="#preview-top">
                Preview link
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="ds-card ds-card--soft min-w-0">
            <div className="ds-card__media ds-card__media--wide">
              <div className="ds-card__media-inner">
                <Sparkles size={44} strokeWidth={1.25} aria-hidden="true" />
              </div>
            </div>
            <div className="ds-card__body">
              <p className="ds-eyebrow">Soft surface</p>
              <h3 className="ds-h3">Wide media ratio</h3>
              <p className="ds-body">
                Cream-soft backgrounds and wider imagery remain available for
                visual variety.
              </p>
              <a className="ds-text-link mt-auto" href="#preview-top">
                Preview link
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="ds-card min-w-0 md:col-span-2 xl:col-span-1">
            <div className="ds-card__body">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-gold-deep">
                <Check size={22} aria-hidden="true" />
              </div>
              <h3 className="ds-h3">Text-only variant</h3>
              <p className="ds-body">
                The same card rhythm works without media, keeping content
                readable when motion is reduced or removed.
              </p>
            </div>
          </article>
        </div>
      </PreviewBlock>

      <PreviewBlock
        eyebrow="05 · Geometry"
        title="Radius, shadow, and animation"
        description="Shared geometry keeps components visually related. Motion values are exposed in CSS and JavaScript for future Motion implementations."
        tone="bg-sand"
      >
        <div className="grid gap-8 xl:grid-cols-2">
          <div className="ds-surface min-w-0 p-6">
            <h3 className="ds-h3">Radius scale</h3>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {radiusItems.map((item) => (
                <div className="min-w-0" key={item.label}>
                  <div
                    className={`h-16 border border-border bg-cream-soft ${item.className}`}
                  />
                  <p className="ds-caption mt-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="ds-surface min-w-0 p-6">
            <h3 className="ds-h3">Shadow scale</h3>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {shadowItems.map((item) => (
                <div
                  className={`flex h-16 items-center justify-center rounded-lg bg-canvas ${item.className}`}
                  key={item.label}
                >
                  <span className="ds-caption">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ds-surface mt-8 min-w-0 p-6">
          <h3 className="ds-h3">Motion tokens</h3>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <dt className="ds-caption">Fast interaction</dt>
              <dd className="ds-token-label">{motionTokens.duration.fast * 1000}ms</dd>
            </div>
            <div>
              <dt className="ds-caption">Section reveal</dt>
              <dd className="ds-token-label">{motionTokens.duration.reveal * 1000}ms</dd>
            </div>
            <div>
              <dt className="ds-caption">Card stagger</dt>
              <dd className="ds-token-label">{motionTokens.stagger.card * 1000}ms</dd>
            </div>
            <div>
              <dt className="ds-caption">Reduced motion</dt>
              <dd className="ds-token-label">
                {prefersReducedMotion ? "enabled" : "system default"}
              </dd>
            </div>
          </dl>
          <p className="ds-caption mt-5">Easing: {motionTokens.easeCss}</p>
        </div>
      </PreviewBlock>

      <PreviewBlock
        eyebrow="06 · Rhythm"
        title="Spacing scale"
        description="A 4px-based scale drives padding, gaps, section rhythm, and layout gutters. Numeric Tailwind spacing utilities share the same base."
        tone="bg-cream-soft"
      >
        <div className="ds-surface min-w-0 p-6">
          <div className="space-y-3">
            {spacingItems.map((item) => (
              <div className="grid grid-cols-[7rem_1fr_4rem] items-center gap-4" key={item.label}>
                <span className="ds-caption">{item.label}</span>
                <div
                  className="h-3 min-w-0 rounded-sm bg-gold-deep"
                  style={{ width: `var(${item.token})`, maxWidth: "100%" }}
                />
                <span className="ds-caption text-right">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </PreviewBlock>

      <PreviewBlock
        eyebrow="07 · Responsive"
        title="Fluid layout check"
        description="Resize the viewport to verify mobile gutters, tablet columns, and desktop composition without horizontal overflow."
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div className="ds-surface min-w-0 p-5" key={item}>
              <p className="ds-eyebrow">Item {item}</p>
              <p className="ds-body mt-2 break-words">
                Fluid columns reflow from one column on small screens to three
                columns on wide screens.
              </p>
            </div>
          ))}
        </div>
        <div className="ds-divider my-8" />
        <div className="grid gap-4 sm:grid-cols-3">
          <p className="ds-caption">Mobile gutter · 20px</p>
          <p className="ds-caption">Tablet gutter · 32px</p>
          <p className="ds-caption">Desktop gutter · 48px</p>
        </div>
      </PreviewBlock>
    </main>
  )
}

export default DesignSystemPreview
