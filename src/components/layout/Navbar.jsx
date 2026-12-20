import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Command, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/portfolio'
import { useScrolled } from '../../hooks/useScroll'
import Container from '../ui/Container'
import ThemeToggle from '../ui/ThemeToggle'
import { useOverlay } from '../../hooks/useOverlay'

export default function Navbar() {
  const scrolled = useScrolled()
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuRef = useRef(null)
  const menuTriggerRef = useRef(null)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useOverlay(open, menuRef, () => setOpen(false), menuTriggerRef)

  useEffect(() => {
    if (!isHome || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(`#${visible.target.id}`)
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.2, 0.5, 0.8] })
    const observeSections = () => {
      navLinks.map(({ href }) => document.querySelector(href)).filter(Boolean).forEach((section) => observer.observe(section))
    }
    observeSections()
    const mountObserver = new MutationObserver(observeSections)
    mountObserver.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true })
    return () => { observer.disconnect(); mountObserver.disconnect() }
  }, [isHome])

  const openCommandPalette = () => window.dispatchEvent(new Event('open-site-command'))

  const resolveHref = (href) => {
    if (href.startsWith('#')) {
      return isHome ? href : `/${href}`
    }
    return href
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line glass'
          : 'bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between sm:h-[4.25rem]">
        <Link
          to="/"
          className="tactical-nav-brand"
          onClick={() => setOpen(false)}
        >
          <span className="tactical-nav-fullname">SEYED ISMAIL BILAL<span aria-hidden="true">.</span></span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={resolveHref(link.href)}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2 }}
              aria-current={activeSection === link.href ? 'location' : undefined}
              className={`nav-link relative px-3 py-2 text-sm text-muted transition-colors hover:text-ink ${activeSection === link.href ? 'is-active' : ''}`}
            >
              {link.label}
              <span aria-hidden="true" className="nav-link-underline" />
            </motion.a>
          ))}
          <div className="ml-2 flex items-center gap-2">
            <button type="button" className="architect-command-trigger" onClick={openCommandPalette} aria-label="Open navigation palette (Ctrl K)" title="Search the portfolio · Ctrl/⌘ K"><Command size={15} /><kbd>⌘K</kbd></button>
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <button type="button" className="architect-command-trigger" onClick={openCommandPalette} aria-label="Open navigation palette"><Command size={15} /></button>
          <ThemeToggle className="size-11 xl:size-10" />
          <button
            ref={menuTriggerRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            className="mobile-nav-panel border-b border-line glass xl:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={resolveHref(link.href)}
                  initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: reduceMotion ? 0 : navLinks.indexOf(link) * 0.035 }}
                  whileHover={reduceMotion ? undefined : { x: 5 }}
                  aria-current={activeSection === link.href ? 'location' : undefined}
                  className={`mobile-nav-link px-3 py-3 text-base text-ink ${activeSection === link.href ? 'is-active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
