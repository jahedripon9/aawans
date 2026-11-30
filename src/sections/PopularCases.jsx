import { motion, useReducedMotion } from "motion/react"
import {
  createRevealVariants,
  createStaggerVariants,
  motionTokens,
} from "../config/motion.js"
import { popularCasesContent } from "../data/popularCases.js"

function PlaceholderVisual({ label, description }) {
  const accessibleLabel = description ? `${label}. ${description}` : label

  return (
    <div
      aria-label={accessibleLabel}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-sand to-cream-soft"
      role="img"
    >
      <span
        aria-hidden="true"
        className="absolute -left-10 -top-10 h-32 w-32 rounded-full border border-gold/20"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-12 right-2 h-40 w-40 rounded-full bg-canvas/50"
      />
      <span
        aria-hidden="true"
        className="absolute right-8 top-8 h-16 w-16 rounded-full border border-gold/15"
      />
      <span className="ds-caption relative max-w-[80%] rounded-pill border border-gold/20 bg-canvas/80 px-4 py-2 text-center text-gold-ink">
        {label}
      </span>
    </div>
  )
}

function PopularCases() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const { cases, labels } = popularCasesContent
  const hasDraftCases =
    popularCasesContent.publicationStatus === "draft" ||
    cases.some((caseItem) => caseItem.status === "draft")
  const emptySlotCount = Math.max(0, 3 - cases.length)

  const cardVariants = {
    ...revealVariants,
    hover: {
      y: prefersReducedMotion ? 0 : -4,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.fast,
        ease: motionTokens.ease,
      },
    },
  }

  const mediaVariants = {
    hover: {
      scale: prefersReducedMotion ? 1 : 1.025,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.reveal,
        ease: motionTokens.ease,
      },
    },
  }

  return (
    <section
      id="popular-cases"
      aria-labelledby="popular-cases-title"
      aria-describedby={
        hasDraftCases
          ? "popular-cases-approval-note popular-cases-confidentiality-note popular-cases-draft-note"
          : "popular-cases-confidentiality-note"
      }
      className="ds-section relative scroll-mt-20 overflow-hidden border-t border-border bg-cream-soft"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-16 h-64 w-64 rounded-full border border-gold/10 bg-cream/70 blur-2xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full border border-gold/10 bg-sand/70 blur-3xl" />
        <div className="absolute left-1/2 top-8 h-40 w-40 -translate-x-1/2 rounded-full border border-gold/10" />
      </div>

      <p className="sr-only" id="popular-cases-approval-note">
        {popularCasesContent.approvalNote}
      </p>
      <p className="sr-only" id="popular-cases-confidentiality-note">
        {popularCasesContent.confidentialityNote}
      </p>
      {hasDraftCases && (
        <p className="sr-only" id="popular-cases-draft-note">
          Draft cases — lawyer approval and publication authorization required.
        </p>
      )}
      <p className="sr-only">{popularCasesContent.introduction}</p>

      <div className="ds-container relative z-10 min-w-0">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="ds-eyebrow">{popularCasesContent.eyebrow}</p>
          <h2 className="ds-h2 mt-4" id="popular-cases-title">
            {popularCasesContent.title}
          </h2>
        </motion.div>

        <motion.div
          className="mt-12 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {cases.map((caseItem) => (
            <motion.article
              aria-label={
                caseItem.isPlaceholder ? caseItem.imageAlt : caseItem.title
              }
              className="group relative h-full min-w-0 overflow-hidden rounded-lg border border-border bg-canvas shadow-soft"
              key={caseItem.id}
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                <motion.div className="absolute inset-0" variants={mediaVariants}>
                  {caseItem.image ? (
                    <img
                      alt={caseItem.imageAlt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      src={caseItem.image}
                      style={{ objectPosition: caseItem.imagePosition }}
                    />
                  ) : (
                    <PlaceholderVisual
                      description={popularCasesContent.draftNotice}
                      label={caseItem.placeholderLabel}
                    />
                  )}
                </motion.div>
              </div>
            </motion.article>
          ))}

          {Array.from({ length: emptySlotCount }, (_, index) => {
            const slotIndex = index + 1
            const slotLabel = `popular-case-empty-slot-${slotIndex}`

            return (
              <motion.article
                aria-label={`${labels.emptySlotTitle} ${slotIndex}`}
                className="group relative h-full min-w-0 overflow-hidden rounded-lg border border-border bg-canvas shadow-soft"
                key={slotLabel}
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  <motion.div className="absolute inset-0" variants={mediaVariants}>
                    <PlaceholderVisual
                      description={labels.emptySlotDescription}
                      label={labels.emptySlotTitle}
                    />
                  </motion.div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default PopularCases
