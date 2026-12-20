import { Environment } from '@react-three/drei/core/Environment.js'
import { Lightformer } from '@react-three/drei/core/Lightformer.js'

export default function Lighting({ dark, scanRef }) {
  return (
    <>
      <ambientLight intensity={dark ? 0.42 : 0.9} />
      <hemisphereLight args={[dark ? '#dce8f2' : '#ffffff', dark ? '#101216' : '#aeb8c2', dark ? 0.55 : 0.72]} />
      <directionalLight position={[-3.5, 4.4, 4.8]} intensity={dark ? 2.2 : 2.7} color="#e8edf3" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.00018} />
      <pointLight position={[3.5, 1.3, 1.2]} intensity={dark ? 1.35 : 0.8} color={dark ? '#83cfff' : '#a8c4d7'} distance={8} />
      <pointLight position={[-2.8, -0.5, -1]} intensity={dark ? 0.9 : 1.15} color="#bac5cf" distance={7} />
      <pointLight ref={scanRef} position={[0, -1.2, 1.35]} intensity={0.45} distance={3.4} color="#83cfff" />
      <Environment resolution={48} frames={1} background={false}>
        <Lightformer form="rect" intensity={2.5} position={[0, 4, -3]} scale={[6, 4, 1]} color="#e8edf3" />
        <Lightformer form="rect" intensity={1.8} position={[-4, 1, 2]} scale={[2.5, 5, 1]} color="#aeb6c2" />
        <Lightformer form="rect" intensity={2} position={[4, -1, 1]} scale={[2.5, 4, 1]} color={dark ? '#83cfff' : '#c9dce9'} />
      </Environment>
    </>
  )
}
