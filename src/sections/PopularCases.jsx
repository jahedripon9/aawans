import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, FileText } from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
} from "../config/motion.js"
import { popularCasesContent } from "../data/popularCases.js"

function PopularCases() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const { cases, cta, labels } = popularCasesContent
  const hasDraftCases =
    popularCasesContent.publicationStatus === "draft" ||
    cases.some((caseItem) => caseItem.status === "draft")
  const isSingleCase = cases.length === 1
  const gridClassName = isSingleCase
    ? "mx-auto mt-12 w-full max-w-md"
    : "mt-12 grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3"
  const iconHoverClass = prefersReducedMotion
    ? ""
    : "transition-transform group-hover:-translate-y-1"

  return (
    <section
      id="popular-cases"
      aria-labelledby="popular-cases-title"
      aria-describedby={
        hasDraftCases
          ? "popular-cases-approval-note popular-cases-confidentiality-note popular-cases-draft-note"
          : "popular-cases-confidentiality-note"
      }
      className="ds-section scroll-mt-20 border-t border-border bg-cream-soft"
    >
      <p className="sr-only" id="popular-cases-approval-note">
        {popularCasesContent.approvalNote}
      </p>
      <p className="sr-only" id="popular-cases-confidentiality-note">
        {popularCasesContent.confidentialityNote}
      </p>

      <div className="ds-container min-w-0">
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
          <p className="ds-body mx-auto mt-5">
            {popularCasesContent.introduction}
          </p>
          {hasDraftCases && (
            <p
              className="ds-caption mt-3 text-gold-ink"
              id="popular-cases-draft-note"
            >
              Draft cases — lawyer approval and publication authorization required.
            </p>
          )}
        </motion.div>

        <motion.div
          className={gridClassName}
          variants={isSingleCase ? revealVariants : staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {cases.map((caseItem) => {
            const titleId = `popular-case-${caseItem.id}`
            const isApproved = caseItem.status === "approved"
            const metadata = [
              { label: labels.caseType, value: caseItem.caseType },
              isApproved && caseItem.court
                ? { label: labels.court, value: caseItem.court }
                : null,
              isApproved && caseItem.year != null
                ? { label: labels.year, value: String(caseItem.year) }
                : null,
              isApproved && caseItem.caseStatus
                ? { label: labels.caseStatus, value: caseItem.caseStatus }
                : null,
              isApproved && caseItem.outcome
                ? { label: labels.outcome, value: caseItem.outcome }
                : null,
            ].filter(Boolean)

            return (
              <motion.div
                className="h-full min-w-0"
                key={caseItem.id}
                variants={revealVariants}
              >
                <article
                  aria-labelledby={titleId}
                  className="ds-card group h-full"
                >
                  <div className="ds-card__media ds-card__media--wide">
                    <div className="ds-card__media-inner">
                      {caseItem.image ? (
                        <img
                          alt={caseItem.imageAlt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={caseItem.image}
                          style={{ objectPosition: caseItem.imagePosition }}
                        />
                      ) : (
                        <div
                          aria-label={caseItem.imageAlt}
                          className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
                          role="img"
                        >
                          <span
                            className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-canvas/90 text-gold-deep shadow-soft ring-1 ring-gold/20 ${iconHoverClass}`}
                          >
                            <FileText size={26} strokeWidth={1.4} aria-hidden="true" />
                          </span>
                          <span className="ds-eyebrow">
                            {caseItem.placeholderLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="ds-card__body">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="ds-caption rounded-pill border border-border bg-cream-soft px-3 py-1 text-gold-ink">
                        {caseItem.category}
                      </span>
                      <span
                        aria-label={`Publication status: ${caseItem.status}`}
                        className="ds-caption text-gold-ink"
                      >
                        {caseItem.status}
                      </span>
                    </div>

                    <h3 className="ds-h3" id={titleId}>
                      {caseItem.title}
                    </h3>

                    <p className="text-sm leading-7 text-muted">
                      {caseItem.description}
                    </p>

                    {caseItem.isPlaceholder && (
                      <p className="ds-caption text-gold-ink">
                        {popularCasesContent.draftNotice}
                      </p>
                    )}

                    <dl className="mt-auto space-y-3 border-t border-border pt-4">
                      {metadata.map((item) => (
                        <div className="min-w-0" key={item.label}>
                          <dt className="ds-caption text-gold-ink">{item.label}</dt>
                          <dd className="mt-1 text-sm font-medium text-ink">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </motion.div>
            )
          })}
        </motion.div>

        {cta && (
          <motion.div
            className="mt-10 text-center"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <a className="ds-button ds-button--primary" href={cta.href}>
              {cta.label}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            {cta.note && <p className="sr-only">{cta.note}</p>}
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default PopularCases
