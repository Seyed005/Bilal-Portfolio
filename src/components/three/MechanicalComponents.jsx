import { useLayoutEffect, useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei/core/RoundedBox.js'
import { CatmullRomCurve3, Object3D, Vector3 } from 'three'

export function LockHousing({ dark }) {
  const titanium = dark ? '#7f8994' : '#c5cbd1'
  const edge = dark ? '#414952' : '#929da7'
  return (
    <group>
      <RoundedBox args={[1.72, 1.3, 0.58]} radius={0.16} smoothness={5} position={[0, -0.45, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color={titanium} metalness={0.78} roughness={0.28} clearcoat={0.88} clearcoatRoughness={0.18} />
      </RoundedBox>
      <RoundedBox args={[1.5, 1.08, 0.12]} radius={0.1} smoothness={4} position={[0, -0.45, 0.34]}>
        <meshStandardMaterial color={edge} metalness={0.78} roughness={0.24} />
      </RoundedBox>
      <RoundedBox args={[1.34, 0.92, 0.08]} radius={0.075} smoothness={4} position={[0, -0.45, 0.42]}>
        <meshStandardMaterial color={dark ? '#242a30' : '#e7ebef'} metalness={0.48} roughness={0.34} />
      </RoundedBox>
      {[-0.68, 0.68].map((x) => (
        <mesh key={x} position={[x, -0.45, 0.48]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.043, 0.043, 0.03, 20]} />
          <meshStandardMaterial color={dark ? '#dce2e8' : '#737e88'} metalness={0.88} roughness={0.2} />
        </mesh>
      ))}
      {[-0.91, 0.91].map((x) => (
        <RoundedBox key={x} args={[0.12, 0.82, 0.68]} radius={0.045} smoothness={3} position={[x, -0.48, 0]}>
          <meshStandardMaterial color={edge} metalness={0.83} roughness={0.25} />
        </RoundedBox>
      ))}
    </group>
  )
}

export function LockShackle({ dark }) {
  const curve = useMemo(() => new CatmullRomCurve3([
    new Vector3(-0.62, 0.02, 0),
    new Vector3(-0.62, 0.78, 0),
    new Vector3(-0.58, 1.45, 0),
    new Vector3(-0.34, 1.78, 0),
    new Vector3(0, 1.9, 0),
    new Vector3(0.34, 1.78, 0),
    new Vector3(0.58, 1.45, 0),
    new Vector3(0.62, 0.78, 0),
    new Vector3(0.62, 0.02, 0),
  ], false, 'centripetal'), [])
  return (
    <mesh castShadow>
      <tubeGeometry args={[curve, 56, 0.105, 12, false]} />
      <meshPhysicalMaterial color={dark ? '#d2d8de' : '#eef1f4'} metalness={0.86} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} />
    </mesh>
  )
}

export function GearWheel({ radius = 0.36, teeth = 12, color = '#aeb8c1', rotationRef, position }) {
  const instanceRef = useRef(null)
  const dummy = useMemo(() => new Object3D(), [])
  const count = teeth + 6
  useLayoutEffect(() => {
    const mesh = instanceRef.current
    if (!mesh) return
    let index = 0
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2
      dummy.position.set(Math.cos(angle) * radius * 0.42, Math.sin(angle) * radius * 0.42, 0)
      dummy.rotation.set(0, 0, angle)
      dummy.scale.set(radius * 0.58, radius * 0.1, 0.09)
      dummy.updateMatrix()
      mesh.setMatrixAt(index++, dummy.matrix)
    }
    for (let i = 0; i < teeth; i += 1) {
      const angle = (i / teeth) * Math.PI * 2
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
      dummy.rotation.set(0, 0, angle)
      dummy.scale.set(radius * 0.31, radius * 0.23, 0.12)
      dummy.updateMatrix()
      mesh.setMatrixAt(index++, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [dummy, radius, teeth])

  return (
    <group ref={rotationRef} position={position}>
      <mesh>
        <torusGeometry args={[radius * 0.78, radius * 0.16, 10, 40]} />
        <meshStandardMaterial color={color} metalness={0.88} roughness={0.2} />
      </mesh>
      <instancedMesh ref={instanceRef} args={[undefined, undefined, count]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} metalness={0.86} roughness={0.2} />
      </instancedMesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.4, radius * 0.4, 0.12, 28]} />
        <meshStandardMaterial color={color} metalness={0.78} roughness={0.24} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.16, radius * 0.16, 0.16, 24]} />
        <meshPhysicalMaterial color="#e9edf0" metalness={0.92} roughness={0.16} clearcoat={1} />
      </mesh>
    </group>
  )
}

export function CrystalCover({ dark }) {
  return (
    <RoundedBox args={[1.16, 0.78, 0.055]} radius={0.07} smoothness={4}>
      <meshPhysicalMaterial
        color={dark ? '#cbd5df' : '#ffffff'}
        metalness={0.08}
        roughness={0.08}
        transmission={0.72}
        thickness={0.24}
        ior={1.42}
        transparent
        opacity={0.32}
        clearcoat={1}
        clearcoatRoughness={0.06}
        depthWrite={false}
      />
    </RoundedBox>
  )
}
