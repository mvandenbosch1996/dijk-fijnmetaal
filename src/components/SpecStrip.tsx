import type { SpecStat } from '../lib/machines'

/** 3-koloms CAD-spec-strip (donker). Altijd drie kolommen, ook op 375 px. */
export default function SpecStrip({ stats, label }: { stats: SpecStat[]; label?: string }) {
  return (
    <dl
      aria-label={label}
      className="tnum grid grid-cols-3 gap-px overflow-hidden rounded-md bg-white/15 ring-1 ring-white/15"
    >
      {stats.map((s) => (
        <div key={s.label} className="min-w-0 bg-[#0b1a31] px-2.5 py-3 sm:px-4 sm:py-3.5">
          <dt className="truncate font-mono text-[10px] uppercase leading-tight tracking-[0.08em] text-slate-400 sm:text-[11px] sm:tracking-[0.14em]">
            {s.label}
          </dt>
          <dd className="mt-1.5 whitespace-nowrap font-mono text-[18px] font-medium leading-none tracking-[-0.02em] text-white sm:text-[24px]">
            {s.dia && <span aria-label="diameter">Ø</span>}
            {s.value}
            {s.unit && <span className="ml-1 text-[10px] font-normal text-primary-subdued sm:text-[12px]">{s.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
