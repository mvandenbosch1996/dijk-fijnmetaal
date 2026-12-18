import type { MachineInfo } from '../lib/machines'

/** Schematisch werkbereik (CAD-lijntekening) op basis van de machinegegevens. Geen foto, geen verzinsel. */
export default function MachineSketch({ machine }: { machine: MachineInfo }) {
  const n = (i: number) => Number(machine.stats[i].value) || 1
  const line = 'stroke-[#5b9bd5]'
  const dim = 'fill-slate-400 font-mono text-[9px]'

  let body
  if (machine.kind === 'frezen') {
    const w = 140
    const h = Math.round((w * n(1)) / n(0))
    body = (
      <>
        <rect x="30" y="16" width={w} height={h} className={`${line} fill-primary/10`} strokeWidth="1.2" strokeDasharray="4 3" />
        <path d={`M30 ${h + 26}h${w}M30 ${h + 22}v8M${w + 30} ${h + 22}v8`} className={line} strokeWidth="1" fill="none" />
        <text x={30 + w / 2} y={h + 40} textAnchor="middle" className={dim}>X {n(0)}</text>
        <text x="22" y={16 + h / 2} textAnchor="middle" transform={`rotate(-90 22 ${16 + h / 2})`} className={dim}>Y {n(1)}</text>
        <text x={30 + w / 2} y={16 + h / 2 + 3} textAnchor="middle" className="fill-white/80 font-mono text-[10px]">Z {n(2)}</text>
      </>
    )
  } else if (machine.kind === 'draaien') {
    const w = 150
    const h = Math.round((w * n(0)) / n(2) / 2)
    body = (
      <>
        <path d={`M30 ${14 + h + 10}h${w + 20}`} className={line} strokeWidth="1" strokeDasharray="8 3 2 3" />
        <rect x="30" y="16" width={w} height={h * 2 - 18} className={`${line} fill-primary/10`} strokeWidth="1.2" />
        <text x={30 + w / 2} y={h * 2 + 30} textAnchor="middle" className={dim}>L {n(2)}</text>
        <text x={30 + w / 2} y={16 + h - 6} textAnchor="middle" className="fill-white/80 font-mono text-[10px]">Ø {n(0)}</text>
      </>
    )
  } else {
    body = (
      <>
        <rect x="30" y="34" width="150" height="34" className={`${line} fill-primary/10`} strokeWidth="1.2" />
        <path d="M105 12v62" className="stroke-white/70" strokeWidth="1.4" strokeDasharray="5 3" />
        <path d="M30 86h150M30 82v8M180 82v8" className={line} strokeWidth="1" fill="none" />
        <text x="105" y="102" textAnchor="middle" className={dim}>tot {n(0)} mm</text>
      </>
    )
  }

  return (
    <svg viewBox="0 0 210 140" role="img" aria-label={`Schematisch werkbereik ${machine.name}`} className="h-auto w-full max-w-[210px]">
      {body}
    </svg>
  )
}
