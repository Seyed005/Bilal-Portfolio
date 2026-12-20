import { useId, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import { GithubIcon } from './BrandIcons'

export default function ProjectCard({ project, index = 0, totalCount = 3 }) {
  const reduceMotion = useReducedMotion()
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsId = useId()

  return (
    <Reveal delay={index * 0.07} className={`tactical-project-row ${index % 2 ? 'is-reversed' : ''}`}>
      <article className="tactical-project">
        <motion.div
          className={`tactical-project-visual ${project.image ? '' : 'is-reference'}`}
          initial={reduceMotion || !project.image ? false : { clipPath: 'inset(9% 7% 0 7%)', scale: 1.035 }}
          whileInView={project.image ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
          whileHover={reduceMotion || !project.image ? undefined : { scale: 1.018 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {project.image ? <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy" /> : <div className="tactical-reference-visual"><span>REFERENCE LOG</span><b>DETAILS<br />PENDING</b><i>NO SOURCE FILES IN THIS WORKSPACE</i></div>}
          <span className="tactical-project-visual-index">{String(index + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}</span>
          {project.visualLabel && <span className="tactical-project-visual-label">{project.visualLabel}</span>}
        </motion.div>
        <div className="tactical-project-content">
          <div className="tactical-project-meta"><span>{project.category}</span><span>{project.highlight}</span></div>
          <h3>{project.title}</h3>
          <p className="tactical-project-description">{project.description}</p>
          <div className="tactical-project-facts">
            {project.problem && <div><span>QUESTION</span><p>{project.problem}</p></div>}
            {project.solution && <div><span>APPROACH / STATUS</span><p>{project.solution}</p></div>}
          </div>
          {project.technologies?.length > 0 && <ul className="tactical-project-tags" aria-label="Technologies">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul>}
          <button type="button" className="tactical-case-toggle" aria-expanded={detailsOpen} aria-controls={detailsId} onClick={() => setDetailsOpen((open) => !open)}>
            {detailsOpen ? 'Close evidence notes' : 'View evidence notes'}<motion.span animate={{ rotate: detailsOpen ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : .2 }}><ChevronDown size={15} /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {detailsOpen && <motion.div id={detailsId} key="notes" className="tactical-project-details" initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .3 }}>
              <p><span>OUTCOME / DISCLOSURE</span>{project.result}</p>
              {project.screenshots?.length > 0 && <div className="tactical-evidence-grid">{project.screenshots.map((shot) => <figure key={shot.src}><img src={shot.src} alt={shot.alt} loading="lazy" /><figcaption>{shot.caption}</figcaption></figure>)}</div>}
            </motion.div>}
          </AnimatePresence>
          <div className="tactical-project-links">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer"><GithubIcon className="size-4" /> Source repository <ArrowUpRight size={14} /></a>}
            {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live deployment <ArrowUpRight size={14} /></a>}
            {!project.github && !project.live && <span className="tactical-no-source">No public source URL available in the portfolio data.</span>}
          </div>
        </div>
      </article>
    </Reveal>
  )
}
