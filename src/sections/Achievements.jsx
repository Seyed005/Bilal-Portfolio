import { ArrowUpRight } from 'lucide-react'
import { achievements } from '../data/portfolio'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'

export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="06 / Practical Work"
      title="HANDS-ON EXPERIENCE"
      description="Practical learning, security labs and technical exploration."
    >
      <div className="practice-grid">
        {achievements.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.045} className="practice-card-reveal">
            <article className="practice-card">
              <span className="practice-card-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p className="practice-card-description">{item.description}</p>
              {item.tools?.length > 0 && (
                <ul className="practice-card-tools" aria-label="Tools and concepts">
                  {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              )}
              {item.outcome && <p className="practice-card-outcome"><span>OUTCOME</span>{item.outcome}</p>}
              {item.href && (
                <a className="practice-card-link" href={item.href} target="_blank" rel="noreferrer">
                  {item.linkLabel ?? 'View related work'} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
