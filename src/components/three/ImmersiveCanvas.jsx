import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import HeroScene from './HeroScene'
import TacticalSceneFallback from './TacticalSceneFallback'
import { reportError, reportMetric } from '../../observability/telemetry'

export default function ImmersiveCanvas({ progressRef, pointerRef }) {
  const reduceMotion = useReducedMotion()
  const [pageVisible, setPageVisible] = useState(() => typeof document === 'undefined' || !document.hidden)
  const startedAtRef = useRef(typeof performance === 'undefined' ? 0 : performance.now())
  const [canvasReady, setCanvasReady] = useState(false)
  const [canvasFailed, setCanvasFailed] = useState(false)

  useEffect(() => {
    if (canvasReady || canvasFailed) return undefined
    const timeoutId = window.setTimeout(() => {
      setCanvasFailed(true)
      reportError('webgl_init_timeout', { name: 'WebGLInitTimeout' })
    }, 12000)
    return () => window.clearTimeout(timeoutId)
  }, [canvasReady, canvasFailed])

  const handleCanvasCreated = ({ gl }) => {
    const startedAt = startedAtRef.current
    gl.setClearColor('#0D1110', 1)
    gl.toneMappingExposure = 0.9
    setCanvasReady(true)
    reportMetric('webgl_init_ms', performance.now() - startedAt)
    reportMetric('webgl_initialized', 1)
  }

  useEffect(() => {
    const onVisibilityChange = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  return (
    <div className="immersive-canvas tactical-canvas" aria-hidden="true">
      <Canvas
        shadows="soft"
        dpr={[0.75, 1.2]}
        camera={{ position: [0.58, 0.2, 8.5], fov: 36, near: 0.1, far: 40 }}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power', stencil: false, depth: true }}
        frameloop={reduceMotion || !pageVisible ? 'demand' : 'always'}
        performance={{ min: 0.55, max: 1, debounce: 250 }}
        fallback={<TacticalSceneFallback />}
        onCreated={handleCanvasCreated}
      >
        <Suspense fallback={null}><HeroScene progressRef={progressRef} pointerRef={pointerRef} reduceMotion={reduceMotion} /></Suspense>
      </Canvas>
    </div>
  )
}
