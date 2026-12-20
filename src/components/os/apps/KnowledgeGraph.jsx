import { useMemo, useState } from 'react'
import { knowledgeNodes } from '../osData'
import { getGraphPoint } from '../../../data/graphLayout'

const coordinates = {
  'tcp-ip': [14, 24], dns: [28, 11], enum: [29, 38], vapt: [47, 20], web: [63, 31], nmap: [43, 48], burp: [74, 20], metasploit: [76, 47], wireshark: [22, 54], zap: [61, 56], python: [39, 77], crypto: [88, 58], bash: [22, 85], linux: [51, 91], llm: [83, 72], shadow: [82, 89],
}
const colors = { Networking: '#7f9bb0', 'Offensive Security': '#596a78', Tools: '#a2adb7', Programming: '#91a69c', Systems: '#8c929b', 'AI Security': '#a7a2b7' }

export default function KnowledgeGraph() {
  const [selectedId, setSelectedId] = useState('vapt')
  const selected = useMemo(() => knowledgeNodes.find((item) => item.id === selectedId) ?? knowledgeNodes[0] ?? { id: '', group: 'Topics', label: 'No topics available', detail: 'Add knowledge graph data to display topics.', links: [] }, [selectedId])
  const related = selected.links.map((id) => knowledgeNodes.find((item) => item.id === id)).filter(Boolean)
  const edges = knowledgeNodes.flatMap((node) => node.links.map((target) => [node.id, target])).filter(([source, target]) => source < target)
  return (
    <div className="os-knowledge-layout">
      <div className="os-knowledge-canvas" role="group" aria-label="Interactive security knowledge graph">
        <svg className="os-knowledge-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {edges.map(([source, target]) => { const sourceIndex = knowledgeNodes.findIndex((node) => node.id === source); const targetIndex = knowledgeNodes.findIndex((node) => node.id === target); const [x1, y1] = getGraphPoint(source, sourceIndex, knowledgeNodes.length, coordinates); const [x2, y2] = getGraphPoint(target, targetIndex, knowledgeNodes.length, coordinates); return <line key={`${source}-${target}`} x1={x1} y1={y1} x2={x2} y2={y2} className={source === selected?.id || target === selected?.id ? 'is-highlighted' : ''} /> })}
        </svg>
        {knowledgeNodes.map((node, index) => { const [x, y] = getGraphPoint(node.id, index, knowledgeNodes.length, coordinates); return <button type="button" key={node.id} className={`os-knowledge-node ${node.id === selected.id ? 'is-selected' : ''}`} style={{ left: `${x}%`, top: `${y}%`, '--node-color': colors[node.group] ?? '#8794a0' }} onClick={() => setSelectedId(node.id)} aria-pressed={node.id === selected.id}><span />{node.label}</button> })}
      </div>
      <aside className="os-knowledge-detail"><p className="os-eyebrow">{selected.group.toUpperCase()}</p><h3>{selected.label}</h3><p>{selected.detail}</p><div className="os-knowledge-related"><span className="os-eyebrow">CONNECTED TOPICS</span><div>{related.map((node) => <button key={node.id} type="button" onClick={() => setSelectedId(node.id)}>{node.label}</button>)}</div></div></aside>
    </div>
  )
}
