export const motionTokens = Object.freeze({
  duration: {
    fast: 0.24,
    reveal: 0.65,
  },
  ease: [0.22, 1, 0.36, 1],
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  stagger: {
    card: 0.08,
  },
  distance: {
    reveal: 16,
    card: 12,
  },
  reducedMotion: {
    duration: 0,
    distance: 0,
  },
})

export function createRevealVariants(prefersReducedMotion) {
  return {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : motionTokens.distance.reveal,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.reveal,
        ease: motionTokens.ease,
      },
    },
  }
}

export function createStaggerVariants(prefersReducedMotion) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : motionTokens.stagger.card,
        delayChildren: prefersReducedMotion ? 0 : 0.04,
      },
    },
  }
}

export function createMediaRevealVariants(prefersReducedMotion) {
  return {
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : -24,
      scale: prefersReducedMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : motionTokens.duration.reveal,
        ease: motionTokens.ease,
      },
    },
  }
}

export default motionTokens
