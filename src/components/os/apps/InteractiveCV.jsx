import { useState } from 'react'
import { about, achievements, certifications, experience, profile, projects, skills } from '../../../data/portfolio'

const cvSections = [
  ['summary', 'Summary'], ['education', 'Education'], ['experience', 'Experience'], ['skills', 'Technical skills'], ['projects', 'Projects'], ['certs', 'Certifications'],
]

function PrintCV() {
  return (
    <div className="os-cv-print-only">
      <section><h3>Summary</h3><p>{profile.tagline} {about.objective}</p><p><strong>Focus:</strong> {about.focus.join(' · ')}</p></section>
      <section><h3>Education</h3><h4>{about.education.degree} — {about.education.specialization}</h4><p>{about.education.institution} · {about.education.status}</p></section>
      <section><h3>Experience & activities</h3>{experience.map((item) => <article key={`${item.title}-${item.company}`}><h4>{item.title} · {item.company} <span>{item.period}</span></h4><p>{item.description}</p>{item.highlights?.map((text) => <p key={text}>• {text}</p>)}</article>)}{achievements.map((item) => <article key={item.title}><h4>{item.title}</h4><p>{item.description}</p></article>)}</section>
      <section><h3>Technical skills</h3>{skills.map((group) => <p key={group.category}><strong>{group.category}:</strong> {group.items.join(' · ')}</p>)}</section>
      <section><h3>Selected projects</h3>{projects.map((item) => <article key={item.title}><h4>{item.title}</h4><p>{item.description}</p></article>)}</section>
      <section><h3>Certifications & learning</h3>{certifications.map((item) => <p key={item.title}><strong>{item.title}</strong> · {item.issuer}{item.year ? ` · ${item.year}` : ''}</p>)}</section>
    </div>
  )
}

export default function InteractiveCV() {
  const [openSection, setOpenSection] = useState('summary')
  const [printReady, setPrintReady] = useState(false)
  const printCV = () => {
    setPrintReady(true)
    document.body.classList.add('cv-printing')
    const finish = () => { document.body.classList.remove('cv-printing'); setPrintReady(false); window.removeEventListener('afterprint', finish) }
    window.addEventListener('afterprint', finish)
    window.print()
  }

  return (
    <div className="os-cv-shell">
      <div className="os-cv-toolbar"><div><p className="os-eyebrow">INTERACTIVE CURRICULUM VITAE</p><h3>{profile.name}</h3><p>{profile.subtitle} · Chennai, India</p></div><div><a className="os-primary-action" href={profile.resumeUrl} download>Download PDF</a><button type="button" className="os-secondary-action" onClick={printCV}>{printReady ? 'Preparing print…' : 'Print CV'}</button></div></div>
      <div id="cv-print" className="os-cv-document">
        <header className="os-cv-document-header"><div><h2>{profile.name}</h2><p>{profile.subtitle}</p></div><p>{profile.email}<br />{profile.phone}<br />{profile.location}</p></header>
        <nav className="os-cv-timeline" aria-label="Resume sections">{cvSections.map(([id, label], index) => <button type="button" key={id} className={openSection === id ? 'is-active' : ''} onClick={() => setOpenSection(id)}><span>{String(index + 1).padStart(2, '0')}</span>{label}</button>)}</nav>
        <section className="os-cv-active-section" aria-live="polite">
          {openSection === 'summary' && <><h3>Summary</h3><p>{profile.tagline} {about.objective}</p><p className="os-cv-focus">Focus: {about.focus.join(' · ')}</p></>}
          {openSection === 'education' && <><h3>Education</h3><h4>{about.education.degree} — {about.education.specialization}</h4><p>{about.education.institution}</p><p>{about.education.status}</p></>}
          {openSection === 'experience' && <><h3>Experience & activities</h3><div className="os-cv-timeline-list">{experience.map((item) => <details key={`${item.title}-${item.company}`}><summary><span>{item.period}</span><strong>{item.title} · {item.company}</strong></summary><p>{item.description}</p>{item.highlights?.map((text) => <p key={text}>• {text}</p>)}</details>)}{achievements.map((item) => <details key={item.title}><summary><span>Activity</span><strong>{item.title}</strong></summary><p>{item.description}</p></details>)}</div></>}
          {openSection === 'skills' && <><h3>Technical skills</h3><div className="os-cv-skill-groups">{skills.map((group) => <article key={group.category}><h4>{group.category}</h4><p>{group.items.join(' · ')}</p></article>)}</div><p className="os-cv-note">Skills are listed without proficiency scores.</p></>}
          {openSection === 'projects' && <><h3>Selected projects</h3><div className="os-cv-projects">{projects.map((item) => <article key={item.title}><h4><a href={item.github} target="_blank" rel="noreferrer">{item.title}</a></h4><p>{item.description}</p></article>)}</div></>}
          {openSection === 'certs' && <><h3>Certifications & learning</h3><ul className="os-cv-cert-list">{certifications.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.issuer}{item.year ? ` · ${item.year}` : ''}</span></li>)}</ul></>}
        </section>
        <PrintCV />
      </div>
    </div>
  )
}
