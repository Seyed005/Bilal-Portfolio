import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Command, Search, X } from 'lucide-react'
import { navLinks, profile } from '../../data/portfolio'
import { useOverlay } from '../../hooks/useOverlay'

const actions = [
  ...navLinks.map((item) => ({ id: item.href, label: item.label, href: item.href, kind: 'Section' })),
  { id: 'github', label: 'Open GitHub profile', href: profile.socials.github, kind: 'External', external: true },
]

export default function SiteCommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const results = useMemo(() => actions.filter((item) => `${item.label} ${item.kind}`.toLowerCase().includes(query.trim().toLowerCase())), [query])
  useOverlay(open, dialogRef, () => setOpen(false), inputRef)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(true)
      } else if (event.key === 'Escape') setOpen(false)
    }
    const openFromNav = () => setOpen(true)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('open-site-command', openFromNav)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('open-site-command', openFromNav)
    }
  }, [])

  useEffect(() => {
    if (!open) { setQuery(''); setActiveIndex(0); return }
    const id = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => window.cancelAnimationFrame(id)
  }, [open])

  const choose = (item) => {
    setOpen(false)
    if (item.href.startsWith('#')) {
      window.setTimeout(() => document.querySelector(item.href)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 0)
    }
  }
  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown' && results.length) { event.preventDefault(); setActiveIndex((index) => (index + 1) % results.length) }
    if (event.key === 'ArrowUp' && results.length) { event.preventDefault(); setActiveIndex((index) => (index - 1 + results.length) % results.length) }
    if (event.key === 'Enter' && results[activeIndex]) { event.preventDefault(); choose(results[activeIndex]) }
  }

  return (
    <AnimatePresence>
      {open && <motion.div className="architect-command-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}>
        <motion.section ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Navigate the portfolio" className="architect-command-panel" initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.99 }} transition={{ duration: reduceMotion ? 0 : 0.18 }}>
          <label className="architect-command-input"><Search size={17} /><span className="sr-only">Find a section or action</span><input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0) }} onKeyDown={onInputKeyDown} placeholder="Find a section or action…" /><kbd>ESC</kbd></label>
          <p className="architect-overline architect-command-label">NAVIGATE · SELECT A DESTINATION</p>
          <div className="architect-command-results">{results.map((item, index) => <a key={item.id} href={item.href} download={item.download || undefined} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined} className={index === activeIndex ? 'is-active' : ''} onMouseEnter={() => setActiveIndex(index)} onClick={(event) => { if (item.href.startsWith('#')) { event.preventDefault(); choose(item) } else setOpen(false) }}><span className="architect-command-icon">{item.external ? <ArrowUpRight size={15} /> : <Command size={15} />}</span><b>{item.label}</b><small>{item.kind}</small><span className="architect-command-return">↵</span></a>)}{!results.length && <p className="architect-command-empty">No matching destination.</p>}</div>
          <footer className="architect-command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><button type="button" onClick={() => setOpen(false)} aria-label="Close navigation palette"><X size={15} /></button></footer>
        </motion.section>
      </motion.div>}
    </AnimatePresence>
  )
}
