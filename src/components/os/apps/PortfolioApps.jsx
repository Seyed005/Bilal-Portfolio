import { useState } from 'react'
import { about, experience, profile, projects, skills } from '../../../data/portfolio'

export function ProfileApp() {
  return <div className="os-profile-app"><img src={profile.image} alt={`${profile.name}, portrait`} /><div><p className="os-eyebrow">{profile.role}</p><h3>{profile.name}</h3><p>{profile.tagline}</p><div className="os-profile-facts"><span>{about.education.degree}</span><span>{about.education.specialization}</span><span>{about.education.status}</span><span>{profile.location}</span></div><a className="os-primary-action" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn profile ↗</a></div></div>
}

export function ProjectsApp() {
  return <div className="os-projects-app">{projects.map((project) => <article key={project.title} className="os-project-window-card"><img src={project.image} alt="" loading="lazy" /><div><p className="os-eyebrow">{project.category} · {project.highlight}</p><h3>{project.title}</h3><p>{project.description}</p><details><summary>Problem, approach & outcome</summary><div><h4>Problem</h4><p>{project.problem}</p><h4>Approach</h4><p>{project.solution}</p><h4>Status / outcome</h4><p>{project.result}</p></div></details><a href={project.github} target="_blank" rel="noreferrer">Open verified repository ↗</a></div></article>)}</div>
}

export function SkillsApp() {
  const [selected, setSelected] = useState(skills[0].category)
  const category = skills.find((group) => group.category === selected) ?? skills[0]
  return <div className="os-skills-app"><div className="os-skills-categories" role="group" aria-label="Skill categories">{skills.map((group) => <button key={group.category} type="button" onClick={() => setSelected(group.category)} aria-pressed={selected === group.category} className={selected === group.category ? 'is-active' : ''}>{group.category}</button>)}</div><section className="os-skills-detail"><p className="os-eyebrow">TECHNICAL SKILLS · NO PROFICIENCY SCORES</p><h3>{category.category}</h3><ul>{category.items.map((item) => <li key={item}>{item}</li>)}</ul></section></div>
}

export function ProfileSummary() {
  return <div className="os-profile-summary"><p>{about.bio[0]}</p><p>{about.objective}</p><p className="os-profile-current">Verified experience: {experience.find((item) => item.type === 'Internship')?.title} · DGInternhub · August–November 2026.</p></div>
}
