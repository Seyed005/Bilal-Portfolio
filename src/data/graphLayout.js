export function getGraphPoint(id, index, total, coordinates = {}) {
  const point = coordinates[id]
  if (Array.isArray(point) && point.length >= 2 && point.every(Number.isFinite)) return point
  const count = Math.max(1, total)
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / count
  return [50 + Math.cos(angle) * 38, 50 + Math.sin(angle) * 38]
}
