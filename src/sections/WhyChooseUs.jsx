import { motion, useReducedMotion } from "motion/react"
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  Handshake,
  MessageCircle,
  Scale,
  ShieldCheck,
} from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
} from "../config/motion.js"
import { whyChooseUsContent } from "../data/whyChooseUs.js"

const iconByName = {
  BookOpen,
  ClipboardCheck,
  Compass,
  Handshake,
  MessageCircle,
  ShieldCheck,
}

function WhyChooseUs() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      aria-describedby="why-choose-us-placeholder-note"
      className="ds-section scroll-mt-20 border-t border-border bg-canvas"
    >
      <p className="sr-only" id="why-choose-us-placeholder-note">
        {whyChooseUsContent.placeholderNote}
      </p>

      <div className="ds-container min-w-0">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="ds-eyebrow">{whyChooseUsContent.eyebrow}</p>
          <h2 className="ds-h2 mt-4" id="why-choose-us-title">
            {whyChooseUsContent.title}
          </h2>
          <p className="ds-body mx-auto mt-5">
            {whyChooseUsContent.introduction}
          </p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {whyChooseUsContent.features.map((feature) => {
            const Icon = iconByName[feature.icon] ?? Scale

            return (
              <motion.div
                className="h-full min-w-0"
                key={feature.id}
                variants={revealVariants}
              >
                <article className="ds-card ds-card--soft group h-full">
                  <div className="ds-card__body">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-cream text-gold-deep ring-1 ring-gold/20 transition-colors group-hover:bg-gold/20">
                      <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="ds-h3 mt-2">{feature.title}</h3>
                    <p className="text-sm leading-7 text-muted">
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
