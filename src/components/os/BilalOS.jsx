import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Activity, AppWindow as AppWindowIcon, Code2, Command, FileText, FolderOpen, Grid2X2, Network, Radar, Search, ShieldCheck, Terminal, UserRound, Volume2, X } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle'
import { osApplications } from './osData'
import { useOsSound } from './useOsSound'
import TerminalApp from './apps/TerminalApp'
import SecurityLabApp from './apps/SecurityLabApp'
import ArchitectureExplorer from './apps/ArchitectureExplorer'
import GitHubDashboard from './apps/GitHubDashboard'
import ReconRadar from './apps/ReconRadar'
import KnowledgeGraph from './apps/KnowledgeGraph'
import InteractiveCV from './apps/InteractiveCV'
import { ProfileApp, ProjectsApp, SkillsApp } from './apps/PortfolioApps'
import { navLinks } from '../../data/portfolio'
import { useOverlay } from '../../hooks/useOverlay'
import './os.css'

const icons = { profile: UserRound, projects: FolderOpen, terminal: Terminal, lab: ShieldCheck, skills: Code2, resume: FileText, github: Activity, radar: Radar, graph: Network, architecture: AppWindowIcon }
const dockApps = osApplications.slice(0, 7)

function ApplicationContent({ id, playSound }) {
  switch (id) {
    case 'profile': return <ProfileApp />
    case 'projects': return <ProjectsApp />
    case 'terminal': return <TerminalApp playSound={playSound} />
    case 'lab': return <SecurityLabApp playSound={playSound} />
    case 'skills': return <SkillsApp />
    case 'resume': return <InteractiveCV />
    case 'github': return <GitHubDashboard />
    case 'radar': return <ReconRadar />
    case 'graph': return <KnowledgeGraph />
    case 'architecture': return <ArchitectureExplorer />
    default: return null
  }
}

function AppWindow({ app, onClose, playSound, reduceMotion }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  useOverlay(true, dialogRef, onClose, closeRef)
  return (
    <motion.div className="os-window-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.section ref={dialogRef} tabIndex={-1} className="os-app-window" role="dialog" aria-modal="true" aria-labelledby="os-window-title" initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.985 }} transition={{ duration: reduceMotion ? 0 : 0.22 }}>
        <header className="os-window-titlebar"><div className="os-window-traffic" aria-hidden="true"><i /><i /><i /></div><div className="os-window-title"><span>{app.name}</span><strong id="os-window-title">{app.label}</strong></div><button ref={closeRef} type="button" className="os-window-close" onClick={() => { playSound('tap'); onClose() }} aria-label={`Close ${app.name}`}><X className="size-4" /></button></header>
        <div className="os-window-content"><ApplicationContent id={app.id} playSound={playSound} /></div>
      </motion.section>
    </motion.div>
  )
}

function CommandPalette({ onClose, onOpen }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  useOverlay(true, dialogRef, onClose, inputRef)
  const results = useMemo(() => osApplications.filter((app) => `${app.name} ${app.label}`.toLowerCase().includes(query.toLowerCase())), [query])
  useEffect(() => { inputRef.current?.focus() }, [])
  const choose = (app) => { onOpen(app.id); onClose() }
  return (
    <div className="os-palette-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={dialogRef} tabIndex={-1} className="os-command-palette" role="dialog" aria-modal="true" aria-label="BILAL.OS application launcher">
        <label className="os-palette-search"><Search className="size-4" /><span className="sr-only">Search applications</span><input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setIndex(0) }} onKeyDown={(event) => { if (event.key === 'Escape') onClose(); if (event.key === 'ArrowDown') { event.preventDefault(); setIndex((i) => Math.min(results.length - 1, i + 1)) } if (event.key === 'ArrowUp') { event.preventDefault(); setIndex((i) => Math.max(0, i - 1)) } if (event.key === 'Enter' && results[index]) choose(results[index]) }} placeholder="Open an application…" /></label>
        <p className="os-eyebrow os-palette-label">APPLICATIONS · ↑ ↓ TO NAVIGATE · ENTER TO OPEN</p>
        <div className="os-palette-results">{results.map((app, i) => { const Icon = icons[app.id] ?? AppWindowIcon; return <button type="button" key={app.id} className={i === index ? 'is-active' : ''} onMouseEnter={() => setIndex(i)} onClick={() => choose(app)}><span><Icon className="size-4" /></span><strong>{app.name}</strong><small>{app.label}</small><kbd>↵</kbd></button> })}{!results.length && <p className="os-empty-state">No apps match “{query}”.</p>}</div>
        <div className="os-palette-footer"><span>⌘ K</span><span>BILAL.OS · LOCAL APP LAUNCHER</span><button type="button" onClick={onClose} aria-label="Close command palette"><X className="size-4" /></button></div>
      </section>
    </div>
  )
}

export default function BilalOS() {
  const [activeApp, setActiveApp] = useState(null)
  const [launcherOpen, setLauncherOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const launcherRef = useRef(null)
  const launcherCloseRef = useRef(null)
  const [clock, setClock] = useState(() => new Date())
  const reduceMotion = useReducedMotion()
  const sound = useOsSound()
  const app = osApplications.find((item) => item.id === activeApp)
  useOverlay(launcherOpen, launcherRef, () => setLauncherOpen(false), launcherCloseRef)

  const openApp = useCallback((id) => {
    if (!osApplications.some((item) => item.id === id)) return
    setActiveApp(id)
    setLauncherOpen(false)
    sound.play('open')
  }, [sound])
  const closeApp = useCallback(() => setActiveApp(null), [])

  useEffect(() => {
    document.body.classList.add('os-shell-enabled')
    return () => document.body.classList.remove('os-shell-enabled')
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 15000)
    const hotkeys = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPaletteOpen(true) }
      if (event.key === 'Escape') { setPaletteOpen(false); setLauncherOpen(false); setActiveApp(null) }
    }
    window.addEventListener('keydown', hotkeys)
    return () => { window.clearInterval(timer); window.removeEventListener('keydown', hotkeys) }
  }, [])

  return (
    <>
      <div className="bilalos-dock-shell" aria-label="BILAL.OS desktop dock">
        <div className="bilalos-system-status"><span className="bilalos-wordmark"><i /> BILAL.OS</span><span>PORTFOLIO WORKSPACE · {clock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span><button type="button" className={`bilalos-sound-toggle ${sound.enabled ? 'is-on' : ''}`} onClick={() => sound.toggle()} aria-pressed={sound.enabled} title={sound.enabled ? 'Disable interface sounds' : 'Enable optional interface sounds'}><Volume2 className="size-3.5" /><span>Sound {sound.enabled ? 'On' : 'Off'}</span></button>{sound.enabled && <input className="bilalos-volume" aria-label="Interface sound volume" type="range" min="0" max="1" step="0.05" value={sound.volume} onChange={(event) => sound.setVolume(Number(event.target.value))} />}</div>
        <nav className="bilalos-dock" aria-label="BILAL.OS applications">
          <button type="button" className={`bilalos-dock-launch ${launcherOpen ? 'is-active' : ''}`} onClick={() => { setLauncherOpen((open) => !open); sound.play('tap') }} aria-expanded={launcherOpen} aria-label="Open application launcher" title="Application launcher"><Grid2X2 className="size-4" /></button>
          {dockApps.map((item) => { const Icon = icons[item.id] ?? AppWindowIcon; return <button type="button" key={item.id} className={`bilalos-dock-app ${activeApp === item.id ? 'is-active' : ''}`} onClick={() => openApp(item.id)} title={item.name} aria-label={`Open ${item.name}`}><Icon className="size-[1.1rem]" /><span>{item.label}</span></button> })}
          <button type="button" className="bilalos-dock-search" onClick={() => setPaletteOpen(true)} aria-label="Open command palette" title="Command palette · Ctrl K"><Command className="size-4" /><kbd>⌘K</kbd></button>
          <ThemeToggle className="bilalos-dock-theme" />
        </nav>
        <p className="bilalos-dock-hint"><span>Desktop workspace</span><span>Ctrl/⌘ + K · app launcher</span></p>
      </div>

      <AnimatePresence>{launcherOpen && <motion.div className="bilalos-launcher-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setLauncherOpen(false) }}><section ref={launcherRef} className="bilalos-launcher" role="dialog" aria-modal="true" aria-label="Application launcher" tabIndex={-1}><div className="bilalos-launcher-heading"><div><p className="os-eyebrow">WORKSPACE · APPLICATIONS</p><h2>BILAL.OS</h2></div><button ref={launcherCloseRef} type="button" onClick={() => setLauncherOpen(false)} aria-label="Close application launcher"><X className="size-4" /></button></div><div className="bilalos-app-grid">{osApplications.map((item) => { const Icon = icons[item.id] ?? AppWindowIcon; return <button type="button" key={item.id} onClick={() => openApp(item.id)}><span><Icon className="size-5" /></span><strong>{item.name}</strong><small>{item.label}</small></button> })}</div><p className="bilalos-launcher-note">A responsive application layer over the portfolio. All apps remain usable on touch devices.</p><div className="bilalos-sections"><p className="os-eyebrow">PORTFOLIO SECTIONS</p><nav aria-label="Portfolio section shortcuts">{navLinks.filter((link) => link.href !== '#top').map((link) => <a key={link.href} href={link.href} onClick={() => setLauncherOpen(false)}>{link.label}<span>↗</span></a>)}</nav></div></section></motion.div>}</AnimatePresence>
      <AnimatePresence>{app && <AppWindow key={app.id} app={app} onClose={closeApp} playSound={sound.play} reduceMotion={reduceMotion} />}</AnimatePresence>
      <AnimatePresence>{paletteOpen && <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><CommandPalette onClose={() => setPaletteOpen(false)} onOpen={openApp} /></motion.div>}</AnimatePresence>
    </>
  )
}
