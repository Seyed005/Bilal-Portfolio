import { ArrowUpRight } from 'lucide-react'
import { skills } from '../data/portfolio'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'

const categoryIndex = ['01', '02', '03', '04', '05']
const labels = {
  'Offensive Security': 'ASSESSMENT METHODOLOGY',
  'Security Tools': 'FIELD TOOLKIT',
  'Programming & Automation': 'AUTOMATION & CODE',
  'Systems & Networking': 'OPERATING SYSTEMS / NETWORKS',
  'AI & Security Research': 'EMERGING SECURITY',
}

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02 / Technical Arsenal" title="Technical Arsenal" description="Tools and topics represented in my current practice. No proficiency scores—just the areas I study, use in authorized labs, and continue to develop.">
      <div className="arsenal-grid">
        {skills.map((group, index) => (
          <Reveal key={group.category} delay={index * 0.055} className={`arsenal-entry arsenal-entry-${index + 1}`}>
            <article>
              <header><span className="arsenal-index">{categoryIndex[index]}</span><span className="arsenal-meta">{labels[group.category] ?? 'TECHNICAL PRACTICE'}</span></header>
              <h3>{group.category}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}<ArrowUpRight aria-hidden="true" size={13} /></li>)}</ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
