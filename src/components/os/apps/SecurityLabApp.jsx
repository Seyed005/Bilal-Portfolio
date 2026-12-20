import { useMemo, useState } from 'react'
import { labChallenges } from '../osData'
import useLabProgress from '../../../hooks/useLabProgress'
import { matchesLabAnswer } from '../../../services/labProgress'

export default function SecurityLabApp({ playSound = () => {} }) {
  const [completed, persist] = useLabProgress(labChallenges)
  const [selectedId, setSelectedId] = useState(labChallenges[0].id)
  const [answer, setAnswer] = useState('')
  const [showHint, setShowHint] = useState(false)
  const [feedback, setFeedback] = useState('')
  const challenge = useMemo(() => labChallenges.find((item) => item.id === selectedId) ?? labChallenges[0], [selectedId])
  const isComplete = completed.includes(challenge.id)

  const chooseChallenge = (id) => {
    setSelectedId(id)
    setAnswer('')
    setFeedback('')
    setShowHint(false)
  }

  const checkAnswer = (event) => {
    event.preventDefault()
    const correct = matchesLabAnswer(answer, challenge.answers)
    if (correct) {
      persist(completed.includes(challenge.id) ? completed : [...completed, challenge.id])
      setFeedback('Correct — review the explanation below.')
      playSound('success')
    } else {
      setFeedback('Not quite. Re-read the fictional evidence or reveal a hint.')
      playSound('tap')
    }
  }

  return (
    <div className="os-lab-grid">
      <aside className="os-lab-list" aria-label="Security Lab challenges">
        <p className="os-eyebrow">ISOLATED TRAINING SCENARIOS</p>
        {labChallenges.map((item, index) => (
          <button type="button" key={item.id} className={`os-lab-challenge ${item.id === challenge.id ? 'is-active' : ''}`} onClick={() => chooseChallenge(item.id)} aria-current={item.id === challenge.id ? 'step' : undefined}>
            <span className="os-lab-number">{String(index + 1).padStart(2, '0')}</span>
            <span><strong>{item.title}</strong><small>{item.difficulty} · {completed.includes(item.id) ? 'Complete' : 'Not started'}</small></span>
          </button>
        ))}
        <p className="os-lab-safety">Fictional data only. No network requests or exploitation are performed.</p>
      </aside>

      <section className="os-lab-detail" aria-labelledby="lab-title">
        <div className="os-lab-detail-top"><span className="os-eyebrow">CHALLENGE · {challenge.difficulty.toUpperCase()}</span><span className="os-lab-completion">{completed.length}/{labChallenges.length} COMPLETE</span></div>
        <h3 id="lab-title">{challenge.title}</h3>
        <p className="os-lab-prompt">{challenge.prompt}</p>
        <form onSubmit={checkAnswer} className="os-lab-answer-form">
          <label htmlFor="lab-answer">Your assessment</label>
          <div><input id="lab-answer" value={answer} onChange={(event) => setAnswer(event.target.value)} autoComplete="off" placeholder="Enter a short answer" /><button type="submit">Check answer</button></div>
        </form>
        <div className="os-lab-actions">
          <button type="button" className="os-subtle-button" onClick={() => setShowHint((open) => !open)} aria-expanded={showHint}>{showHint ? 'Hide hint' : 'Show hint'}</button>
          {isComplete && <span className="os-lab-complete-pill">Completed</span>}
        </div>
        {showHint && <p className="os-lab-hint"><strong>Hint:</strong> {challenge.hint}</p>}
        {feedback && <p className={`os-lab-feedback ${isComplete ? 'is-correct' : ''}`} role="status">{feedback}</p>}
        {isComplete && <div className="os-lab-explanation"><strong>Why it matters</strong><p>{challenge.explanation}</p></div>}
      </section>
    </div>
  )
}
