import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Contact from './Contact'

vi.mock('../data/portfolio', () => ({
  profile: { email: 'hello@example.com', phone: '+1 555 0100', location: 'Chennai', socials: { github: 'https://github.com/example', linkedin: 'https://linkedin.com/in/example' } },
}))

vi.mock('../components/ui/Reveal', () => ({ default: ({ children }) => children }))
vi.mock('../components/ui/Section', () => ({ default: ({ children, title }) => <section><h2>{title}</h2>{children}</section> }))
vi.mock('../components/ui/Button', () => ({ default: ({ children, magnetic: _magnetic, ...props }) => <button {...props}>{children}</button> }))

describe('Contact form', () => {
  it('rejects malformed email without opening mailto', () => {
    render(<Contact />)
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Bilal' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'invalid' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello' } })
    expect(screen.getByLabelText('Email')).not.toBeValid()
    fireEvent.submit(screen.getByLabelText('Name').closest('form'))
    expect(screen.getByRole('alert')).toHaveTextContent('valid name, email address')
  })
})
