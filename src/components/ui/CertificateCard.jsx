import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Award, ArrowUpRight, Plus } from 'lucide-react'
import Reveal from './Reveal'

export default function CertificateCard({ certificate, index = 0, onOpen }) {
  const reduceMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  return (
    <Reveal delay={Math.min(index * 0.05, 0.3)}>
      <motion.article
        whileHover={reduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`glass-card certificate-card h-full overflow-hidden rounded-2xl ${isOpen ? 'certificate-card-open' : ''}`}
      >
        <button
          type="button"
          className="certificate-card-trigger w-full p-5 text-left sm:p-6"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-3.5">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line/80 bg-[var(--glass-bg-strong)] text-cyan-600 dark:text-cyan-300">
                <Award className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-muted">
                    CERTIFICATION {String(index + 1).padStart(2, '0')}
                  </span>
                  {certificate.featured && (
                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-200">
                      Featured
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-ink sm:text-lg">
                  {certificate.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{certificate.issuer}</p>
                {certificate.date && (
                  <p className="mt-2 text-xs uppercase tracking-[0.13em] text-muted">
                    {certificate.date}
                  </p>
                )}
              </div>
            </div>
            <motion.span
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line/80 text-ink-soft"
              animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? 'rgba(34,211,238,0.12)' : 'rgba(0,0,0,0)' }}
              transition={{ duration: reduceMotion ? 0 : 0.24 }}
              aria-hidden="true"
            >
              <Plus className="size-4" />
            </motion.span>
          </div>
          <p className="mt-4 pl-[3.35rem] text-xs text-muted">
            {isOpen ? 'Tap to collapse' : 'Tap to view certificate'}
          </p>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="certificate-details"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="certificate-card-panel overflow-hidden px-5 pb-5 sm:px-6 sm:pb-6"
              role="group"
              aria-label={`${certificate.title} details`}
            >
              <div className="mb-4 h-px bg-gradient-to-r from-cyan-400/50 via-violet-400/35 to-transparent" />
              <motion.button
                type="button"
                onClick={() => onOpen(certificate)}
                whileHover={reduceMotion ? undefined : { scale: 1.015 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.2 }}
                className="certificate-preview group relative block w-full overflow-hidden rounded-xl border border-line/70 bg-surface/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                aria-label={`Open full-size certificate for ${certificate.title}`}
              >
                <img
                  src={certificate.image}
                  alt={`Certificate: ${certificate.title}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-72 min-h-36 w-full object-contain object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-slate-950/90 to-transparent px-4 pb-3 pt-10 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  View full certificate <ArrowUpRight className="size-3.5" />
                </span>
              </motion.button>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Select the preview to open a larger view.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </Reveal>
  )
}
