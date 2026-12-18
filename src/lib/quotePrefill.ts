import type { Mode } from './fitCheck'

export interface QuotePrefill {
  mode: Mode
  /** Maten in mm, in de volgorde van de modus (frezen: L,B,H — draaien: ø,L). */
  dims: number[]
  machine?: string
  rotated?: boolean
  verdict?: string
}

export const PREFILL_EVENT = 'dijk:quote-prefill'
export const PREFILL_MARK = 'Werkstuk-check:'

const nl = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 })

export function prefillMessage(p: QuotePrefill): string {
  const d = p.dims.map((n) => nl.format(n))
  const size =
    p.mode === 'frezen'
      ? `Frezen, ${d[0]} × ${d[1]} × ${d[2]} mm (L × B × H)`
      : `Draaien, ø ${d[0]} × ${d[1]} mm (diameter × lengte)`
  const lines = [`${PREFILL_MARK} ${size}`]
  if (p.machine) lines.push(`Indicatie: ${p.machine}${p.verdict ? ` – ${p.verdict}` : ''}${p.rotated ? ', 90° gedraaid' : ''}`)
  lines.push('Materiaal, aantal en gewenste levertijd: ')
  return lines.join('\n')
}

/** Hash-vorm: #offerte?modus=frezen&maat=120x80x30 — deelbaar en bookmarkbaar. */
export function prefillHash(p: QuotePrefill): string {
  return `#offerte?modus=${p.mode}&maat=${p.dims.join('x')}`
}

export function parsePrefillHash(hash: string): QuotePrefill | null {
  const m = hash.match(/^#offerte\?(.*)$/)
  if (!m) return null
  const q = new URLSearchParams(m[1])
  const mode = q.get('modus')
  if (mode !== 'frezen' && mode !== 'draaien') return null
  const dims = (q.get('maat') ?? '').split('x').map(Number)
  const need = mode === 'frezen' ? 3 : 2
  if (dims.length !== need || dims.some((n) => !Number.isFinite(n) || n <= 0 || n > 9999)) return null
  return { mode, dims }
}

export function requestQuote(p: QuotePrefill) {
  history.replaceState(null, '', prefillHash(p))
  window.dispatchEvent(new CustomEvent<QuotePrefill>(PREFILL_EVENT, { detail: p }))
  const el = document.getElementById('offerte')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
