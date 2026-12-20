import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color } from 'three'

const signalGreen = new Color('#75C58A')

function MonolithForm({ progressRef, pointerRef, reduceMotion }) {
  const assembly = useRef(null)
  useFrame((state, delta) => {
    if (!assembly.current) return
    const pointer = pointerRef.current ?? { x: 0, y: 0 }
    const progress = progressRef.current ?? 0
    const drift = reduceMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.24) * 0.025
    const targetY = reduceMotion ? 0.24 : 0.24 + pointer.x * 0.035 + drift + progress * 0.035
    const targetX = reduceMotion ? -0.08 : -0.08 - pointer.y * 0.02
    assembly.current.rotation.y += (targetY - assembly.current.rotation.y) * Math.min(1, delta * 1.4)
    assembly.current.rotation.x += (targetX - assembly.current.rotation.x) * Math.min(1, delta * 1.2)
  })
  return (
    <group ref={assembly} position={[2.25, 0.2, -0.8]} scale={1.08}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.05, 3.5, 0.48]} />
        <meshStandardMaterial color="#202424" metalness={0.82} roughness={0.32} />
      </mesh>
      <mesh position={[0.55, 0, -0.02]} castShadow>
        <boxGeometry args={[0.12, 3.44, 0.5]} />
        <meshStandardMaterial color="#323838" metalness={0.9} roughness={0.24} />
      </mesh>
      <mesh position={[-0.525, 0, 0.255]}>
        <boxGeometry args={[0.012, 3.42, 0.012]} />
        <meshStandardMaterial color={signalGreen} emissive={signalGreen} emissiveIntensity={0.7} metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0, -1.42, 0.27]}>
        <boxGeometry args={[0.55, 0.012, 0.015]} />
        <meshStandardMaterial color={signalGreen} emissive={signalGreen} emissiveIntensity={0.45} />
      </mesh>
    </group>
  )
}

export default function HeroScene({ progressRef, pointerRef, reduceMotion }) {
  return (
    <>
      <color attach="background" args={['#0D1110']} />
      <fog attach="fog" args={['#0D1110', 7, 15]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 5, 4]} intensity={1.1} color="#f1f0ea" />
      <pointLight position={[3, 1.5, 2]} intensity={1.7} color="#75C58A" distance={7} />
      <pointLight position={[-3, -2, 2]} intensity={0.45} color="#83a68b" distance={8} />
      <MonolithForm progressRef={progressRef} pointerRef={pointerRef} reduceMotion={reduceMotion} />
    </>
  )
}
