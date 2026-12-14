import { motion } from 'framer-motion'
import { activity, parseAxes, parseMachine } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease },
})

export default function HeroVisual() {
  const milling = activity('cnc-milling')
  const turning = activity('cnc-turning')
  const lead = parseMachine(milling.machines?.[0] ?? '')
  const axes = parseAxes(lead.spec)

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-[520px] grid-cols-3 gap-3 sm:gap-4">
      <motion.figure
        {...fade(0)}
        className="relative col-span-3 m-0 aspect-[16/10] overflow-hidden rounded-xl border border-white/25 bg-steel-900 shadow-deep"
      >
        <img
          src="/images/draaiwerk-draaibank.jpg"
          alt="Nauwkeurig gedraaid RVS-onderdeel op een CNC-draaibank"
          width={480}
          height={380}
          fetchPriority="high"
          className="h-full w-full object-cover saturate-[0.85] contrast-[1.05]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <figcaption className="absolute inset-x-5 bottom-4 text-white">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">Precisiedraaien</span>
          <span className="mt-1 block text-heading-md font-medium tracking-tight">Maatvast tot in de details</span>
        </figcaption>
      </motion.figure>

      <motion.div
        {...fade(0.1)}
        className="col-span-1 overflow-hidden rounded-lg border border-white/25 bg-steel-900 shadow-float"
      >
        <img
          src="/images/frezen-freeswerk-dijk-fijnmetaal-nauwkeurige-afwerking.jpg"
          alt="Rij hoogwaardige freesgereedschappen in hardmetaal"
          width={459}
          height={704}
          loading="lazy"
          className="h-full min-h-[150px] w-full object-cover object-top"
        />
      </motion.div>

      <div className="col-span-2 flex min-w-0 flex-col gap-3 sm:gap-4">
        <motion.div
          {...fade(0.2)}
          className="rounded-lg border border-primary bg-white p-4 text-ink shadow-float"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">CNC-frezen</p>
          <p className="mt-1 text-[15px] font-medium">{lead.name}</p>
          {axes && (
            <dl className="tnum mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
              {(
                [
                  ['X', axes.x],
                  ['Y', axes.y],
                  ['Z', axes.z],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="rounded-sm bg-canvas-soft px-2 py-1.5 ring-1 ring-hairline">
                  <dt className="text-ink-mute">{k}</dt>
                  <dd className="text-[13px] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </motion.div>

        <motion.div
          {...fade(0.3)}
          className="rounded-lg border border-white/25 bg-primary p-4 text-white shadow-deep"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">CNC-draaien</p>
          <p className="tnum mt-1 font-mono text-display-md font-medium tracking-tight">
            {turning.specifications?.maxDiameter}
          </p>
          <p className="text-caption text-white/80">maximale diameter</p>
        </motion.div>
      </div>
    </div>
  )
}
