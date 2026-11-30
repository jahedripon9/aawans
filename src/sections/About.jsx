import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Scale } from "lucide-react"
import {
  createMediaRevealVariants,
  createRevealVariants,
} from "../config/motion.js"
import { aboutContent } from "../data/about.js"

function About() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const { visual } = aboutContent
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const mediaVariants = createMediaRevealVariants(prefersReducedMotion)

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      aria-describedby="about-placeholder-note"
      className="ds-section relative scroll-mt-20 overflow-hidden bg-cream-soft"
    >
      <p className="sr-only" id="about-placeholder-note">
        {aboutContent.placeholderNote}
      </p>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-sand/40" />
        <div className="absolute -right-20 bottom-0 h-56 w-56 rounded-full border border-gold/20" />
      </div>

      <div className="ds-container relative grid gap-12 xl:grid-cols-2 xl:items-center xl:gap-16">
        <motion.div
          className="relative mx-auto w-full max-w-md min-w-0 xl:mx-0 xl:max-w-none"
          variants={mediaVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-4 h-32 w-32 rounded-full bg-gold/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 hidden h-36 w-36 rounded-full border border-gold/25 sm:block"
          />

          <div className="relative overflow-hidden rounded-card border border-border bg-canvas p-3 shadow-card-hover">
            <div className="ds-about-media relative overflow-hidden rounded-lg bg-sand">
              {visual.image ? (
                <img
                  alt={visual.alt}
                  className="h-full w-full object-cover"
                  src={visual.image}
                  style={{ objectPosition: visual.imagePosition }}
                />
              ) : (
                <div
                  className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-cream via-sand to-cream-soft p-6 sm:p-8"
                  role="img"
                  aria-label={visual.alt}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-canvas/90 text-gold-deep shadow-soft ring-1 ring-gold/20">
                      <Scale size={24} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="ds-eyebrow text-right">
                      {visual.placeholderLabel}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div aria-hidden="true" className="h-px w-16 bg-gold/50" />
                    <p className="font-display text-3xl leading-none text-ink">
                      AawAns
                    </p>
                    <p className="ds-caption max-w-xs">{visual.footnote}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="min-w-0"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <p className="ds-eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold-deep" />
            {aboutContent.eyebrow}
          </p>

          <h2 className="ds-h2 mt-4" id="about-title">
            {aboutContent.title}
          </h2>

          <p className="ds-body-lg mt-5">{aboutContent.introduction}</p>

          <div className="mt-4 space-y-3">
            {aboutContent.body.map((paragraph) => (
              <p className="ds-body" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <p className="ds-caption uppercase tracking-[0.16em]">
              {aboutContent.highlightsLabel}
            </p>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {aboutContent.highlights.map((highlight) => (
                <div
                  className="min-w-0 rounded-md border border-border bg-canvas/70 p-4"
                  key={highlight.label}
                >
                  <dt className="ds-caption text-gold-ink">{highlight.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
                    {highlight.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <a
            className="ds-button ds-button--primary mt-8 w-full sm:w-auto"
            href={aboutContent.cta.href}
            aria-describedby="about-placeholder-note"
          >
            {aboutContent.cta.label}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default About
