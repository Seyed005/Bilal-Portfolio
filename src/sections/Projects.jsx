import { projects } from '../data/portfolio'
import Section from '../components/ui/Section'
import ProjectCard from '../components/ui/ProjectCard'

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 / Projects"
      title="Projects"
      description="Documented work includes an isolated network assessment, the CryptoHunter CTF toolkit, and a README-documented AI security gateway concept. Implementation status and source evidence are stated for each project."
    >
      <div className="tactical-project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} totalCount={projects.length} />
        ))}
      </div>
    </Section>
  )
}
