import { motion, useReducedMotion } from "motion/react"
import { Scale } from "lucide-react"
import {
  createRevealVariants,
  createStaggerVariants,
} from "../../config/motion.js"
import { footerContent } from "../../data/footer.js"
import { brand, navigationItems } from "../../data/navigation.js"
import { practiceAreasContent } from "../../data/practiceAreas.js"

const focusLinkClass =
  "inline-flex min-h-11 items-center break-words text-cream/80 transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"

function getSafeHref(value) {
  if (typeof value !== "string") return null

  const trimmedHref = value.trim()
  if (!trimmedHref || trimmedHref === "#" || /^javascript:/i.test(trimmedHref)) {
    return null
  }

  return /^(https?:\/\/|#|\/)/i.test(trimmedHref) ? trimmedHref : null
}

function isExternalHref(href) {
  return /^https?:\/\//i.test(href)
}

function sanitizePhone(value) {
  return value.replace(/[^\d+]/g, "")
}

function buildContactLinks(contact) {
  if (!contact || typeof contact !== "object") return []

  return [
    contact.phone
      ? {
          id: "phone",
          text: contact.phone,
          label: `Call ${contact.phone}`,
          href: `tel:${sanitizePhone(contact.phone)}`,
        }
      : null,
    contact.email
      ? {
          id: "email",
          text: contact.email,
          label: `Email ${contact.email}`,
          href: `mailto:${contact.email}`,
        }
      : null,
    contact.whatsapp
      ? {
          id: "whatsapp",
          text: contact.whatsapp,
          label: `Message ${contact.whatsapp} on WhatsApp`,
          href: getSafeHref(`https://wa.me/${sanitizePhone(contact.whatsapp)}`),
          external: true,
        }
      : null,
  ].filter(Boolean)
}

function buildContactDetails(contact) {
  if (!contact || typeof contact !== "object") return []

  return [
    contact.address
      ? { id: "address", label: "Address", value: contact.address }
      : null,
    contact.hours
      ? { id: "hours", label: "Office hours", value: contact.hours }
      : null,
  ].filter(Boolean)
}

function buildSafeLinks(links) {
  if (!Array.isArray(links)) return []

  return links
    .map((link) => {
      const href = getSafeHref(link?.href)
      if (!href) return null

      return {
        ...link,
        href,
        external: isExternalHref(href),
      }
    })
    .filter(Boolean)
}

function Footer() {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const revealVariants = createRevealVariants(prefersReducedMotion)
  const staggerVariants = createStaggerVariants(prefersReducedMotion)
  const currentYear = new Date().getFullYear()

  const verifiedHrefs = footerContent.verifiedSectionHrefs
  const brandHref = verifiedHrefs.includes(brand.homeHref) ? brand.homeHref : null
  const quickLinks = [...navigationItems, ...footerContent.additionalNavigationItems].filter(
    (item) => verifiedHrefs.includes(item.href),
  )
  const practiceAreaHref = verifiedHrefs.includes(footerContent.practiceAreaHref)
    ? footerContent.practiceAreaHref
    : null
  const contactLinks = buildContactLinks(footerContent.contact).filter((link) => link.href)
  const contactDetails = buildContactDetails(footerContent.contact)
  const socialLinks = buildSafeLinks(footerContent.socialLinks)
  const legalLinks = buildSafeLinks(footerContent.legalLinks)

  const brandMark = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ink text-gold">
        <Scale size={20} aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-2xl leading-none text-cream" id="footer-brand-name">
          {brand.name}
        </span>
        <span className="mt-1 text-xs uppercase tracking-[0.16em] text-cream/60">
          {brand.descriptor}
        </span>
      </span>
    </>
  )

  return (
    <footer
      id="contact"
      aria-label={footerContent.ariaLabels.footer}
      className="scroll-mt-20 border-t border-gold/20 bg-ink text-cream"
    >
      <div className="ds-container min-w-0">
        <motion.div
          className="grid gap-10 py-12 md:grid-cols-2 xl:grid-cols-4 xl:gap-8"
          initial="hidden"
          variants={staggerVariants}
          viewport={{ amount: 0.1, once: true }}
          whileInView="visible"
        >
          <motion.div className="min-w-0 xl:col-span-2" variants={revealVariants}>
            {brandHref ? (
              <a
                aria-labelledby="footer-brand-name"
                className="inline-flex min-h-11 items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                href={brandHref}
              >
                {brandMark}
              </a>
            ) : (
              <div className="inline-flex items-center gap-3">{brandMark}</div>
            )}
            <p className="mt-5 max-w-xl text-sm leading-7 text-cream/70" id="footer-description">
              {footerContent.description}
            </p>
          </motion.div>

          <motion.nav
            aria-labelledby="footer-navigation-heading"
            className="min-w-0"
            variants={revealVariants}
          >
            <h2 className="font-display text-lg text-cream" id="footer-navigation-heading">
              {footerContent.navigationHeading}
            </h2>
            <span aria-hidden="true" className="mt-3 block h-px w-10 bg-gold/70" />
            <ul className="mt-4 grid gap-1">
              {quickLinks.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <a className={focusLinkClass} href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.nav
            aria-labelledby="footer-practice-heading"
            className="min-w-0"
            variants={revealVariants}
          >
            <h2 className="font-display text-lg text-cream" id="footer-practice-heading">
              {footerContent.practiceHeading}
            </h2>
            <span aria-hidden="true" className="mt-3 block h-px w-10 bg-gold/70" />
            {practiceAreaHref && (
              <a className={`${focusLinkClass} mt-4`} href={practiceAreaHref}>
                {footerContent.practiceLinkLabel}
              </a>
            )}
            <ul className="mt-3 grid gap-1">
              {practiceAreasContent.areas.map((area) => (
                <li key={area.id}>
                  {practiceAreaHref ? (
                    <a className={focusLinkClass} href={practiceAreaHref}>
                      {area.title}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-11 items-center break-words text-cream/80">
                      {area.title}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-6 text-cream/60">
              {footerContent.practiceDraftNote}
            </p>
          </motion.nav>

          {contactLinks.length > 0 && (
            <motion.section
              aria-labelledby="footer-contact-heading"
              className="min-w-0"
              variants={revealVariants}
            >
              <h2 className="font-display text-lg text-cream" id="footer-contact-heading">
                {footerContent.contactHeading}
              </h2>
              <span aria-hidden="true" className="mt-3 block h-px w-10 bg-gold/70" />
              <ul className="mt-4 grid gap-2">
                {contactLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      aria-label={link.label}
                      className={focusLinkClass}
                      href={link.href}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      target={link.external ? "_blank" : undefined}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
              {contactDetails.map((detail) => (
                <div className="mt-3 min-w-0" key={detail.id}>
                  <p className="text-xs uppercase tracking-[0.16em] text-cream/60">
                    {detail.label}
                  </p>
                  <p className="mt-1 break-words text-sm leading-6 text-cream/80">
                    {detail.value}
                  </p>
                </div>
              ))}
            </motion.section>
          )}

          {socialLinks.length > 0 && (
            <motion.nav
              aria-label={footerContent.ariaLabels.social}
              className="min-w-0"
              variants={revealVariants}
            >
              <h2 className="font-display text-lg text-cream" id="footer-social-heading">
                {footerContent.socialHeading}
              </h2>
              <span aria-hidden="true" className="mt-3 block h-px w-10 bg-gold/70" />
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a
                      aria-label={link.label}
                      className={focusLinkClass}
                      href={link.href}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      target={link.external ? "_blank" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}

          {legalLinks.length > 0 && (
            <motion.nav
              aria-label={footerContent.ariaLabels.legal}
              className="min-w-0"
              variants={revealVariants}
            >
              <h2 className="font-display text-lg text-cream" id="footer-legal-heading">
                {footerContent.legalHeading}
              </h2>
              <span aria-hidden="true" className="mt-3 block h-px w-10 bg-gold/70" />
              <ul className="mt-4 grid gap-1">
                {legalLinks.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a
                      aria-label={link.label}
                      className={focusLinkClass}
                      href={link.href}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      target={link.external ? "_blank" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </motion.div>

        <motion.div
          className="flex flex-col gap-3 border-t border-gold/20 py-6 sm:flex-row sm:items-center sm:justify-between"
          initial="hidden"
          variants={revealVariants}
          viewport={{ amount: 0.1, once: true }}
          whileInView="visible"
        >
          <p className="break-words text-xs text-cream/70">
            © {currentYear} {brand.name}. {footerContent.copyrightNote}
          </p>
          <p className="break-words text-xs text-cream/60">
            {footerContent.availabilityNote}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
