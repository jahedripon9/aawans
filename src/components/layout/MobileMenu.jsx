import { useCallback, useEffect, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, X } from "lucide-react"
import motionTokens from "../../config/motion.js"
import { navigationCta } from "../../data/navigation.js"

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function MobileMenu({
  id,
  isOpen,
  items,
  activeHref,
  onClose,
  onNavigate,
  triggerRef,
}) {
  const panelRef = useRef(null)
  const firstLinkRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const duration = prefersReducedMotion ? 0 : motionTokens.duration.fast

  const handleKeyDown = useCallback(
    (event) => {
      if (!isOpen) return

      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll(focusableSelector),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (!panelRef.current.contains(activeElement)) {
        event.preventDefault()
        first.focus()
        return
      }

      if (event.shiftKey && activeElement === first) {
        event.preventDefault()
        last.focus()
        return
      }

      if (!event.shiftKey && activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    },
    [isOpen, onClose],
  )

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const frame = window.requestAnimationFrame(() => {
      firstLinkRef.current?.focus()
    })

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      triggerRef?.current?.focus()
    }
  }, [handleKeyDown, isOpen, triggerRef])

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[60] xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration, ease: motionTokens.ease }}
        >
          <button
            className="absolute inset-0 h-full w-full cursor-default bg-ink/30"
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute right-0 top-0 flex h-full w-11/12 max-w-sm flex-col overflow-y-auto border-l border-border bg-cream p-6 shadow-card-hover"
            initial={{
              x: prefersReducedMotion ? 0 : "100%",
              opacity: prefersReducedMotion ? 1 : 0,
            }}
            animate={{ x: 0, opacity: 1 }}
            exit={{
              x: prefersReducedMotion ? 0 : "100%",
              opacity: prefersReducedMotion ? 1 : 0,
            }}
            transition={{ duration, ease: motionTokens.ease }}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="ds-eyebrow">Menu</p>
              <button
                className="ds-icon-button"
                type="button"
                aria-label="Close navigation menu"
                onClick={onClose}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile sections" className="mt-8">
              <ul className="flex flex-col">
                {items.map((item, index) => (
                  <li key={item.href}>
                    <a
                      ref={index === 0 ? firstLinkRef : undefined}
                      className="ds-nav-link w-full justify-between border-b border-border py-3"
                      href={item.href}
                      aria-current={
                        activeHref === item.href ? "location" : undefined
                      }
                      onClick={onNavigate}
                    >
                      {item.label}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              className="ds-button ds-button--primary mt-8 w-full"
              href={navigationCta.href}
              aria-describedby="mobile-cta-note"
              onClick={onNavigate}
            >
              {navigationCta.label}
            </a>
            <p className="ds-caption mt-4" id="mobile-cta-note">
              {navigationCta.placeholderNote}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default MobileMenu
