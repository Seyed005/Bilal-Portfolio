import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useOverlay } from './useOverlay'
import { useRef, useState } from 'react'

function OverlayHarness({ onClose }) {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  useOverlay(open, dialog, () => { onClose(); setOpen(false) })
  return <><button onClick={() => setOpen(true)}>Launcher</button>{open && <section ref={dialog} role="dialog" aria-modal="true"><button>First</button><button>Last</button></section>}</>
}

function NestedHarness() {
  const [outer, setOuter] = useState(true)
  const [inner, setInner] = useState(false)
  const outerRef = useRef(null), innerRef = useRef(null)
  useOverlay(outer, outerRef, () => setOuter(false))
  useOverlay(inner, innerRef, () => setInner(false))
  return <>{outer && <section ref={outerRef} role="dialog" aria-label="Outer"><button onClick={() => setInner(true)}>Open nested</button>{inner && <section ref={innerRef} role="dialog" aria-label="Inner"><button>Inner action</button></section>}</section>}</>
}

describe('overlay accessibility lifecycle', () => {
  it('traps Tab, closes on Escape, locks scrolling and restores focus', async () => {
    const onClose = vi.fn()
    document.body.style.overflow = 'clip'
    render(<OverlayHarness onClose={onClose} />)
    const launcher = screen.getByText('Launcher')
    launcher.focus()
    fireEvent.click(launcher)
    expect(document.body.style.overflow).toBe('hidden')
    const first = screen.getByText('First'), last = screen.getByText('Last')
    last.focus()
    fireEvent.keyDown(last, { key: 'Tab' })
    expect(first).toHaveFocus()
    fireEvent.keyDown(first, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledOnce()
    await waitFor(() => expect(document.body.style.overflow).toBe('clip'))
    await waitFor(() => expect(launcher).toHaveFocus())
  })

  it('routes Escape to only the top overlay and retains the shared scroll lock', async () => {
    document.body.style.overflow = 'clip'
    render(<NestedHarness />)
    fireEvent.click(screen.getByText('Open nested'))
    expect(screen.getByRole('dialog', { name: 'Inner' })).toBeInTheDocument()
    fireEvent.keyDown(screen.getByText('Inner action'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Inner' })).not.toBeInTheDocument())
    expect(screen.getByRole('dialog', { name: 'Outer' })).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.keyDown(screen.getByRole('dialog', { name: 'Outer' }), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Outer' })).not.toBeInTheDocument())
    await waitFor(() => expect(document.body.style.overflow).toBe('clip'))
  })
})
