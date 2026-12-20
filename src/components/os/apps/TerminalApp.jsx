import { useEffect, useMemo, useRef, useState } from 'react'
import { about, certifications, profile, projects, skills } from '../../../data/portfolio'

const commands = ['help', 'whoami', 'about', 'skills', 'projects', 'github', 'certs', 'resume', 'contact', 'clear']

function outputFor(command) {
  switch (command) {
    case 'help': return ['Available commands:', ...commands.map((item) => `  ${item}`), '', 'This is a read-only portfolio terminal. No system shell is connected.']
    case 'whoami': return [profile.name, profile.subtitle, profile.location]
    case 'about': return [profile.tagline, about.education.degree, `${about.education.specialization} · ${about.education.status}`, 'Cybersecurity Intern · DGInternhub · August–November 2026']
    case 'skills': return skills.map((group) => `${group.category}: ${group.items.join(', ')}`)
    case 'projects': return projects.map((project) => `${project.title} — ${project.category}`)
    case 'github': return [profile.socials.github]
    case 'certs': return certifications.slice(0, 8).map((item) => `${item.title} · ${item.issuer}`)
    case 'resume': return [`Résumé PDF: ${window.location.origin}${profile.resumeUrl}`, 'Use the RESUME.APP window for print-friendly details.']
    case 'contact': return [profile.email, profile.phone, profile.location]
    default: return ['Command not found. Type “help” to see the allowlisted commands.']
  }
}

export default function TerminalApp({ playSound = () => {} }) {
  const [input, setInput] = useState('')
  const [entries, setEntries] = useState([{ command: 'help', output: outputFor('help') }])
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [completionIndex, setCompletionIndex] = useState(0)
  const inputRef = useRef(null)
  const suggestions = useMemo(() => {
    const value = input.trim().toLowerCase()
    return value ? commands.filter((command) => command.startsWith(value)).slice(0, 4) : []
  }, [input])

  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [])

  const submit = (raw = input) => {
    const command = raw.trim().toLowerCase()
    if (!command) return
    playSound(command === 'clear' ? 'tap' : 'open')
    if (command === 'clear') {
      setEntries([])
      setHistory((items) => [...items, command])
      setHistoryIndex((items) => items + 1)
      setInput('')
      return
    }
    const result = commands.includes(command) ? outputFor(command) : outputFor('__unknown__')
    setEntries((items) => [...items, { command, output: result }].slice(-40))
    setHistory((items) => [...items, command])
    setHistoryIndex(history.length + 1)
    setInput('')
  }

  const onKeyDown = (event) => {
    if (event.key === 'Enter') { event.preventDefault(); submit(); return }
    if (event.key === 'Tab') {
      event.preventDefault()
      if (suggestions.length) setInput(suggestions[completionIndex % suggestions.length])
      setCompletionIndex((index) => index + 1)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const next = Math.max(0, historyIndex - 1)
      setHistoryIndex(next)
      setInput(history[next] ?? '')
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const next = Math.min(history.length, historyIndex + 1)
      setHistoryIndex(next)
      setInput(history[next] ?? '')
    }
  }

  return (
    <div className="os-terminal" aria-label="Read-only simulated portfolio terminal">
      <div className="os-terminal-banner"><span>bilal@bilal-os</span><span>READ-ONLY · ALLOWLISTED</span></div>
      <div className="os-terminal-output" aria-live="polite">
        {entries.map((entry, index) => (
          <div className="os-terminal-entry" key={`${entry.command}-${index}`}>
            <p className="os-terminal-prompt"><span aria-hidden="true">›</span> {entry.command}</p>
            {entry.output.map((line, lineIndex) => <p className="os-terminal-line" key={`${line}-${lineIndex}`}>{line || '\u00a0'}</p>)}
          </div>
        ))}
      </div>
      {suggestions.length > 0 && (
        <div className="os-terminal-suggestions" aria-label="Command suggestions">
          {suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => submit(suggestion)}>{suggestion}</button>)}
        </div>
      )}
      <form className="os-terminal-form" onSubmit={(event) => { event.preventDefault(); submit() }}>
        <label className="sr-only" htmlFor="os-terminal-input">Enter an allowlisted command</label>
        <span aria-hidden="true">$</span>
        <input id="os-terminal-input" ref={inputRef} value={input} onChange={(event) => { setInput(event.target.value); setCompletionIndex(0) }} onKeyDown={onKeyDown} autoComplete="off" spellCheck="false" placeholder="Type help or start exploring…" />
        <kbd>ENTER</kbd>
      </form>
      <p className="os-terminal-safety">Simulated interface only. Arbitrary shell commands are not executed.</p>
    </div>
  )
}
