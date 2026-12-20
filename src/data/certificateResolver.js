const humanizeFilename = (file) => file.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase())
const normalize = (value) => value.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '')

export function resolveCertificateFiles(files, catalog, warn = console.warn) {
  const safeCatalog = catalog.filter((entry) => {
    const valid = entry && typeof entry.title === 'string' && typeof entry.issuer === 'string' && Array.isArray(entry.match) && entry.match.length > 0 && entry.match.every((term) => typeof term === 'string' && term.trim())
    if (!valid) warn(`[certificates] Invalid catalog metadata entry: ${entry?.title ?? '(untitled)'}`)
    return valid
  })
  const resolved = files.map(({ file, src }) => {
    const normalized = normalize(file)
    const exact = safeCatalog.filter((entry) => entry.match.some((term) => normalize(term) === normalized))
    const candidates = exact.length ? exact : safeCatalog.filter((entry) => entry.match.some((term) => normalized.includes(normalize(term))))
    if (candidates.length > 1) warn(`[certificates] Ambiguous metadata match for "${file}": ${candidates.map(({ title }) => title).join(', ')}`)
    const meta = candidates[0]
    if (!meta) warn(`[certificates] No catalog metadata for "${file}"; using filename fallback.`)
    return { id: file, image: src, title: meta?.title ?? humanizeFilename(file), issuer: meta?.issuer ?? 'Certificate', date: meta?.date ?? '', featured: Boolean(meta?.featured), order: Number.isFinite(meta?.order) ? meta.order : 900 }
  })
  const ids = new Set()
  for (const item of resolved) {
    if (ids.has(item.id)) warn(`[certificates] Duplicate discovered filename: "${item.id}"`)
    ids.add(item.id)
  }
  const usedTitles = new Set(resolved.map((item) => item.title))
  for (const entry of catalog) if (!usedTitles.has(entry.title)) warn(`[certificates] Catalog entry has no discovered image: "${entry.title}"`)
  return resolved.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
}

export function splitCertificates(certificates) {
  const primary = certificates.filter((certificate) => certificate.order < 10)
  const additional = certificates.filter((certificate) => certificate.order >= 10)
  return { featured: primary, additional }
}
