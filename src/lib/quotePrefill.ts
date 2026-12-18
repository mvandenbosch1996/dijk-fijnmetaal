import type { Mode } from './fitCheck'
import { machines, type TopicKey } from './machines'

export interface QuotePrefill {
  /** Alleen bij maten uit de Werkstuk-check. */
  mode?: Mode
  /** Maten in mm, in de volgorde van de modus (frezen: L,B,H — draaien: ø,L). Leeg bij een onderwerp-prefill. */
  dims: number[]
  machine?: string
  rotated?: boolean
  verdict?: string
  /** Prefill vanaf een bewerkings- of machinepagina. */
  topic?: TopicKey
}

export const PREFILL_EVENT = 'dijk:quote-prefill'
export const PREFILL_MARK = 'Werkstuk-check:'
export const TOPIC_MARK = 'Aanvraag:'

export const TOPICS: Record<TopicKey, string> = {
  'cnc-frezen': 'CNC-frezen',
  'cnc-draaien': 'CNC-draaien',
  zagen: 'Volautomatisch zagen',
}

const nl = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 })

export function prefillMessage(p: QuotePrefill): string {
  if (p.topic) {
    const lines = [`${TOPIC_MARK} ${TOPICS[p.topic]}${p.machine ? ` op ${p.machine}` : ''}`]
    lines.push('Materiaal, afmetingen, aantal en gewenste levertijd: ')
    return lines.join('\n')
  }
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

/** Hash-vorm: #offerte?modus=frezen&maat=120x80x30 of #offerte?onderwerp=cnc-frezen&machine=Leadwell — deelbaar en bookmarkbaar. */
export function prefillHash(p: QuotePrefill): string {
  if (p.topic) {
    const q = new URLSearchParams({ onderwerp: p.topic })
    if (p.machine) q.set('machine', p.machine)
    return `#offerte?${q.toString()}`
  }
  return `#offerte?modus=${p.mode}&maat=${p.dims.join('x')}`
}

/** Link naar de offerte-sectie op de homepage (werkt vanaf elke route). */
export const quoteHref = (topic: TopicKey, machine?: string) => `/${prefillHash({ dims: [], topic, machine })}`

export function parsePrefillHash(hash: string): QuotePrefill | null {
  const m = hash.match(/^#offerte\?(.*)$/)
  if (!m) return null
  const q = new URLSearchParams(m[1])

  const topic = q.get('onderwerp')
  if (topic) {
    if (!Object.prototype.hasOwnProperty.call(TOPICS, topic)) return null
    // Machinenaam alleen overnemen als hij in de eigen machinelijst voorkomt (geen vrije tekst in het formulier).
    const machine = machines().find((x) => x.name === q.get('machine'))?.name
    return { dims: [], topic: topic as TopicKey, machine }
  }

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
