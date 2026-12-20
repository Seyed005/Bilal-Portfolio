import { useMemo, useState } from 'react'
import { architectureProjects } from '../osData'

export default function ArchitectureExplorer() {
  const [projectId, setProjectId] = useState(architectureProjects[0].id)
  const [nodeId, setNodeId] = useState(architectureProjects[0].nodes[0].id)
  const project = useMemo(() => architectureProjects.find((item) => item.id === projectId) ?? architectureProjects[0], [projectId])
  const node = project.nodes.find((item) => item.id === nodeId) ?? project.nodes[0]

  const changeProject = (id) => {
    const next = architectureProjects.find((item) => item.id === id)
    setProjectId(id)
    setNodeId(next.nodes[0].id)
  }

  return (
    <div className="os-architecture">
      <div className="os-architecture-projects" role="tablist" aria-label="Verified projects">
        {architectureProjects.map((item) => <button type="button" role="tab" aria-selected={item.id === project.id} className={item.id === project.id ? 'is-active' : ''} key={item.id} onClick={() => changeProject(item.id)}>{item.title}</button>)}
      </div>
      <div className="os-architecture-heading">
        <div><p className="os-eyebrow">{project.status}</p><h3>{project.title}</h3><p>{project.summary}</p></div>
        <a href={project.repository} target="_blank" rel="noreferrer">View verified repository ↗</a>
      </div>
      <div className="os-architecture-flow" aria-label={`${project.title} architecture flow`}>
        {project.nodes.map((item, index) => (
          <div className="os-architecture-flow-item" key={item.id}>
            <button type="button" className={`os-architecture-node ${node.id === item.id ? 'is-active' : ''}`} onClick={() => setNodeId(item.id)} aria-pressed={node.id === item.id}>
              <span>{String(index + 1).padStart(2, '0')}</span><strong>{item.label}</strong>
            </button>
            {index < project.nodes.length - 1 && <span className="os-architecture-arrow" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
      <div className="os-architecture-detail" aria-live="polite"><span className="os-eyebrow">SELECTED COMPONENT</span><h4>{node.label}</h4><p>{node.detail}</p></div>
      <div className="os-architecture-tech"><span className="os-eyebrow">DOCUMENTED TECHNOLOGIES / AREAS</span><div>{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
      <p className="os-architecture-note">Architecture summaries are limited to public repository documentation. Design concepts are labeled; undocumented implementations are not inferred.</p>
    </div>
  )
}
