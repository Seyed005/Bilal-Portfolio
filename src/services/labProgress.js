export const LAB_PROGRESS_KEY = 'architect-lab-progress-v2'
export const LEGACY_LAB_PROGRESS_KEYS = ['architect-safe-lab-progress-v1', 'bilal-os-lab-progress-v1']

export function normalizeLabAnswer(value) {
  return String(value ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim()
}

export function matchesLabAnswer(answer, accepted = []) {
  const normalized = normalizeLabAnswer(answer)
  return Boolean(normalized) && accepted.some((candidate) => {
    const expected = normalizeLabAnswer(candidate)
    return expected && (normalized === expected || normalized.includes(expected))
  })
}

export function readLabProgress(challenges = []) {
  try {
    const raw = localStorage.getItem(LAB_PROGRESS_KEY) ?? LEGACY_LAB_PROGRESS_KEYS.map((key) => localStorage.getItem(key)).find(Boolean) ?? '[]'
    const saved = JSON.parse(raw)
    return Array.isArray(saved) ? [...new Set(saved.filter((id) => challenges.some((challenge) => challenge.id === id)))] : []
  } catch { return [] }
}

export function writeLabProgress(progress, challenges = []) {
  const valid = [...new Set(progress.filter((id) => challenges.some((challenge) => challenge.id === id)))]
  try { localStorage.setItem(LAB_PROGRESS_KEY, JSON.stringify(valid)) } catch { /* persistence is optional */ }
  window.dispatchEvent(new CustomEvent('portfolio:lab-progress', { detail: valid }))
  return valid
}
