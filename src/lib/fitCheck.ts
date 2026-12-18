import { activity, parseAxes, parseMachine } from './content'

export type Mode = 'frezen' | 'draaien'
export type FitStatus = 'fit' | 'tight' | 'over' | 'info'

/** Onder dit aandeel van het bereik (per as) noemen we een werkstuk "krap". */
export const TIGHT_RATIO = 0.1
export const MAX_INPUT = 9999

export interface MillMachine {
  id: string
  name: string
  x: number
  y: number
  z: number
}

export interface TurnMachine {
  maxDiameter: number
  maxLength: number
  barDiameter: number
}

export interface MillDims {
  l: number
  b: number
  h: number
}

export interface TurnDims {
  d: number
  l: number
}

export interface MillResult {
  machine: MillMachine
  status: FitStatus
  rotated: boolean
  /** Afmeting van het werkstuk langs X en Y, na eventuele rotatie. */
  px: number
  py: number
  ph: number
  marginX: number
  marginY: number
  marginZ: number
  note: string
}

export interface TurnResult {
  status: FitStatus
  marginD: number
  marginL: number
  note: string
  bar: { status: FitStatus; marginD: number; note: string }
}

const nl = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 1 })
export const fmt = (n: number) => nl.format(n)

const num = (s: string | undefined) => (s ? Number(s) : NaN)

export function millMachines(): MillMachine[] {
  const list: MillMachine[] = []
  for (const raw of activity('cnc-milling').machines ?? []) {
    const { name, spec } = parseMachine(raw)
    const axes = parseAxes(spec)
    if (axes) list.push({ id: name.toLowerCase().replace(/\W+/g, '-'), name, x: num(axes.x), y: num(axes.y), z: num(axes.z) })
  }
  return list
}

export function turnMachine(): TurnMachine {
  const s = activity('cnc-turning').specifications
  const pick = (v?: string) => Number(v?.match(/(\d+(?:[.,]\d+)?)/)?.[1]?.replace(',', '.') ?? NaN)
  return { maxDiameter: pick(s?.maxDiameter), maxLength: pick(s?.maxLength), barDiameter: pick(s?.barFeedDiameter) }
}

function statusFromMargins(margins: Array<{ margin: number; range: number }>): FitStatus {
  if (margins.some((m) => m.margin < 0)) return 'over'
  if (margins.some((m) => m.margin / m.range < TIGHT_RATIO)) return 'tight'
  return 'fit'
}

export function checkMill(machine: MillMachine, d: MillDims, rotate: boolean): MillResult {
  const options = [{ px: d.l, py: d.b, rotated: false }]
  if (rotate) options.push({ px: d.b, py: d.l, rotated: true })

  const evaluate = (o: { px: number; py: number; rotated: boolean }) => {
    const marginX = machine.x - o.px
    const marginY = machine.y - o.py
    const marginZ = machine.z - d.h
    const score = Math.min(marginX / machine.x, marginY / machine.y)
    return { ...o, marginX, marginY, marginZ, score }
  }
  const best = options.map(evaluate).sort((a, b) => b.score - a.score)[0]
  const status = statusFromMargins([
    { margin: best.marginX, range: machine.x },
    { margin: best.marginY, range: machine.y },
    { margin: best.marginZ, range: machine.z },
  ])

  const axes = [
    { key: 'X', margin: best.marginX },
    { key: 'Y', margin: best.marginY },
    { key: 'Z', margin: best.marginZ },
  ]
  let note: string
  if (status === 'over') {
    const over = axes.filter((a) => a.margin < 0).map((a) => `${a.key} ${fmt(-a.margin)} mm te groot`)
    note = `Past niet: ${over.join(', ')}.`
  } else {
    const tight = axes.reduce((a, b) => (b.margin < a.margin ? b : a))
    note =
      status === 'tight'
        ? `Krap: nog maar ${fmt(tight.margin)} mm over op ${tight.key}.`
        : `Past ruim: minste marge ${fmt(tight.margin)} mm (${tight.key}).`
  }
  return { machine, status, rotated: best.rotated, px: best.px, py: best.py, ph: d.h, marginX: best.marginX, marginY: best.marginY, marginZ: best.marginZ, note }
}


export function checkTurn(m: TurnMachine, d: TurnDims): TurnResult {
  const marginD = m.maxDiameter - d.d
  const marginL = m.maxLength - d.l
  const status = statusFromMargins([
    { margin: marginD, range: m.maxDiameter },
    { margin: marginL, range: m.maxLength },
  ])
  let note: string
  if (status === 'over') {
    const parts: string[] = []
    if (marginD < 0) parts.push(`ø ${fmt(-marginD)} mm te groot`)
    if (marginL < 0) parts.push(`lengte ${fmt(-marginL)} mm te lang`)
    note = `Past niet: ${parts.join(', ')}.`
  } else if (status === 'tight') {
    note = `Krap: ø-marge ${fmt(marginD)} mm, lengtemarge ${fmt(marginL)} mm.`
  } else {
    note = `Past ruim: ø-marge ${fmt(marginD)} mm, lengtemarge ${fmt(marginL)} mm.`
  }

  const barMargin = m.barDiameter - d.d
  let bar: TurnResult['bar']
  if (barMargin < 0) {
    bar = { status: 'info', marginD: barMargin, note: `Niet uit staaf: ø ${fmt(-barMargin)} mm boven de stafdoorlaat. Wel mogelijk als los werkstuk.` }
  } else if (barMargin / m.barDiameter < TIGHT_RATIO) {
    bar = { status: 'tight', marginD: barMargin, note: `Uit staaf mogelijk, maar krap: ${fmt(barMargin)} mm onder de stafdoorlaat.` }
  } else {
    bar = { status: 'fit', marginD: barMargin, note: `Uit staaf mogelijk: ${fmt(barMargin)} mm onder de stafdoorlaat.` }
  }
  return { status, marginD, marginL, note, bar }
}

/** Parseert invoer ("12,5" of "12.5"). `empty` = nog niet ingevuld, `error` = ongeldig. */
export function parseDim(raw: string): { value: number | null; error?: string; empty: boolean } {
  const s = raw.trim().replace(',', '.')
  if (!s) return { value: null, empty: true }
  if (!/^-?\d*\.?\d+$/.test(s) && !/^-?\d+\.$/.test(s)) return { value: null, empty: false, error: 'Vul een getal in (bijv. 120 of 12,5).' }
  const n = Number(s)
  if (!Number.isFinite(n) || n <= 0) return { value: null, empty: false, error: 'Waarde moet groter dan 0 zijn.' }
  if (n > MAX_INPUT) return { value: null, empty: false, error: `Maximaal ${MAX_INPUT} mm.` }
  return { value: n, empty: false }
}
