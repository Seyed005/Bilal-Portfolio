import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import useLabProgress from './useLabProgress'

const challenges = [{ id: 'audit' }]
function ProgressPanel({ label }) {
  const [completed, persist] = useLabProgress(challenges)
  return <div><span>{label}:{completed.join(',') || 'empty'}</span><button onClick={() => persist(['audit'])}>Complete</button></div>
}

describe('shared lab progress hook', () => {
  it('synchronizes updates between independent mounted consumers', () => {
    localStorage.clear()
    render(<><ProgressPanel label="Practice" /><ProgressPanel label="OS" /></>)
    fireEvent.click(screen.getAllByRole('button')[0])
    expect(screen.getByText('Practice:audit')).toBeInTheDocument()
    expect(screen.getByText('OS:audit')).toBeInTheDocument()
  })
})
