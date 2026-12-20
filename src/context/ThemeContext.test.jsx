import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup } from '@testing-library/react'
import { ThemeProvider } from './ThemeContext'
import { useTheme } from '../hooks/useTheme'

function ThemeControl() {
  const { theme, toggleTheme } = useTheme()
  return <button onClick={toggleTheme}>{theme}</button>
}

afterEach(() => { cleanup(); localStorage.clear() })

describe('ThemeProvider persistence', () => {
  it('uses Monolith dark as the default visual theme', () => {
    render(<ThemeProvider><ThemeControl /></ThemeProvider>)
    expect(screen.getByRole('button')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  it('persists a user-selected theme and restores it on the next mount', () => {
    const first = render(<ThemeProvider><ThemeControl /></ThemeProvider>)
    fireEvent.click(screen.getByRole('button'))
    const selected = screen.getByRole('button').textContent
    expect(localStorage.getItem('theme')).toBe(selected)
    first.unmount()
    render(<ThemeProvider><ThemeControl /></ThemeProvider>)
    expect(screen.getByRole('button')).toHaveTextContent(selected)
  })
})
