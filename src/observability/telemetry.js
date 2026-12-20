const ERROR_KINDS = new Set(['window_error', 'unhandled_rejection', 'react_render', 'webgl_init_timeout', 'asset_error'])
const METRIC_NAMES = new Set(['lcp_ms', 'inp_ms', 'cls', 'js_resource_count', 'js_transfer_bytes', 'js_encoded_bytes', 'webgl_init_ms', 'webgl_initialized'])
let initialized = false
let endpoint

export function buildErrorReport(kind, error) {
  const name = typeof error?.name === 'string' && /^[a-zA-Z][\w.-]{0,63}$/.test(error.name) ? error.name : 'Error'
  return { type: 'error', kind: ERROR_KINDS.has(kind) ? kind : 'runtime_error', errorName: name }
}

export function resolveTelemetryEndpoint(value, origin = globalThis.location?.origin) {
  if (!value || !origin) return null
  try {
    const url = new URL(value, origin)
    if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) return null
    return url.href
  } catch { return null }
}

function send(report) {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('architect:telemetry', { detail: report }))
  if (!endpoint) return
  try {
    const body = new Blob([JSON.stringify(report)], { type: 'application/json' })
    if (!navigator.sendBeacon?.(endpoint, body)) {
      fetch(endpoint, { method: 'POST', body, keepalive: true, credentials: 'same-origin' }).catch(() => {})
    }
  } catch { /* Monitoring must never interfere with the app. */ }
}

export function reportError(kind, error) {
  send(buildErrorReport(kind, error))
}

export function reportMetric(name, value) {
  if (!METRIC_NAMES.has(name) || !Number.isFinite(value)) return
  send({ type: 'metric', name, value: Math.max(0, value) })
}

export function initializeObservability() {
  if (typeof window === 'undefined' || initialized) return
  initialized = true
  endpoint = resolveTelemetryEndpoint(import.meta.env.VITE_OBSERVABILITY_ENDPOINT)

  window.addEventListener('error', (event) => {
    if (event.target && event.target !== window) reportError('asset_error', { name: 'ResourceError' })
    else reportError('window_error', event.error)
  }, true)
  window.addEventListener('unhandledrejection', (event) => reportError('unhandled_rejection', event.reason))

  const vitals = { cls: 0, lcp: null, inp: null, interactions: new Map(), jsResources: 0, jsTransferBytes: 0, jsEncodedBytes: 0 }
  window.__ARCHITECT_PERFORMANCE__ = vitals
  const observe = (type, callback, options = {}) => {
    try { new PerformanceObserver((list) => callback(list.getEntries())).observe({ type, buffered: true, ...options }) } catch { /* Browser does not support this entry type. */ }
  }
  observe('layout-shift', (entries) => { for (const entry of entries) if (!entry.hadRecentInput) vitals.cls += entry.value })
  observe('largest-contentful-paint', (entries) => { for (const entry of entries) vitals.lcp = entry.startTime })
  observe('event', (entries) => {
    for (const entry of entries) if (entry.interactionId) {
      vitals.interactions.set(entry.interactionId, Math.max(vitals.interactions.get(entry.interactionId) ?? 0, entry.duration))
    }
    vitals.inp = Math.max(0, ...vitals.interactions.values())
  }, { durationThreshold: 16 })
  observe('resource', (entries) => {
    for (const entry of entries) if (entry.initiatorType === 'script') {
      vitals.jsResources += 1
      vitals.jsTransferBytes += entry.transferSize || 0
      vitals.jsEncodedBytes += entry.encodedBodySize || 0
    }
  })

  let lastSnapshot = ''
  const flush = () => {
    const metrics = {
      ...(vitals.lcp === null ? {} : { lcp_ms: vitals.lcp }),
      ...(vitals.inp === null ? {} : { inp_ms: vitals.inp }),
      cls: vitals.cls,
      js_resource_count: vitals.jsResources,
      js_transfer_bytes: vitals.jsTransferBytes,
      js_encoded_bytes: vitals.jsEncodedBytes,
    }
    const snapshot = JSON.stringify(metrics)
    if (snapshot === lastSnapshot) return
    lastSnapshot = snapshot
    for (const [name, value] of Object.entries(metrics)) reportMetric(name, value)
  }
  window.addEventListener('pagehide', flush)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush() })
}
