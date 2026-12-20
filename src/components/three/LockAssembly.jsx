import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTheme } from '../../hooks/useTheme'
import { CrystalCover, GearWheel, LockHousing, LockShackle } from './MechanicalComponents'

export default function LockAssembly({ progressRef, reduceMotion }) {
  const { isDark } = useTheme()
  const introRef = useRef(null)
  const shackleRef = useRef(null)
  const glassRef = useRef(null)
  const rotorRef = useRef(null)
  const primaryGearRef = useRef(null)
  const secondaryGearRef = useRef(null)
  const outerRingRef = useRef(null)
  const innerRingRef = useRef(null)
  const scanPlaneRef = useRef(null)


  useFrame((state, delta) => {
    if (!introRef.current) return
    const elapsed = state.clock.elapsedTime
    const intro = reduceMotion ? 1 : Math.min(1, elapsed / 1.45)
    const introEase = 1 - (1 - intro) ** 3
    introRef.current.scale.setScalar(0.05 + introEase * 0.95)

    const scroll = progressRef.current || 0
    const explosion = scroll < 0.78
      ? 0.3 + 0.32 * (scroll / 0.78)
      : 0.62 * (1 - scroll) / 0.22
    const damp = 1 - Math.exp(-delta * 4)

    if (shackleRef.current) {
      shackleRef.current.position.y = reduceMotion
        ? explosion * 0.72
        : shackleRef.current.position.y + (explosion * 0.72 - shackleRef.current.position.y) * damp
      shackleRef.current.rotation.z = reduceMotion ? 0 : Math.sin(elapsed * 0.65) * 0.018
    }
    if (glassRef.current) {
      glassRef.current.position.z = reduceMotion
        ? 0.78 + explosion * 0.58
        : glassRef.current.position.z + (0.78 + explosion * 0.58 - glassRef.current.position.z) * damp
      glassRef.current.position.y = reduceMotion
        ? -0.45 + explosion * 0.12
        : glassRef.current.position.y + (-0.45 + explosion * 0.12 - glassRef.current.position.y) * damp
      glassRef.current.rotation.y = reduceMotion ? 0 : Math.sin(elapsed * 0.45) * 0.035
    }
    if (rotorRef.current) {
      rotorRef.current.position.z = reduceMotion
        ? 0.5 + explosion * 0.36
        : rotorRef.current.position.z + (0.5 + explosion * 0.36 - rotorRef.current.position.z) * damp
    }
    if (primaryGearRef.current && !reduceMotion) primaryGearRef.current.rotation.z += delta * 0.62
    if (secondaryGearRef.current && !reduceMotion) secondaryGearRef.current.rotation.z -= delta * 0.92
    if (outerRingRef.current && !reduceMotion) outerRingRef.current.rotation.z += delta * 0.2
    if (innerRingRef.current && !reduceMotion) innerRingRef.current.rotation.z -= delta * 0.34

    if (scanPlaneRef.current && !reduceMotion) {
      scanPlaneRef.current.position.y = -0.56 + ((elapsed * 0.58) % 1.18)
    }
  })

  const metal = isDark ? '#b8c1ca' : '#9ca8b2'
  const accent = isDark ? '#d9eef7' : '#8aa4b7'

  return (
    <group ref={introRef}>
      {/* Rear spine and structural bridge */}
      <mesh position={[0, -0.45, -0.38]}>
        <boxGeometry args={[1.48, 1.08, 0.12]} />
        <meshStandardMaterial color={isDark ? '#414a53' : '#89949e'} metalness={0.84} roughness={0.27} />
      </mesh>
      <mesh position={[0, 0.32, -0.28]}>
        <boxGeometry args={[0.88, 0.16, 0.16]} />
        <meshStandardMaterial color={metal} metalness={0.85} roughness={0.22} />
      </mesh>

      {/* U-shaped shackle, lifted independently during the exploded-view scroll. */}
      <group ref={shackleRef}>
        <LockShackle dark={isDark} />
        <mesh position={[-0.62, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.18, 28]} />
          <meshStandardMaterial color={metal} metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0.62, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.18, 28]} />
          <meshStandardMaterial color={metal} metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      {/* Precision-milled housing */}
      <LockHousing dark={isDark} />

      {/* Internal rotor, gear train and independently counter-rotating rings. */}
      <group ref={rotorRef} position={[0, -0.45, 0.5]}>
        <mesh ref={outerRingRef} position={[0, 0, 0.03]}>
          <torusGeometry args={[0.34, 0.026, 10, 64]} />
          <meshPhysicalMaterial color={metal} metalness={0.9} roughness={0.18} clearcoat={1} />
        </mesh>
        <mesh ref={innerRingRef} position={[0, 0, 0.065]}>
          <torusGeometry args={[0.235, 0.014, 8, 48]} />
          <meshStandardMaterial color={accent} metalness={0.85} roughness={0.18} />
        </mesh>
        <GearWheel radius={0.31} teeth={12} color={metal} rotationRef={primaryGearRef} position={[-0.26, -0.02, 0.08]} />
        <GearWheel radius={0.19} teeth={10} color={accent} rotationRef={secondaryGearRef} position={[0.31, 0.22, 0.1]} />
        <mesh position={[0, 0, 0.13]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.12, 28]} />
          <meshPhysicalMaterial color="#edf2f5" metalness={0.9} roughness={0.16} clearcoat={1} />
        </mesh>
        <mesh ref={scanPlaneRef} position={[0, -0.9, 0.18]}>
          <planeGeometry args={[1.08, 0.018]} />
          <meshBasicMaterial color="#c9f4ff" transparent opacity={0.7} depthWrite={false} />
        </mesh>
      </group>

      {/* Separated crystal face plate */}
      <group ref={glassRef} position={[0, -0.45, 0.78]}>
        <CrystalCover dark={isDark} />
        <mesh position={[-0.48, 0, 0.045]}>
          <boxGeometry args={[0.035, 0.56, 0.035]} />
          <meshStandardMaterial color={metal} metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0.48, 0, 0.045]}>
          <boxGeometry args={[0.035, 0.56, 0.035]} />
          <meshStandardMaterial color={metal} metalness={0.88} roughness={0.22} />
        </mesh>
      </group>

      {/* Visible precision fasteners and a keyway on the body face */}
      {[-0.56, 0.56].flatMap((x) => [-0.82, -0.08].map((y) => (
        <mesh key={`${x}-${y}`} position={[x, y, 0.49]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.035, 18]} />
          <meshStandardMaterial color={metal} metalness={0.9} roughness={0.18} />
        </mesh>
      )))}
      <mesh position={[0, -0.89, 0.51]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.035, 24]} />
        <meshPhysicalMaterial color={accent} metalness={0.86} roughness={0.18} emissive={accent} emissiveIntensity={0.12} />
      </mesh>
    </group>
  )
}
