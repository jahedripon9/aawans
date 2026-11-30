import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
} from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
  motionTokens,
} from "../config/motion.js"
import { newsletterContent } from "../data/newsletter.js"

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEmail(value) {
  const trimmedEmail = value.trim()

  if (!trimmedEmail) return newsletterContent.errors.empty
  if (!emailPattern.test(trimmedEmail)) return newsletterContent.errors.invalid

  return ""
}

function Newsletter() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [feedback, setFeedback] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const timerRef = useRef(null)

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    },
    [],
  )

  const describedBy = [
    "newsletter-helper",
    error ? "newsletter-error" : null,
    feedback ? "newsletter-feedback" : null,
  ]
    .filter(Boolean)
    .join(" ")

  const feedbackVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 8,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.fast,
        ease: motionTokens.ease,
      },
    },
    exit: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : -4,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.fast,
        ease: motionTokens.ease,
      },
    },
  }

  const handleChange = (event) => {
    setEmail(event.target.value)
    if (error) setError("")
    if (feedback) setFeedback("")
  }

  const handleBlur = () => {
    const validationError = validateEmail(email)
    setError(validationError)
    if (validationError) setFeedback("")
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const trimmedEmail = email.trim()
    const validationError = validateEmail(trimmedEmail)
    setError(validationError)
    setFeedback("")

    if (validationError) return

    setEmail(trimmedEmail)
    setIsSubmitting(true)
    const delay = Math.max(newsletterContent.validationDelay ?? 300, 0)
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      setIsSubmitting(false)
      setFeedback(newsletterContent.validFeedback)
      setEmail("")
    }, delay)
  }

  return (
    <section
      aria-labelledby="newsletter-title"
      className="ds-section scroll-mt-20 border-t border-border bg-cream-soft"
      id="newsletter"
    >
      <div className="ds-container min-w-0">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial="hidden"
          variants={revealVariants}
          viewport={{ amount: 0.2, once: true }}
          whileInView="visible"
        >
          <p className="ds-eyebrow">{newsletterContent.eyebrow}</p>
          <h2 className="ds-h2 mt-4" id="newsletter-title">
            {newsletterContent.title}
          </h2>
          <p className="ds-body mx-auto mt-5">{newsletterContent.description}</p>
        </motion.div>

        <motion.div
          className="mx-auto mt-12 w-full max-w-4xl"
          initial="hidden"
          variants={staggerVariants}
          viewport={{ amount: 0.15, once: true }}
          whileInView="visible"
        >
          <motion.form
            aria-busy={isSubmitting}
            aria-labelledby="newsletter-title"
            className="ds-surface ds-shadow-soft overflow-hidden rounded-card"
            noValidate
            onSubmit={handleSubmit}
            variants={revealVariants}
          >
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:p-10">
              <div className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-card border border-border bg-cream/70 p-5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas text-gold-deep shadow-soft ring-1 ring-gold/20">
                    <ShieldCheck aria-hidden="true" size={20} strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0">
                    <p className="ds-caption text-gold-ink">
                      {newsletterContent.noteTitle}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {newsletterContent.privacyNote}
                    </p>
                  </div>
                </div>
                <p className="ds-caption border-t border-border pt-4">
                  {newsletterContent.panelFooter}
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex items-start gap-3">
                  <span className="mt-8 hidden shrink-0 text-gold-deep sm:block">
                    <Mail aria-hidden="true" size={20} strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <label
                      className="ds-caption font-semibold text-ink"
                      htmlFor="newsletter-email"
                    >
                      {newsletterContent.label}
                    </label>

                    <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                      <div className="relative min-w-0 flex-1">
                        <Mail
                          aria-hidden="true"
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-ink sm:hidden"
                          size={18}
                          strokeWidth={1.6}
                        />
                        <input
                          aria-describedby={describedBy}
                          aria-invalid={error ? "true" : undefined}
                          autoComplete="email"
                          className="h-12 w-full rounded-md border border-border bg-canvas pl-11 pr-4 text-sm text-ink placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep disabled:opacity-50 sm:text-base"
                          disabled={isSubmitting}
                          id="newsletter-email"
                          name="email"
                          onBlur={handleBlur}
                          onChange={handleChange}
                          placeholder={newsletterContent.placeholder}
                          required
                          type="email"
                          value={email}
                        />
                      </div>

                      <motion.button
                        className="ds-button ds-button--primary w-full sm:w-auto"
                        disabled={isSubmitting}
                        transition={{
                          duration: prefersReducedMotion
                            ? 0
                            : motionTokens.duration.fast,
                          ease: motionTokens.ease,
                        }}
                        type="submit"
                        whileHover={
                          isSubmitting || prefersReducedMotion
                            ? undefined
                            : { y: -2 }
                        }
                        whileTap={
                          isSubmitting || prefersReducedMotion
                            ? undefined
                            : { y: 0 }
                        }
                      >
                        {isSubmitting
                          ? newsletterContent.submittingLabel
                          : newsletterContent.submitLabel}
                        <ArrowRight aria-hidden="true" size={18} />
                      </motion.button>
                    </div>

                    <p className="ds-caption mt-3" id="newsletter-helper">
                      {newsletterContent.helperNote}
                    </p>

                    <div className="mt-4 min-h-12 break-words">
                      <AnimatePresence initial={false} mode="wait">
                        {error && (
                          <motion.p
                            className="flex items-start gap-2 ds-caption text-gold-ink"
                            exit="exit"
                            id="newsletter-error"
                            initial="hidden"
                            animate="visible"
                            key="newsletter-error"
                            role="alert"
                            variants={feedbackVariants}
                          >
                            <AlertCircle
                              aria-hidden="true"
                              className="mt-0.5 shrink-0"
                              size={16}
                            />
                            <span>{error}</span>
                          </motion.p>
                        )}

                        {feedback && (
                          <motion.p
                            aria-live="polite"
                            className="flex items-start gap-2 ds-caption text-gold-ink"
                            exit="exit"
                            id="newsletter-feedback"
                            initial="hidden"
                            animate="visible"
                            key="newsletter-feedback"
                            role="status"
                            variants={feedbackVariants}
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 shrink-0"
                              size={16}
                            />
                            <span>{feedback}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter
