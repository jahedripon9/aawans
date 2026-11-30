import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Scale } from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
} from "../config/motion.js"
import { attorneyProfilesContent } from "../data/attorneys.js"

function AttorneyProfiles() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const { profiles, cta, labels } = attorneyProfilesContent
  const hasDraftProfiles =
    attorneyProfilesContent.publicationStatus === "draft" ||
    profiles.some((profile) => profile.status === "draft")
  const isSingleProfile = profiles.length === 1
  const gridClassName = isSingleProfile
    ? "mx-auto mt-12 w-full max-w-md"
    : "mt-12 grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-3"

  return (
    <section
      id="attorneys"
      aria-labelledby="attorneys-title"
      aria-describedby={hasDraftProfiles ? "attorneys-approval-note attorneys-draft-note" : undefined}
      className="ds-section scroll-mt-20 border-t border-border bg-canvas"
    >
      <p className="sr-only" id="attorneys-approval-note">
        {attorneyProfilesContent.approvalNote}
      </p>

      <div className="ds-container min-w-0">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="ds-eyebrow">{attorneyProfilesContent.eyebrow}</p>
          <h2 className="ds-h2 mt-4" id="attorneys-title">
            {attorneyProfilesContent.title}
          </h2>
          <p className="ds-body mx-auto mt-5">
            {attorneyProfilesContent.introduction}
          </p>
          {hasDraftProfiles && (
            <p className="ds-caption mt-3 text-gold-ink" id="attorneys-draft-note">
              Draft profiles — lawyer approval required before publication.
            </p>
          )}
        </motion.div>

        <motion.div
          className={gridClassName}
          variants={isSingleProfile ? revealVariants : staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {profiles.map((profile) => {
            const { visual, links, expertise, qualifications } = profile
            const nameId = `attorney-${profile.id}`
            const expertiseValue = expertise.length
              ? expertise.join(", ")
              : labels.pending
            const qualificationsValue = qualifications.length
              ? qualifications.join(", ")
              : labels.noneSupplied

            return (
              <motion.div
                className="h-full min-w-0"
                key={profile.id}
                variants={revealVariants}
              >
                <article
                  aria-labelledby={nameId}
                  className="ds-card ds-card--soft group h-full"
                >
                  <div className="ds-card__media ds-attorney-media">
                    <div className="ds-card__media-inner">
                      {visual.image ? (
                        <img
                          alt={visual.alt}
                          className="h-full w-full object-cover"
                          src={visual.image}
                          style={{ objectPosition: visual.imagePosition }}
                        />
                      ) : (
                        <div
                          aria-label={visual.alt}
                          className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center"
                          role="img"
                        >
                          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-canvas/90 text-gold-deep shadow-soft ring-1 ring-gold/20">
                            <Scale size={30} strokeWidth={1.3} aria-hidden="true" />
                          </span>
                          <span className="ds-eyebrow">
                            {visual.placeholderLabel}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="ds-card__body">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <p className="ds-caption text-gold-ink">
                        {profile.designation}
                      </p>
                      <span className="ds-caption rounded-pill border border-border bg-canvas px-3 py-1 text-gold-ink">
                        {profile.status}
                      </span>
                    </div>

                    <h3 className="ds-h3" id={nameId}>
                      {profile.name}
                    </h3>

                    <p className="text-sm leading-7 text-muted">
                      {profile.biography}
                    </p>

                    {profile.isPlaceholder && (
                      <p className="ds-caption text-gold-ink">
                        {attorneyProfilesContent.draftNotice}
                      </p>
                    )}

                    <div className="mt-auto space-y-4 border-t border-border pt-4">
                      <dl className="space-y-3">
                        <div className="min-w-0">
                          <dt className="ds-caption text-gold-ink">
                            {labels.expertise}
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-ink">
                            {expertiseValue}
                          </dd>
                        </div>
                        <div className="min-w-0">
                          <dt className="ds-caption text-gold-ink">
                            {labels.qualifications}
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-ink">
                            {qualificationsValue}
                          </dd>
                        </div>
                      </dl>

                      {links.length > 0 && (
                        <ul className="flex flex-wrap gap-x-4 gap-y-2">
                          {links.map((link) => (
                            <li key={link.href}>
                              <a
                                aria-label={link.label}
                                className="ds-text-link"
                                href={link.href}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                target={link.external ? "_blank" : undefined}
                              >
                                {link.label}
                                <ArrowRight size={14} aria-hidden="true" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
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

export default AttorneyProfiles
