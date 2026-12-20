import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

const GREEN = '117, 197, 138'
const BRIGHT_GREEN = '154, 230, 170'
const MUTED_GREEN = '69, 109, 80'
const FRAME_INTERVAL = 1000 / 30

function makeParticles(count, width, height) {
  return Array.from({ length: count }, (_, index) => {
    const depth = Math.random()
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      originX: Math.random() * width,
      originY: Math.random() * height,
      depth,
      size: depth > 0.88 ? 1.15 : 0.45 + depth * 0.6,
      opacity: 0.12 + depth * 0.38,
      phase: Math.random() * Math.PI * 2,
      speed: 0.00008 + Math.random() * 0.00016,
      twinkle: index % 11 === 0,
    }
  })
}

export default function ParticleField() {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return undefined

    const media = window.matchMedia('(max-width: 900px)')
    let width = 0
    let height = 0
    let particles = []
    let trail = []
    let pointer = null
    let frameId = 0
    let lastFrame = 0
    let elapsed = 0
    let disposed = false

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = width <= 900 ? (width <= 600 ? 22 : 42) : 94
      particles = makeParticles(count, width, height)
      trail = []
      draw(performance.now(), true)
    }

    const draw = (now, staticFrame = false) => {
      if (disposed) return
      if (!staticFrame && now - lastFrame < FRAME_INTERVAL) {
        frameId = window.requestAnimationFrame(draw)
        return
      }
      const delta = lastFrame ? Math.min((now - lastFrame) / 16.67, 2) : 1
      lastFrame = now
      elapsed += delta
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'screen'

      if (!reduceMotion && pointer && !media.matches) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 142)
        glow.addColorStop(0, `rgba(${GREEN}, 0.035)`)
        glow.addColorStop(0.48, `rgba(${MUTED_GREEN}, 0.016)`)
        glow.addColorStop(1, `rgba(${GREEN}, 0)`)
        context.fillStyle = glow
        context.fillRect(pointer.x - 142, pointer.y - 142, 284, 284)
      }

      trail = trail.filter((point) => now - point.born < 540)
      for (const point of trail) {
        const life = 1 - (now - point.born) / 540
        context.beginPath()
        context.fillStyle = `rgba(${BRIGHT_GREEN}, ${life * 0.2})`
        context.arc(point.x, point.y, 0.65 + life * 1.05, 0, Math.PI * 2)
        context.fill()
      }

      for (const particle of particles) {
        const driftX = reduceMotion ? 0 : Math.sin(elapsed * particle.speed + particle.phase) * (2 + particle.depth * 5)
        const driftY = reduceMotion ? 0 : Math.cos(elapsed * particle.speed * 0.8 + particle.phase) * (1.5 + particle.depth * 4)
        const targetX = particle.originX + driftX
        const targetY = particle.originY + driftY
        particle.x += (targetX - particle.x) * 0.012 * delta
        particle.y += (targetY - particle.y) * 0.012 * delta

        if (!reduceMotion && pointer && !media.matches) {
          const dx = pointer.x - particle.x
          const dy = pointer.y - particle.y
          const distance = Math.hypot(dx, dy)
          if (distance < 230) {
            const attraction = (1 - distance / 230) * 0.004 * delta
            particle.x += dx * attraction
            particle.y += dy * attraction
          }
          if (distance > 0 && distance < 70) {
            const repulsion = ((70 - distance) / 70) * 0.72 * delta
            particle.x -= (dx / distance) * repulsion
            particle.y -= (dy / distance) * repulsion
          }
        }

        const twinkle = particle.twinkle && !reduceMotion ? 0.58 + Math.sin(elapsed * 0.035 + particle.phase) * 0.32 : 1
        const alpha = Math.max(0.04, particle.opacity * twinkle)
        const radius = particle.size * (particle.twinkle && !reduceMotion ? 1 + (1 - twinkle) * 0.35 : 1)
        context.beginPath()
        context.fillStyle = `rgba(${particle.twinkle ? BRIGHT_GREEN : GREEN}, ${alpha})`
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2)
        context.fill()

        if (particle.twinkle && alpha > 0.27) {
          context.strokeStyle = `rgba(${BRIGHT_GREEN}, ${alpha * 0.18})`
          context.lineWidth = 0.55
          context.beginPath()
          context.moveTo(particle.x - radius * 2.4, particle.y)
          context.lineTo(particle.x + radius * 2.4, particle.y)
          context.moveTo(particle.x, particle.y - radius * 2.4)
          context.lineTo(particle.x, particle.y + radius * 2.4)
          context.stroke()
        }
      }
      context.globalCompositeOperation = 'source-over'
      if (!reduceMotion && !document.hidden) frameId = window.requestAnimationFrame(draw)
    }

    const onPointerMove = (event) => {
      if (reduceMotion || media.matches || event.pointerType === 'touch') return
      const next = { x: event.clientX, y: event.clientY }
      if (pointer && Math.hypot(next.x - pointer.x, next.y - pointer.y) > 7) {
        trail.push({ ...next, born: performance.now() })
        if (trail.length > 26) trail.shift()
      }
      pointer = next
    }
    const onPointerOut = (event) => {
      if (!event.relatedTarget) pointer = null
    }
    const onVisibility = () => {
      window.cancelAnimationFrame(frameId)
      lastFrame = 0
      if (!document.hidden && !reduceMotion) frameId = window.requestAnimationFrame(draw)
    }
    const syncPointerTracking = () => {
      if (!reduceMotion && !media.matches) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        window.addEventListener('pointerout', onPointerOut, { passive: true })
      } else {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerout', onPointerOut)
        pointer = null
        trail = []
      }
    }
    const onMediaChange = () => { syncPointerTracking(); resize() }

    resize()
    if (!reduceMotion) frameId = window.requestAnimationFrame(draw)
    syncPointerTracking()
    if (!reduceMotion) document.addEventListener('visibilitychange', onVisibility)
    media.addEventListener('change', onMediaChange)
    window.addEventListener('resize', resize, { passive: true })

    return () => {
      disposed = true
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerout', onPointerOut)
      document.removeEventListener('visibilitychange', onVisibility)
      media.removeEventListener('change', onMediaChange)
      window.removeEventListener('resize', resize)
    }
  }, [reduceMotion])

  return <canvas ref={canvasRef} className="ambient-particle-field" aria-hidden="true" />
}
