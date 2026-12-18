import { motion } from 'framer-motion'
import { activity, parseAxes, parseMachine } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

export default function HeroVisual() {
  const milling = activity('cnc-milling')
  const turning = activity('cnc-turning')
  const lead = parseMachine(milling.machines?.[0] ?? '')
  const axes = parseAxes(lead.spec)

  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12, duration: 0.7, ease }}
      className="m-0 w-full min-w-0"
    >
      <div className="rounded-sm border border-white/20 p-1.5 sm:p-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-navy-deep">
          <img
            src="/images/draaiwerk-draaibank.jpg"
            alt="Nauwkeurig gedraaid RVS-onderdeel op een CNC-draaibank"
            width={480}
            height={380}
            {...{ fetchpriority: 'high' }}
            className="h-full w-full object-cover saturate-[0.9]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/55 via-transparent to-transparent" />
        </div>
      </div>
      <figcaption className="tnum mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
        {axes && (
          <span>
            Frezen {lead.name} · <span className="text-slate-200">X{axes.x} Y{axes.y} Z{axes.z}</span>
          </span>
        )}
        {turning.specifications?.maxDiameter && (
          <span>
            Draaien · max. <span className="text-slate-200">{turning.specifications.maxDiameter}</span>
          </span>
        )}
      </figcaption>
    </motion.figure>
  )
}
