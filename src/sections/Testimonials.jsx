import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Quote,
  UserRound,
} from "lucide-react"
import {
  createRevealVariants,
  motionTokens,
} from "../config/motion.js"
import { testimonialsContent } from "../data/testimonials.js"

function formatLabel(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match)
}

function Testimonials() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const { testimonials, cta, labels } = testimonialsContent
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [manuallyPaused, setManuallyPaused] = useState(false)
  const [interactionPaused, setInteractionPaused] = useState(false)

  const total = testimonials.length
  const hasMultiple = total > 1
  const allApproved = total > 0 && testimonials.every((item) => item.status === "approved")
  const hasDraft =
    testimonialsContent.publicationStatus === "draft" ||
    testimonials.some((item) => item.status === "draft")
  const showAutoplayControls = hasMultiple && allApproved
  const autoplayEnabled =
    showAutoplayControls && !prefersReducedMotion && !manuallyPaused && !interactionPaused
  const activeTestimonial = testimonials[activeIndex] ?? testimonials[0]

  useEffect(() => {
    if (!autoplayEnabled || total <= 1) return undefined

    const interval = Math.max(testimonialsContent.autoplayInterval ?? 7000, 4000)
    const timerId = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((current) => (current + 1) % total)
    }, interval)

    return () => window.clearInterval(timerId)
  }, [autoplayEnabled, total])

  if (!activeTestimonial) return null

  const isApproved = activeTestimonial.status === "approved"
  const positionLabel = formatLabel(labels.position, {
    current: activeIndex + 1,
    total,
  })
  const ratingValue =
    isApproved && typeof activeTestimonial.rating === "number"
      ? activeTestimonial.rating
      : null
  const metadata = isApproved
    ? [
        activeTestimonial.source
          ? { label: labels.source, value: activeTestimonial.source }
          : null,
        activeTestimonial.date
          ? { label: labels.date, value: activeTestimonial.date }
          : null,
        activeTestimonial.caseReference
          ? { label: labels.caseReference, value: activeTestimonial.caseReference }
          : null,
      ].filter(Boolean)
    : []

  const slideVariants = {
    enter: (slideDirection) => ({
      opacity: 0,
      x: prefersReducedMotion ? 0 : slideDirection * 24,
    }),
    center: {
      opacity: 1,
      x: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.fast,
        ease: motionTokens.ease,
      },
    },
    exit: (slideDirection) => ({
      opacity: 0,
      x: prefersReducedMotion ? 0 : slideDirection * -24,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.fast,
        ease: motionTokens.ease,
      },
    }),
  }

  const goToIndex = (nextIndex) => {
    if (!hasMultiple || nextIndex < 0 || nextIndex >= total || nextIndex === activeIndex) {
      return
    }

    setDirection(nextIndex > activeIndex ? 1 : -1)
    setActiveIndex(nextIndex)
  }

  const goPrevious = () => {
    if (!hasMultiple) return

    setDirection(-1)
    setActiveIndex((current) => (current - 1 + total) % total)
  }

  const goNext = () => {
    if (!hasMultiple) return

    setDirection(1)
    setActiveIndex((current) => (current + 1) % total)
  }

  const handleKeyDown = (event) => {
    if (!hasMultiple) return

    if (event.key === "ArrowLeft") {
      event.preventDefault()
      goPrevious()
    }

    if (event.key === "ArrowRight") {
      event.preventDefault()
      goNext()
    }
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setInteractionPaused(false)
    }
  }

  return (
    <section
      aria-describedby={
        hasDraft
          ? "testimonials-approval-note testimonials-confidentiality-note testimonials-draft-note"
          : "testimonials-confidentiality-note"
      }
      aria-labelledby="testimonials-title"
      className="ds-section scroll-mt-20 border-t border-border bg-canvas"
      id="testimonials"
    >
      <p className="sr-only" id="testimonials-approval-note">
        {testimonialsContent.approvalNote}
      </p>
      <p className="sr-only" id="testimonials-confidentiality-note">
        {testimonialsContent.confidentialityNote}
      </p>

      <div className="ds-container min-w-0">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          variants={revealVariants}
          viewport={{ amount: 0.2, once: true }}
          whileInView="visible"
        >
          <p className="ds-eyebrow">{testimonialsContent.eyebrow}</p>
          <h2 className="ds-h2 mt-4" id="testimonials-title">
            {testimonialsContent.title}
          </h2>
          <p className="ds-body mx-auto mt-5">{testimonialsContent.introduction}</p>
          {hasDraft && (
            <p className="ds-caption mt-3 text-gold-ink" id="testimonials-draft-note">
              {testimonialsContent.draftNotice}
            </p>
          )}
        </motion.div>

        <motion.div
          className="mx-auto mt-12 w-full max-w-3xl"
          initial="hidden"
          variants={revealVariants}
          viewport={{ amount: 0.15, once: true }}
          whileInView="visible"
        >
          <div
            aria-label={testimonialsContent.ariaLabel}
            aria-roledescription="carousel"
            className="ds-surface ds-shadow-soft overflow-hidden rounded-card"
            onBlur={handleBlur}
            onFocus={() => setInteractionPaused(true)}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setInteractionPaused(true)}
            onMouseLeave={() => setInteractionPaused(false)}
            role="group"
            tabIndex={hasMultiple ? 0 : undefined}
          >
            <p aria-atomic="true" aria-live="polite" className="sr-only">
              {positionLabel}
            </p>

            <AnimatePresence custom={direction} initial={false} mode="wait">
              <motion.article
                aria-label={positionLabel}
                className="ds-card ds-card--soft h-full border-0 shadow-none"
                custom={direction}
                exit="exit"
                initial="enter"
                animate="center"
                key={activeTestimonial.id}
                variants={slideVariants}
              >
                <div className="ds-card__body p-6 sm:p-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-canvas shadow-soft ring-1 ring-gold/20">
                      {activeTestimonial.image ? (
                        <img
                          alt={activeTestimonial.imageAlt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={activeTestimonial.image}
                          style={{ objectPosition: activeTestimonial.imagePosition }}
                        />
                      ) : (
                        <div
                          aria-label={activeTestimonial.imageAlt}
                          className="flex h-full w-full items-center justify-center text-gold-deep"
                          role="img"
                        >
                          <UserRound aria-hidden="true" size={28} strokeWidth={1.5} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <Quote aria-hidden="true" className="text-gold-deep" size={28} />
                      <blockquote className="mt-4 ds-serif-italic">
                        “{activeTestimonial.quote}”
                      </blockquote>

                      <footer className="mt-6 border-t border-border pt-4">
                        <p className="ds-h3 text-base">{activeTestimonial.clientName}</p>
                        <p className="ds-caption mt-1">{activeTestimonial.role}</p>

                        {activeTestimonial.isPlaceholder && (
                          <p className="ds-caption mt-2 text-gold-ink">
                            {testimonialsContent.draftNotice}
                          </p>
                        )}

                        {ratingValue != null && (
                          <p className="ds-caption mt-2 text-gold-ink">
                            {formatLabel(labels.rating, { rating: ratingValue })}
                          </p>
                        )}

                        {metadata.length > 0 && (
                          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
                            {metadata.map((item) => (
                              <div className="min-w-0" key={item.label}>
                                <dt className="ds-caption text-gold-ink">{item.label}</dt>
                                <dd className="mt-1 text-sm font-medium text-ink">
                                  {item.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </footer>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center gap-3 border-t border-border p-4 sm:p-5">
              <button
                aria-label={labels.previous}
                className="ds-icon-button"
                disabled={!hasMultiple}
                onClick={goPrevious}
                type="button"
              >
                <ArrowLeft aria-hidden="true" size={18} />
              </button>

              <div aria-label={labels.dots} className="flex items-center gap-1" role="group">
                {testimonials.map((item, index) => (
                  <button
                    aria-current={index === activeIndex ? "true" : undefined}
                    aria-label={formatLabel(labels.dot, {
                      current: index + 1,
                      total,
                    })}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep disabled:opacity-50"
                    disabled={!hasMultiple}
                    key={item.id}
                    onClick={() => goToIndex(index)}
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2.5 w-2.5 rounded-full ${
                        index === activeIndex ? "bg-gold-deep" : "bg-border"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                aria-label={labels.next}
                className="ds-icon-button"
                disabled={!hasMultiple}
                onClick={goNext}
                type="button"
              >
                <ArrowRight aria-hidden="true" size={18} />
              </button>

              {showAutoplayControls && (
                <button
                  aria-label={manuallyPaused ? labels.play : labels.pause}
                  aria-pressed={manuallyPaused}
                  className="ds-icon-button"
                  onClick={() => setManuallyPaused((current) => !current)}
                  type="button"
                >
                  {manuallyPaused ? (
                    <Play aria-hidden="true" size={18} />
                  ) : (
                    <Pause aria-hidden="true" size={18} />
                  )}
                </button>
              )}

              <p className="ds-caption w-full text-center">{positionLabel}</p>
            </div>
          </div>
        </motion.div>

        {cta && (
          <motion.div
            className="mt-10 text-center"
            initial="hidden"
            variants={revealVariants}
            viewport={{ amount: 0.2, once: true }}
            whileInView="visible"
          >
            <a className="ds-button ds-button--primary" href={cta.href}>
              {cta.label}
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            {cta.note && <p className="sr-only">{cta.note}</p>}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Testimonials
