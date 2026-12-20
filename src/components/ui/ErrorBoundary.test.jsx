import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

function Broken() { throw new Error('render failed') }

describe('ErrorBoundary', () => {
  it('shows a recoverable fallback instead of unmounting the application', () => {
    const original = console.error
    console.error = () => {}
    render(<ErrorBoundary fallback={<p role="alert">Section unavailable</p>}><Broken /></ErrorBoundary>)
    console.error = original
    expect(screen.getByRole('alert')).toHaveTextContent('Section unavailable')
  })
})
