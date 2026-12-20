import { Briefcase, Sparkles, Check } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { experience, profile } from '../data/portfolio'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import AvailabilityBadge from '../components/ui/AvailabilityBadge'

export default function Experience() {
  const reduceMotion = useReducedMotion()

  return (
    <Section
      id="experience"
      eyebrow="05 / Experience"
      title="Experience"
      description="Cybersecurity internship experience in vulnerability assessment, network reconnaissance, packet analysis, and security documentation—now focused on penetration testing."
    >
      <Reveal className="mb-10">
        <div className="flex flex-wrap items-center gap-3">
          <AvailabilityBadge label={profile.availability} />
          {profile.availabilityDetails.map((item) => (
            <span
              key={item}
              className="rounded-full border border-line/80 bg-[var(--glass-bg)] px-3.5 py-1.5 text-xs text-muted backdrop-blur-sm sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="tactical-timeline">
        {experience.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06} className="tactical-timeline-entry">
            <article className="tactical-timeline-item">
              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-[var(--glass-bg)] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
                  {item.type === 'Internship' ? (
                    <Briefcase className="size-3.5" aria-hidden />
                  ) : (
                    <Sparkles className="size-3.5" aria-hidden />
                  )}
                  {item.type}
                </span>
                {item.period && (
                  <span className="font-mono text-xs text-muted">{item.period}</span>
                )}
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl sm:leading-snug">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm font-medium text-ink-soft">{item.company}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base sm:leading-[1.75]">
                {item.description}
              </p>
              {item.highlights?.length > 0 && (
                <ul className="experience-highlights mt-5 space-y-3 border-t border-line/70 pt-5">
                  {item.highlights.map((highlight, pointIndex) => (
                    <motion.li
                      key={highlight}
                      initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.7 }}
                      transition={{ duration: 0.32, delay: reduceMotion ? 0 : pointIndex * 0.08 }}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft"
                    >
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-600 dark:text-cyan-300">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
