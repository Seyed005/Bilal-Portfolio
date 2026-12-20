import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ScrollProgress from '../components/ui/ScrollProgress'
import PageTransition from '../components/ui/PageTransition'
import BackToTop from '../components/ui/BackToTop'
import SiteCommandPalette from '../components/ui/SiteCommandPalette'
import ParticleField from '../components/ui/ParticleField'
import Hero from '../sections/Hero'
import TacticalSceneFallback from '../components/three/TacticalSceneFallback'
import ErrorBoundary from '../components/ui/ErrorBoundary'

const CinematicScroll = lazy(() => import('../animations/CinematicScroll'))
const ImmersiveCanvas = lazy(() => import('../components/three/ImmersiveCanvas'))

const About = lazy(() => import('../sections/About'))
const Skills = lazy(() => import('../sections/Skills'))
const Projects = lazy(() => import('../sections/Projects'))
const Certifications = lazy(() => import('../sections/Certifications'))
const Experience = lazy(() => import('../sections/Experience'))
const Achievements = lazy(() => import('../sections/Achievements'))
const Contact = lazy(() => import('../sections/Contact'))

function SectionFallback() {
  return <div className="min-h-40 border-t border-line/70" aria-hidden />
}

export default function Home() {
  const reduceMotion = useReducedMotion()
  const [smallScreen, setSmallScreen] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches)
  const [canvasReady, setCanvasReady] = useState(false)
  const cinematicProgress = useRef(0)
  const pointerPosition = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduceMotion || smallScreen !== false) { setCanvasReady(false); return undefined }
    let timeoutId
    let idleId
    if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(() => setCanvasReady(true), { timeout: 1200 })
    else timeoutId = window.setTimeout(() => setCanvasReady(true), 300)
    return () => {
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [reduceMotion, smallScreen])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)')
    const update = () => setSmallScreen(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <>
      {!reduceMotion && smallScreen === false && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <CinematicScroll enabled progressRef={cinematicProgress} pointerRef={pointerPosition} />
          </Suspense>
        </ErrorBoundary>
      )}
      <ParticleField />
      <PageTransition>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
        {!reduceMotion && smallScreen === false && canvasReady && (
          <ErrorBoundary fallback={<div className="immersive-canvas tactical-canvas" aria-hidden="true"><TacticalSceneFallback /></div>}>
            <Suspense fallback={<div className="immersive-canvas-placeholder" aria-hidden="true" />}>
              <ImmersiveCanvas progressRef={cinematicProgress} pointerRef={pointerPosition} />
            </Suspense>
          </ErrorBoundary>
        )}
        {(smallScreen === true || reduceMotion || (smallScreen === false && !canvasReady)) && <div className="immersive-canvas tactical-canvas" aria-hidden="true"><TacticalSceneFallback /></div>}
        <ScrollProgress />
        <Navbar />
        <main id="main" className="relative z-10">
          <Hero />
          <ErrorBoundary fallback={<div role="alert" className="min-h-40 border-t border-line/70 p-6 text-center">Some portfolio content could not be loaded. Please refresh to try again.</div>}>
            <Suspense fallback={<SectionFallback />}>
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Experience />
            <Achievements />
            <Contact />
            </Suspense>
          </ErrorBoundary>
        </main>
        <div className="relative z-10"><Footer /></div>
        <BackToTop />
        <SiteCommandPalette />
      </PageTransition>
    </>
  )
}
