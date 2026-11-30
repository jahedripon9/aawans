import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Scale } from "lucide-react"
import {
  createMediaRevealVariants,
  createRevealVariants,
  createStaggerVariants,
} from "../config/motion.js"
import { attorneyProfilesContent } from "../data/attorneys.js"

function getValidUrl(value) {
  if (typeof value !== "string") return null

  const trimmedUrl = value.trim()
  if (!trimmedUrl || trimmedUrl === "#" || /^javascript:/i.test(trimmedUrl)) {
    return null
  }

  return trimmedUrl
}

function isExternalUrl(url) {
  return /^https?:\/\//i.test(url)
}

function AttorneyProfiles() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const mediaVariants = createMediaRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const { profiles, cta, labels } = attorneyProfilesContent
  const hasDraftProfiles =
    attorneyProfilesContent.publicationStatus === "draft" ||
    profiles.some((profile) => profile.status === "draft")
  const ctaUrl = cta ? getValidUrl(cta.href) : null
  const primaryProfile = profiles[0]
  const primaryVisual = primaryProfile?.visual ?? {
    image: null,
    alt: "Placeholder attorney portrait panel awaiting an approved local portrait",
    imagePosition: "center",
    placeholderLabel: labels.pending,
  }

  return (
    <section
      id="attorneys"
      aria-labelledby="attorneys-title"
      aria-describedby={
        hasDraftProfiles ? "attorneys-approval-note attorneys-draft-note" : undefined
      }
      className="ds-section scroll-mt-20 border-t border-border bg-canvas"
    >
      <p className="sr-only" id="attorneys-approval-note">
        {attorneyProfilesContent.approvalNote}
      </p>

      <div className="ds-container min-w-0">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <motion.div
            className="relative mx-auto w-full max-w-lg min-w-0"
            variants={mediaVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="relative mx-auto aspect-square w-[78%] max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-border bg-cream-soft/70"
              />
              <div className="absolute inset-0 overflow-hidden rounded-full border border-gold/25 bg-cream-soft shadow-medium ring-4 ring-canvas">
                {primaryVisual.image ? (
                  <img
                    alt={primaryVisual.alt}
                    className="h-full w-full object-cover"
                    src={primaryVisual.image}
                    style={{ objectPosition: primaryVisual.imagePosition }}
                  />
                ) : (
                  <div
                    aria-label={primaryVisual.alt}
                    className="flex h-full w-full flex-col items-center justify-center gap-4 px-8 text-center"
                    role="img"
                  >
                    <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-canvas/90 text-gold-deep shadow-soft ring-1 ring-gold/20">
                      <Scale size={38} strokeWidth={1.2} aria-hidden="true" />
                    </span>
                    <span className="ds-eyebrow">{primaryVisual.placeholderLabel}</span>
                  </div>
                )}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute right-0 top-3 flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-sand shadow-soft sm:h-24 sm:w-24"
            >
              <Scale size={28} strokeWidth={1.2} className="text-gold-deep" />
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-3 left-0 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-cream shadow-soft sm:h-20 sm:w-20"
            >
              <span className="font-display text-2xl leading-none text-gold-deep sm:text-3xl">
                &sect;
              </span>
            </div>
          </motion.div>

          <motion.div
            className="min-w-0"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="ds-eyebrow">{attorneyProfilesContent.eyebrow}</p>
            <h2 className="ds-h2 mt-4" id="attorneys-title">
              {attorneyProfilesContent.title}
            </h2>
            <p className="ds-body mt-5">{attorneyProfilesContent.introduction}</p>
            {hasDraftProfiles && (
              <p className="ds-caption mt-3 text-gold-ink" id="attorneys-draft-note">
                Draft profiles — lawyer approval required before publication.
              </p>
            )}

            <motion.div
              className="mt-8 space-y-4"
              variants={staggerVariants}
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
                  <motion.article
                    aria-labelledby={nameId}
                    className="ds-surface ds-surface--cream-soft ds-shadow-soft min-w-0 p-6"
                    key={profile.id}
                    variants={revealVariants}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="ds-caption text-gold-ink">{profile.designation}</p>
                      <span className="ds-caption rounded-pill border border-border bg-canvas px-3 py-1 text-gold-ink">
                        {profile.status}
                      </span>
                    </div>

                    <h3 className="ds-h3 mt-4" id={nameId}>
                      {profile.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted">{profile.biography}</p>

                    {profile.isPlaceholder && (
                      <p className="ds-caption mt-3 text-gold-ink">
                        {attorneyProfilesContent.draftNotice}
                      </p>
                    )}

                    <dl className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                      <div className="min-w-0">
                        <dt className="ds-caption text-gold-ink">{labels.expertise}</dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {expertiseValue}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="ds-caption text-gold-ink">{labels.qualifications}</dt>
                        <dd className="mt-1 text-sm font-medium text-ink">
                          {qualificationsValue}
                        </dd>
                      </div>
                    </dl>

                    {links.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                        {links.map((link) => {
                          const href = getValidUrl(link.href)
                          if (!href) return null
                          const external = isExternalUrl(href)

                          return (
                            <li key={`${link.href}-${link.label}`}>
                              <a
                                aria-label={link.label}
                                className="ds-text-link"
                                href={href}
                                rel={external ? "noopener noreferrer" : undefined}
                                target={external ? "_blank" : undefined}
                              >
                                {link.label}
                                <ArrowRight size={14} aria-hidden="true" />
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    )}

                    <p className="sr-only">{visual.alt}</p>
                  </motion.article>
                )
              })}
            </motion.div>

            {cta && ctaUrl && (
              <motion.div
                className="mt-8"
                variants={revealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <a className="ds-button ds-button--primary" href={ctaUrl}>
                  {cta.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                {cta.note && <p className="sr-only">{cta.note}</p>}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AttorneyProfiles
