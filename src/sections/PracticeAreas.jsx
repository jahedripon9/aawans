import { motion, useReducedMotion } from "motion/react"
import {
  BriefcaseBusiness,
  Building2,
  FileText,
  HeartPulse,
  Scale,
  UsersRound,
} from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
} from "../config/motion.js"
import { practiceAreasContent } from "../data/practiceAreas.js"

const iconByName = {
  BriefcaseBusiness,
  Building2,
  FileText,
  HeartPulse,
  Scale,
  UsersRound,
}

function PracticeAreas() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const iconHoverClass = prefersReducedMotion
    ? ""
    : "transition-transform group-hover:-translate-y-1"

  return (
    <section
      id="practice-areas"
      aria-labelledby="practice-areas-title"
      aria-describedby="practice-areas-approval-note practice-areas-draft-note"
      className="ds-section scroll-mt-20 border-t border-border bg-cream-soft"
    >
      <p className="sr-only" id="practice-areas-approval-note">
        {practiceAreasContent.approvalNote}
      </p>

      <div className="ds-container min-w-0">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="ds-eyebrow">{practiceAreasContent.eyebrow}</p>
          <h2 className="ds-h2 mt-4" id="practice-areas-title">
            {practiceAreasContent.title}
          </h2>
          <p className="ds-body mx-auto mt-5">
            {practiceAreasContent.introduction}
          </p>
          <p
            className="ds-caption mt-3 text-gold-ink"
            id="practice-areas-draft-note"
          >
            Draft content — lawyer approval required before publication.
          </p>
        </motion.div>

        <motion.div
          className="mt-12 grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {practiceAreasContent.areas.map((area) => {
            const Icon = iconByName[area.icon] ?? Scale
            const titleId = `practice-area-${area.id}`

            return (
              <motion.div
                className="h-full min-w-0"
                key={area.id}
                variants={revealVariants}
              >
                <article className="ds-card group h-full" aria-labelledby={titleId}>
                  <div className="ds-card__body">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream text-gold-deep ring-1 ring-gold/20 ${iconHoverClass}`}
                      >
                        <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="ds-caption rounded-pill border border-border bg-cream-soft px-3 py-1 text-gold-ink">
                        {area.status}
                      </span>
                    </div>
                    <h3 className="ds-h3 mt-2" id={titleId}>
                      {area.title}
                    </h3>
                    <p className="text-sm leading-7 text-muted">
                      {area.description}
                    </p>
                  </div>
                </article>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default PracticeAreas
