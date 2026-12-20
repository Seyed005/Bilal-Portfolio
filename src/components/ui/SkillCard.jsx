import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Code2, Network, Plus, ShieldCheck, Terminal } from 'lucide-react'
import Reveal from './Reveal'

const categoryIcons = {
  'Security & Assessment': ShieldCheck,
  Programming: Code2,
  'Security Tools': Terminal,
  'Systems & Networking': Network,
}

export default function SkillCard({ category, items, index = 0 }) {
  const reduceMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()
  const Icon = categoryIcons[category] ?? ShieldCheck

  return (
    <Reveal delay={index * 0.06}>
      <motion.article
        whileHover={reduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`glass-card group skill-card h-full overflow-hidden rounded-2xl ${isOpen ? 'skill-card-open' : ''}`}
      >
        <button
          type="button"
          className="skill-card-trigger w-full p-6 text-left sm:p-7"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="skill-orbit-mark mb-4 inline-flex size-10 items-center justify-center rounded-xl border border-line/80 bg-[var(--glass-bg-strong)] text-ink-soft transition-colors duration-300 group-hover:text-ink">
                <span className="skill-orbit-ring" aria-hidden="true" />
                <span className="skill-orbit-satellite" aria-hidden="true" />
                <Icon className="relative z-[1] size-[1.1rem]" aria-hidden="true" />
              </span>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                CATEGORY {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl sm:leading-snug">
                {category}
              </h3>
              <p className="mt-2 text-xs text-muted">
                {items.length} skills <span aria-hidden="true">·</span> {isOpen ? 'Tap to close' : 'Tap to explore'}
              </p>
            </div>
            <motion.span
              className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line/80 text-ink-soft"
              animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? 'rgba(34,211,238,0.12)' : 'rgba(0,0,0,0)' }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              aria-hidden="true"
            >
              <Plus className="size-4" />
            </motion.span>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="skills-panel"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="skill-card-panel overflow-hidden px-6 pb-6 sm:px-7 sm:pb-7"
              role="group"
              aria-label={`${category} skills`}
            >
              <div className="mb-4 h-px bg-gradient-to-r from-cyan-400/50 via-violet-400/35 to-transparent" />
              <ul className="space-y-1">
                {items.map((item, itemIndex) => (
                  <motion.li
                    key={item}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.28, delay: reduceMotion ? 0 : itemIndex * 0.045 }}
                    className="flex items-center gap-3 py-2 text-sm leading-relaxed text-ink-soft"
                  >
                    <span className="skill-list-dot size-1.5 shrink-0 rounded-full bg-cyan-500" aria-hidden="true" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </Reveal>
  )
}
