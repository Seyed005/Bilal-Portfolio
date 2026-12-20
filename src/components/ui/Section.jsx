import { motion, useReducedMotion } from 'framer-motion'
import Container from './Container'
import Reveal from './Reveal'

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
}) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id={id}
      className={`tactical-section scroll-mt-24 border-t border-line/70 py-24 sm:py-32 ${className}`.trim()}
    >
      <Container>
        {(eyebrow || title || description) && (
          <Reveal className="tactical-section-head mb-14 max-w-3xl sm:mb-16">
            {eyebrow && (
              <p className="tactical-section-kicker mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {eyebrow}
              </p>
            )}
            {title && (
              <>
                <h2 className="tactical-section-title font-display text-3xl font-semibold tracking-tight text-ink text-balance sm:text-4xl lg:text-5xl lg:leading-[1.04]">
                  {title}
                </h2>
                <motion.span
                  aria-hidden="true"
                  className="section-accent-line mt-5 block h-[2px] w-20 origin-left rounded-full"
                  initial={reduceMotion ? false : { scaleX: 0, opacity: 0.4 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                />
              </>
            )}
            {description && (
              <p className="tactical-section-description mt-5 max-w-2xl text-base leading-[1.75] text-muted sm:text-lg sm:leading-[1.75]">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  )
}
