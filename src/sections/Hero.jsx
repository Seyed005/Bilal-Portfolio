import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile, roles } from '../data/portfolio'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const frameRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(pointerY, { stiffness: 90, damping: 24 })
  const rotateY = useSpring(pointerX, { stiffness: 90, damping: 24 })

  useEffect(() => {
    if (reduceMotion) return undefined
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  const moveFrame = (event) => {
    if (reduceMotion || event.pointerType === 'touch' || !frameRef.current) return
    const rect = frameRef.current.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 4)
    pointerY.set(-((event.clientY - rect.top) / rect.height - 0.5) * 4)
  }
  const resetFrame = () => { pointerX.set(0); pointerY.set(0) }

  return (
    <section id="top" className="tactical-hero">
      <div className="tactical-hero-atmosphere" aria-hidden="true" />
      <div className="tactical-hero-grid" aria-hidden="true" />
      <div className="tactical-hero-structure structure-left" aria-hidden="true" />
      <div className="tactical-hero-structure structure-right" aria-hidden="true" />
      <div className="tactical-hero-intro" aria-hidden="true" />
      <Container className="tactical-hero-container">
        <div className="tactical-hero-layout">
          <div className="tactical-hero-copy">
            <p className="tactical-label">CYBER SECURITY STUDENT</p>
            <h1 className="tactical-title">{profile.name}</h1>
            <div className="tactical-role-window" aria-label="Career directions">
              <span className="tactical-role-caret" aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roles[roleIndex]}
                  className="tactical-role-text"
                  initial={reduceMotion ? false : { opacity: 0, y: 9 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.34, ease: 'easeOut' }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="tactical-intro">Cyber Security student focused on penetration testing, vulnerability assessment and practical security research.</p>
            <p className="tactical-career-note">Professional interests · learning and career directions</p>
            <div className="tactical-hero-actions">
              <Button href="#projects" variant="primary" magnetic={false}>Explore My Work <ArrowDownRight size={16} /></Button>
              <Button href="#contact" variant="secondary" magnetic={false}>Contact Me <ArrowUpRight size={15} /></Button>
            </div>
          </div>
          <div
            ref={frameRef}
            onPointerMove={moveFrame}
            onPointerLeave={resetFrame}
            onPointerCancel={resetFrame}
            className="tactical-portrait-stage"
          >
            <div className="tactical-stage-annotation annotation-top">SEYED ISMAIL BILAL <span>CYBER SECURITY</span></div>
            <motion.div className="tactical-portrait-frame" style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}>
              <div className="tactical-portrait-halo" aria-hidden="true" />
              <img src={profile.image} alt={`${profile.name}, portrait`} width={1536} height={1024} fetchPriority="high" />
              <span className="tactical-frame-corner corner-a" aria-hidden="true" /><span className="tactical-frame-corner corner-b" aria-hidden="true" />
            </motion.div>
            <div className="tactical-stage-annotation annotation-bottom"><span>CHENNAI, INDIA</span><b>AUTHORIZED PRACTICE</b></div>
          </div>
        </div>
      </Container>
      <a className="tactical-scroll-cue" href="#about"><span>ABOUT</span><i /></a>
    </section>
  )
}
