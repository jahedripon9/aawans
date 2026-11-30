import { useCallback, useEffect, useId, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Menu, Scale } from "lucide-react"
import motionTokens from "../../config/motion.js"
import { brand, navigationCta, navigationItems } from "../../data/navigation.js"
import MobileMenu from "./MobileMenu.jsx"

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(
    () => window.location.hash || brand.homeHref,
  )
  const menuId = useId()
  const triggerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const closeMenu = useCallback(() => setIsOpen(false), [])

  const handleNavigate = useCallback((href) => {
    setActiveHref(href)
    setIsOpen(false)
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHref(window.location.hash || brand.homeHref)
    }

    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)")

    const handleChange = (event) => {
      if (event.matches) closeMenu()
    }

    desktopQuery.addEventListener("change", handleChange)
    return () => desktopQuery.removeEventListener("change", handleChange)
  }, [closeMenu])

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border bg-cream/95 backdrop-blur-sm"
      initial={{
        opacity: 0,
        y: prefersReducedMotion ? 0 : -12,
      }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : motionTokens.duration.fast,
        ease: motionTokens.ease,
      }}
    >
      <div className="ds-container flex min-h-20 items-center justify-between gap-4">
        <a
          className="flex min-h-11 items-center gap-3"
          href={brand.homeHref}
          onClick={() => handleNavigate(brand.homeHref)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-sand text-gold-deep">
            <Scale size={20} aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-2xl leading-none text-ink">
              {brand.name}
            </span>
            <span className="ds-caption">{brand.descriptor}</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden xl:block">
          <ul className="flex items-center gap-4 2xl:gap-6">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  className="ds-nav-link whitespace-nowrap"
                  href={item.href}
                  aria-current={
                    activeHref === item.href ? "location" : undefined
                  }
                  onClick={() => handleNavigate(item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="ds-button ds-button--primary hidden xl:inline-flex"
            href={navigationCta.href}
            aria-describedby="navbar-cta-note"
            onClick={() => handleNavigate(navigationCta.href)}
          >
            {navigationCta.label}
          </a>
          <p className="sr-only" id="navbar-cta-note">
            {navigationCta.placeholderNote}
          </p>
          <button
            ref={triggerRef}
            className="ds-icon-button xl:hidden"
            type="button"
            aria-label="Open navigation menu"
            aria-controls={isOpen ? menuId : undefined}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu
        id={menuId}
        isOpen={isOpen}
        items={navigationItems}
        activeHref={activeHref}
        onClose={closeMenu}
        onNavigate={closeMenu}
        triggerRef={triggerRef}
      />
    </motion.header>
  )
}

export default Navbar
