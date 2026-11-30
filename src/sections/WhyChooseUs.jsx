import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Compass, MessageCircle, Scale } from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
} from "../config/motion.js"
import { whyChooseUsContent } from "../data/whyChooseUs.js"

const iconByName = {
  Compass,
  MessageCircle,
  Scale,
}

function WhyChooseUs() {
  const [failedIconIds, setFailedIconIds] = useState({})
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)

  const handleIconError = (featureId) => {
    setFailedIconIds((current) => ({ ...current, [featureId]: true }))
  }

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      aria-describedby="why-choose-us-placeholder-note"
      className="scroll-mt-20 bg-canvas"
    >
      <p className="sr-only" id="why-choose-us-placeholder-note">
        {whyChooseUsContent.introduction} {whyChooseUsContent.placeholderNote}
      </p>

      <div className="ds-container min-w-0 py-10 lg:py-12">
        <h2 className="sr-only" id="why-choose-us-title">
          {whyChooseUsContent.title}
        </h2>

        <motion.div
          className="grid gap-8 lg:grid-cols-3 lg:gap-10"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {whyChooseUsContent.features.map((feature) => {
            const Icon = iconByName[feature.fallbackIcon] ?? Scale
            const showImage = Boolean(feature.iconUrl) && !failedIconIds[feature.id]

            return (
              <motion.div
                className="min-w-0"
                key={feature.id}
                variants={revealVariants}
              >
                <article className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream text-gold-deep ring-1 ring-gold/20">
                    {showImage ? (
                      <img
                        alt={feature.iconAlt}
                        aria-hidden={feature.iconAlt === "" ? "true" : undefined}
                        className="h-7 w-7 object-contain"
                        decoding="async"
                        loading="lazy"
                        onError={() => handleIconError(feature.id)}
                        src={feature.iconUrl}
                      />
                    ) : (
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <h3 className="ds-h3">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {feature.description}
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

export default WhyChooseUs
