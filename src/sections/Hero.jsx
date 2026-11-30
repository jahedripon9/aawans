import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Scale } from "lucide-react"
import motionTokens from "../config/motion.js"
import { heroContent } from "../data/hero.js"

function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const { visual } = heroContent

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : motionTokens.stagger.card,
        delayChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : motionTokens.distance.reveal,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.reveal,
        ease: motionTokens.ease,
      },
    },
  }

  const visualVariants = {
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : 24,
      scale: prefersReducedMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.reveal,
        ease: motionTokens.ease,
      },
    },
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      aria-describedby="hero-placeholder-note"
      className="relative scroll-mt-20 overflow-hidden bg-cream"
    >
      <p className="sr-only" id="hero-placeholder-note">
        {heroContent.placeholderNote}
      </p>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-24 top-8 h-72 w-72 rounded-full border border-gold/30 bg-cream-soft/60" />
        <div className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-sand/50" />
      </div>

      <div className="ds-container relative grid gap-12 py-16 xl:grid-cols-2 xl:items-center xl:gap-16 xl:py-24">
        <motion.div
          className="min-w-0"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="ds-eyebrow flex items-center gap-3" variants={itemVariants}>
            <span aria-hidden="true" className="h-px w-8 bg-gold-deep" />
            {heroContent.eyebrow}
          </motion.p>

          <motion.h1
            className="ds-h1 mt-5 max-w-2xl"
            id="hero-title"
            variants={itemVariants}
          >
            {heroContent.title}
          </motion.h1>

          <motion.p
            className="ds-body-lg mt-6 max-w-xl"
            variants={itemVariants}
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            variants={itemVariants}
          >
            <a
              className="ds-button ds-button--primary w-full sm:w-auto"
              href={heroContent.primaryCta.href}
            >
              {heroContent.primaryCta.label}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              className="ds-button ds-button--secondary w-full sm:w-auto"
              href={heroContent.secondaryCta.href}
            >
              {heroContent.secondaryCta.label}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative min-w-0"
          variants={visualVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative rounded-card border border-border bg-cream-soft p-3 shadow-card-hover">
            <div className="ds-hero-media relative overflow-hidden rounded-lg bg-sand">
              {visual.image ? (
                <img
                  alt={visual.alt}
                  className="h-full w-full object-cover"
                  src={visual.image}
                  style={{ objectPosition: visual.imagePosition }}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-cream via-sand to-cream-soft text-gold-deep">
                  <Scale size={72} strokeWidth={1} aria-hidden="true" />
                  <p className="ds-caption">{visual.placeholderLabel}</p>
                </div>
              )}
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-md border border-border bg-canvas/95 p-4 shadow-soft">
              <p className="ds-caption">{visual.footnote}</p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-card border border-gold bg-cream-soft sm:block"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
