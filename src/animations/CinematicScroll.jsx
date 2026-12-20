import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

export default function CinematicScroll({ progressRef, pointerRef, enabled }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!enabled || reduceMotion) return undefined

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -88 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    })

    const syncScroll = () => ScrollTrigger.update()
    const raf = (time) => lenis.raf(time * 1000)
    const pointerMove = (event) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 2
      pointerRef.current.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    const visibilityChange = () => (document.hidden || document.body.style.overflow === 'hidden' ? lenis.stop() : lenis.start())
    const overlayChange = (event) => (event.detail?.open ? lenis.stop() : (!document.hidden && lenis.start()))

    lenis.on('scroll', syncScroll)
    gsap.ticker.add(raf)
    window.addEventListener('pointermove', pointerMove, { passive: true })
    document.addEventListener('visibilitychange', visibilityChange)
    window.addEventListener('portfolio:overlay', overlayChange)

    const context = gsap.context(() => {
      gsap.to(progressRef, {
        current: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: () => ScrollTrigger.maxScroll(window),
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      })
      gsap.to('.immersive-canvas', {
        opacity: 0.34,
        ease: 'none',
        scrollTrigger: {
          trigger: '#projects',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
      gsap.to('.immersive-canvas', {
        opacity: 0.62,
        ease: 'none',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      })
    })

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180)
    const refreshOnLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', refreshOnLoad, { once: true })

    return () => {
      window.clearTimeout(refreshTimer)
      window.removeEventListener('load', refreshOnLoad)
      window.removeEventListener('pointermove', pointerMove)
      document.removeEventListener('visibilitychange', visibilityChange)
      window.removeEventListener('portfolio:overlay', overlayChange)
      gsap.ticker.remove(raf)
      context.revert()
      lenis.destroy()
      ScrollTrigger.refresh()
    }
  }, [enabled, pointerRef, progressRef, reduceMotion])

  return null
}
