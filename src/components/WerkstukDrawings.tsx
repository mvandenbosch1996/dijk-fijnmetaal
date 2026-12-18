import type { ReactNode } from 'react'
import { fmt, type FitStatus, type MillResult, type TurnMachine, type TurnResult } from '../lib/fitCheck'

export const STATUS_COLOR: Record<FitStatus, string> = {
  fit: '#4cc3a0',
  tight: '#f0a04b',
  over: '#ef6b61',
  info: '#7fa6c9',
}
const GOLD = '#d1ac5d'
const STEEL = '#6f8fb0'
const INK = '#cfdceb'
const FONT = "'IBM Plex Mono', ui-monospace, monospace"

function Defs({ id }: { id: string }) {
  return (
    <defs>
      {[INK, GOLD, STATUS_COLOR.over].map((c) => (
        <marker key={c} id={`${id}-a${c.slice(1)}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 L10 5 L0 9 z" fill={c} />
        </marker>
      ))}
      <pattern id={`${id}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke={STEEL} strokeWidth="1" opacity="0.55" />
      </pattern>
      <pattern id={`${id}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.9" fill="#7aa6d1" opacity="0.18" />
      </pattern>
    </defs>
  )
}

function Dim({
  id, x1, y1, x2, y2, color = INK, label, lx, ly, anchor = 'middle', rotate,
}: {
  id: string; x1: number; y1: number; x2: number; y2: number; color?: string
  label: string; lx: number; ly: number; anchor?: 'start' | 'middle' | 'end'; rotate?: number
}) {
  return (
    <g stroke={color} fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1" markerStart={`url(#${id}-a${color.slice(1)})`} markerEnd={`url(#${id}-a${color.slice(1)})`} />
      <text
        x={lx} y={ly} textAnchor={anchor} fill={color} stroke="none" fontSize="13" fontFamily={FONT}
        transform={rotate ? `rotate(${rotate} ${lx} ${ly})` : undefined}
      >
        {label}
      </text>
    </g>
  )
}

function Frame({ children, label, id, vb }: { children: ReactNode; label: string; id: string; vb: string }) {
  return (
    <svg viewBox={vb} role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-[620px]" preserveAspectRatio="xMidYMid meet">
      <title>{label}</title>
      <Defs id={id} />
      <rect width="100%" height="100%" fill={`url(#${id}-dots)`} />
      {children}
    </svg>
  )
}

/* ───────────────────────── Frezen: bovenaanzicht ───────────────────────── */

export function MillDrawing({ result, uid }: { result: MillResult; uid: string }) {
  const { machine: m, px, py, ph, marginX, marginY, marginZ, status, rotated } = result
  const color = STATUS_COLOR[status]
  const AX = 60, AY = 46, AW = 330, AH = 270
  const s = Math.min(AW / Math.max(m.x, px), AH / Math.max(m.y, py))
  const mw = m.x * s, mh = m.y * s, ww = px * s, wh = py * s
  const x0 = AX, y0 = AY

  const zs = AH / Math.max(m.z, ph)
  const gx = 448, gw = 24
  const gh = m.z * zs, wzh = ph * zs
  const gy = AY + AH - gh

  const mx = marginX >= 0 ? GOLD : STATUS_COLOR.over
  const my = marginY >= 0 ? GOLD : STATUS_COLOR.over
  const mz = marginZ >= 0 ? GOLD : STATUS_COLOR.over
  const label = `Bovenaanzicht ${m.name}: werkstuk ${fmt(px)} bij ${fmt(py)} mm${rotated ? ' (90° gedraaid)' : ''}, hoogte ${fmt(ph)} mm. Resterende marge X ${fmt(marginX)}, Y ${fmt(marginY)}, Z ${fmt(marginZ)} mm.`

  return (
    <Frame id={uid} vb="0 0 500 396" label={label}>
      {/* machinebereik */}
      <rect x={x0} y={y0} width={mw} height={mh} fill="#0b2036" stroke={STEEL} strokeWidth="1.2" strokeDasharray="5 4" />
      <text x={x0 + mw / 2} y={y0 + mh + 46} textAnchor="middle" fill={STEEL} fontSize="13" fontFamily={FONT}>
        {m.name} · X {fmt(m.x)} mm
      </text>
      <text x={x0 + mw + 22} y={y0 + mh / 2} textAnchor="middle" fill={STEEL} fontSize="13" fontFamily={FONT} transform={`rotate(90 ${x0 + mw + 22} ${y0 + mh / 2})`}>
        Y {fmt(m.y)} mm
      </text>
      {/* nulpunt */}
      <g stroke={GOLD} strokeWidth="1.2">
        <line x1={x0 - 7} y1={y0} x2={x0 + 7} y2={y0} />
        <line x1={x0} y1={y0 - 7} x2={x0} y2={y0 + 7} />
      </g>

      {/* werkstuk (links boven uitgelijnd: rest = volledige resterende marge) */}
      <g key={`${px}-${py}-${status}`}>
        <rect x={x0} y={y0} width={ww} height={wh} fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
        <rect x={x0} y={y0} width={ww} height={wh} fill={`url(#${uid}-hatch)`} opacity="0.5" />
      </g>

      {/* maatpijlen werkstuk */}
      <Dim id={uid} x1={x0} y1={y0 + wh + 12} x2={x0 + ww} y2={y0 + wh + 12} label={fmt(px)} lx={x0 + ww / 2} ly={y0 + wh + 27} />
      <Dim id={uid} x1={x0 + ww + 12} y1={y0} x2={x0 + ww + 12} y2={y0 + wh} label={fmt(py)} lx={x0 + ww + 27} ly={y0 + wh / 2} rotate={90} />

      {/* resterende marge */}
      <Dim
        id={uid} color={mx} x1={marginX >= 0 ? x0 + ww : x0 + mw} y1={y0 - 14} x2={marginX >= 0 ? x0 + mw : x0 + ww} y2={y0 - 14}
        label={marginX >= 0 ? `rest ${fmt(marginX)}` : `${fmt(marginX)}`} lx={x0 + (ww + mw) / 2} ly={y0 - 22}
      />
      <Dim
        id={uid} color={my} x1={x0 - 14} y1={marginY >= 0 ? y0 + wh : y0 + mh} x2={x0 - 14} y2={marginY >= 0 ? y0 + mh : y0 + wh}
        label={marginY >= 0 ? `rest ${fmt(marginY)}` : `${fmt(marginY)}`} lx={x0 - 22} ly={y0 + (wh + mh) / 2} rotate={-90}
      />

      {/* Z-meter */}
      <text x={gx + gw / 2} y={AY - 14} textAnchor="middle" fill={STEEL} fontSize="13" fontFamily={FONT}>Z</text>
      <rect x={gx} y={gy} width={gw} height={gh} fill="#0b2036" stroke={STEEL} strokeWidth="1.2" strokeDasharray="5 4" />
      <rect x={gx} y={AY + AH - wzh} width={gw} height={wzh} fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.8" />
      <text x={gx + gw / 2} y={AY + AH + 20} textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT}>H {fmt(ph)}</text>
      <text x={gx + gw / 2} y={AY + AH + 38} textAnchor="middle" fill={mz} fontSize="13" fontFamily={FONT}>
        {marginZ >= 0 ? `rest ${fmt(marginZ)}` : fmt(marginZ)}
      </text>
    </Frame>
  )
}

/* ──────────────────────── Draaien: langsdoorsnede ──────────────────────── */

export function TurnDrawing({ machine: m, d, l, result, uid }: { machine: TurnMachine; d: number; l: number; result: TurnResult; uid: string }) {
  const color = STATUS_COLOR[result.status]
  const AX = 74, AW = 376, AXIS = 154, HALF = 108
  const s = Math.min(AW / Math.max(m.maxLength, l), (HALF * 2) / Math.max(m.maxDiameter, d))
  const mw = m.maxLength * s, hw = (m.maxDiameter * s) / 2
  const ww = l * s, wh = d * s
  const bar = m.barDiameter * s
  const barOk = result.bar.status !== 'info'
  const label = `Langsdoorsnede draaibank: werkstuk ø ${fmt(d)} bij ${fmt(l)} mm. Max. zwenkdiameter ø ${fmt(m.maxDiameter)} mm, max. lengte ${fmt(m.maxLength)} mm, stafdoorlaat ø ${fmt(m.barDiameter)} mm. ${result.note}`
  const right = Math.max(mw, ww)
  const top = AXIS - Math.max(hw, wh / 2)
  const bottom = AXIS + Math.max(hw, wh / 2)

  return (
    <Frame id={uid} vb="0 0 520 336" label={label}>
      {/* spindel / klauw */}
      <rect x={AX - 22} y={AXIS - hw * 0.62} width="22" height={hw * 1.24} fill={`url(#${uid}-hatch)`} stroke={STEEL} strokeWidth="1.2" />
      {/* stafdoorlaat */}
      <rect
        x={8} y={AXIS - bar / 2} width={AX - 8} height={bar}
        fill={barOk ? STATUS_COLOR.info : 'none'} fillOpacity="0.18" stroke={STATUS_COLOR.info} strokeWidth="1.2" strokeDasharray="4 3"
      />
      <text x={8} y={AXIS - bar / 2 - 7} fill={STATUS_COLOR.info} fontSize="12" fontFamily={FONT}>staaf ø{fmt(m.barDiameter)}</text>

      {/* machine-omhulling + zwenkdiameter */}
      <rect x={AX} y={AXIS - hw} width={mw} height={hw * 2} fill="#0b2036" stroke={STEEL} strokeWidth="1.2" strokeDasharray="5 4" />
      <text x={AX + mw - 6} y={AXIS - hw - 8} textAnchor="end" fill={STEEL} fontSize="13" fontFamily={FONT}>
        max. zwenkdiameter ø{fmt(m.maxDiameter)}
      </text>

      {/* werkstuk */}
      <g key={`${d}-${l}-${result.status}`}>
        <rect x={AX} y={AXIS - wh / 2} width={ww} height={wh} fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
        <rect x={AX} y={AXIS - wh / 2} width={ww} height={wh} fill={`url(#${uid}-hatch)`} opacity="0.5" />
      </g>

      {/* hartlijn */}
      <line x1={AX - 40} y1={AXIS} x2={AX + right + 18} y2={AXIS} stroke={INK} strokeWidth="1" strokeDasharray="14 3 2 3" opacity="0.8" />

      {/* maatpijlen */}
      <Dim id={uid} x1={AX} y1={bottom + 16} x2={AX + ww} y2={bottom + 16} label={`L ${fmt(l)}`} lx={AX + ww / 2} ly={bottom + 33} />
      <Dim id={uid} x1={AX + right + 34} y1={AXIS - wh / 2} x2={AX + right + 34} y2={AXIS + wh / 2} label={`ø ${fmt(d)}`} lx={AX + right + 52} ly={AXIS} rotate={90} />

      {/* resterende lengte */}
      {result.marginL > 0 && ww < mw - 40 && (
        <Dim id={uid} color={GOLD} x1={AX + ww} y1={AXIS - 14} x2={AX + mw} y2={AXIS - 14} label={`rest ${fmt(result.marginL)}`} lx={AX + ww + (mw - ww) / 2} ly={AXIS - 22} />
      )}
      {result.marginL < 0 && (
        <Dim id={uid} color={STATUS_COLOR.over} x1={AX + mw} y1={top - 6} x2={AX + ww} y2={top - 6} label={fmt(result.marginL)} lx={AX + mw + (ww - mw) / 2} ly={top - 14} />
      )}
    </Frame>
  )
}
