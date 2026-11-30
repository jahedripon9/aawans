import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, BookOpen } from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
  motionTokens,
} from "../config/motion.js"
import { blogContent } from "../data/blog.js"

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

function Blog() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const { articles, cta, labels } = blogContent
  const hasDraft =
    blogContent.publicationStatus === "draft" ||
    articles.some((article) => article.status === "draft")
  const ctaUrl = cta ? getValidUrl(cta.href) : null
  const emptySlotCount = Math.max(0, 2 - articles.length)

  const articleVariants = {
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
      scale: prefersReducedMotion ? 1 : 1.03,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.reveal,
        ease: motionTokens.ease,
      },
    },
  }

  return (
    <section
      aria-describedby={
        hasDraft ? "blog-approval-note blog-image-note blog-draft-note" : "blog-image-note"
      }
      aria-labelledby="blog-title"
      className="ds-section scroll-mt-20 border-t border-border bg-canvas"
      id="blog"
    >
      <p className="sr-only" id="blog-approval-note">
        {blogContent.approvalNote}
      </p>
      <p className="sr-only" id="blog-image-note">
        {blogContent.imageAssetStatus}
      </p>

      <div className="ds-container min-w-0">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <motion.div
            className="min-w-0"
            initial="hidden"
            variants={revealVariants}
            viewport={{ amount: 0.2, once: true }}
            whileInView="visible"
          >
            <p className="ds-eyebrow">{blogContent.eyebrow}</p>
            <h2 className="ds-h2 mt-4" id="blog-title">
              {blogContent.title}
            </h2>
            <p className="ds-body mt-5">{blogContent.introduction}</p>
            {hasDraft && (
              <p className="ds-caption mt-3 text-gold-ink" id="blog-draft-note">
                {blogContent.publicationNote}
              </p>
            )}

            {cta && ctaUrl && (
              <div className="mt-8">
                <a className="ds-button ds-button--primary" href={ctaUrl}>
                  {cta.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                {cta.note && <p className="sr-only">{cta.note}</p>}
              </div>
            )}
          </motion.div>

          <motion.div
            className="grid min-w-0 gap-6 sm:grid-cols-2"
            initial="hidden"
            variants={staggerVariants}
            viewport={{ amount: 0.15, once: true }}
            whileInView="visible"
          >
            {articles.map((article) => {
              const titleId = `blog-article-${article.id}`
              const isApproved = article.status === "approved"
              const readMoreUrl = isApproved ? getValidUrl(article.readMoreUrl) : null
              const external = readMoreUrl ? isExternalUrl(readMoreUrl) : false
              const metadata = isApproved
                ? [
                    article.publishedAt
                      ? { label: labels.date, value: article.publishedAt }
                      : null,
                    article.author
                      ? { label: labels.author, value: article.author }
                      : null,
                  ].filter(Boolean)
                : []

              return (
                <motion.article
                  aria-labelledby={titleId}
                  className="ds-card group h-full min-w-0"
                  key={article.id}
                  variants={articleVariants}
                  whileHover="hover"
                >
                  <div className="ds-card__media">
                    <motion.div className="ds-card__media-inner" variants={mediaVariants}>
                      {article.image ? (
                        <img
                          alt={article.imageAlt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={article.image}
                          style={{ objectPosition: article.imagePosition }}
                        />
                      ) : (
                        <div
                          aria-label={article.imageAlt}
                          className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
                          role="img"
                        >
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-canvas/90 text-gold-deep shadow-soft ring-1 ring-gold/20">
                            <BookOpen size={26} strokeWidth={1.4} aria-hidden="true" />
                          </span>
                          <span className="ds-eyebrow">{article.placeholderLabel}</span>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  <div className="ds-card__body">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="ds-caption rounded-pill border border-border bg-cream-soft px-3 py-1 text-gold-ink">
                        {article.category}
                      </span>
                      <span
                        aria-label={`${labels.status}: ${article.status}`}
                        className="ds-caption text-gold-ink"
                      >
                        {article.status}
                      </span>
                    </div>

                    <h3 className="ds-h3" id={titleId}>
                      {article.title}
                    </h3>

                    <p className="text-sm leading-7 text-muted">{article.excerpt}</p>

                    {article.isPlaceholder && (
                      <p className="ds-caption text-gold-ink">{blogContent.draftNotice}</p>
                    )}

                    {(metadata.length > 0 || readMoreUrl) && (
                      <div className="mt-auto space-y-4 border-t border-border pt-4">
                        {metadata.length > 0 && (
                          <dl className="space-y-3">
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

                        {readMoreUrl && (
                          <motion.a
                            aria-label={`${labels.readMore}: ${article.title}`}
                            className="ds-text-link"
                            href={readMoreUrl}
                            rel={external ? "noopener noreferrer" : undefined}
                            target={external ? "_blank" : undefined}
                            transition={{
                              duration: prefersReducedMotion
                                ? 0
                                : motionTokens.duration.fast,
                              ease: motionTokens.ease,
                            }}
                            whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                          >
                            {labels.readMore}
                            <ArrowRight size={14} aria-hidden="true" />
                          </motion.a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              )
            })}

            {Array.from({ length: emptySlotCount }, (_, index) => {
              const slotId = `blog-empty-slot-${index + 1}`

              return (
                <motion.article
                  aria-labelledby={slotId}
                  className="ds-card ds-card--soft h-full border-dashed"
                  key={slotId}
                  variants={articleVariants}
                  whileHover="hover"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-4 px-8 py-12 text-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-canvas/90 text-gold-deep shadow-soft ring-1 ring-gold/20">
                      <BookOpen size={26} strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <h3 className="ds-h3" id={slotId}>
                      {labels.emptySlotTitle}
                    </h3>
                    <p className="ds-caption max-w-xs">
                      {labels.emptySlotDescription}
                    </p>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Blog
