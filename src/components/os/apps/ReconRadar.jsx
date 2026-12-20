import { useState } from 'react'
import { radarNodes as simulatedNodes } from '../../../data/radarNodes'

export default function ReconRadar() {
  const [selected, setSelected] = useState(simulatedNodes[0])
  return (
    <div className="os-radar-layout">
      <div className="os-radar" role="group" aria-label="Simulated isolated training network radar">
        <div className="os-radar-sweep" aria-hidden="true" />
        <svg className="os-radar-lines" viewBox="0 0 100 100" aria-hidden="true">
          {simulatedNodes.slice(1).map((node) => <line key={node.id} x1={simulatedNodes[0].x} y1={simulatedNodes[0].y} x2={node.x} y2={node.y} />)}
        </svg>
        {simulatedNodes.map((node) => <button key={node.id} type="button" className={`os-radar-node ${node.id === selected.id ? 'is-selected' : ''}`} style={{ left: `${node.x}%`, top: `${node.y}%` }} onClick={() => setSelected(node)} aria-label={`${node.name}: ${node.kind}`} aria-pressed={node.id === selected.id}><span /> <b>{node.name}</b></button>)}
        <span className="os-radar-center-label">LAB SIMULATION</span>
      </div>
      <aside className="os-radar-detail"><p className="os-eyebrow">FICTIONAL NODE</p><h3>{selected.name}</h3><span className="os-radar-type">{selected.kind}</span><p>{selected.detail}</p><div className="os-radar-warning">Visualization only · no network scanning · no external targets</div></aside>
    </div>
  )
}
