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
    <motion.div
      {...fade(0)}
      className="mx-auto grid w-full min-w-0 max-w-[520px] grid-cols-3 gap-px overflow-hidden rounded-xl border border-navy-line/70 bg-navy-line/50 shadow-deep"
    >
      <figure className="relative col-span-3 m-0 aspect-[4/3] overflow-hidden bg-navy-deep">
        <img
          src="/images/draaiwerk-draaibank.jpg"
          alt="Nauwkeurig gedraaid RVS-onderdeel op een CNC-draaibank"
          width={480}
          height={380}
          fetchPriority="high"
          className="h-full w-full object-cover saturate-[0.85] contrast-[1.05]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />
        <figcaption className="absolute inset-x-5 bottom-4 text-white">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">Precisiedraaien</span>
          <span className="mt-1 block text-heading-md font-medium tracking-tight">Maatvast tot in de details</span>
        </figcaption>
      </figure>

      <div className="col-span-1 overflow-hidden bg-navy-deep">
        <img
          src="/images/frezen-freeswerk-dijk-fijnmetaal-nauwkeurige-afwerking.jpg"
          alt="Rij hoogwaardige freesgereedschappen in hardmetaal"
          width={459}
          height={704}
          loading="lazy"
          className="h-full min-h-[150px] w-full object-cover object-top"
        />
      </div>

      <div className="col-span-2 flex min-w-0 flex-col gap-px">
        <div className="flex-1 bg-gradient-to-b from-navy to-[#0c2c4d] p-4 text-white">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-soft">CNC-frezen · {lead.name}</p>
          {axes && (
            <dl className="tnum mt-4 grid grid-cols-3 gap-2 font-mono text-[11px]">
              {(
                [
                  ['X', axes.x],
                  ['Y', axes.y],
                  ['Z', axes.z],
                ] as const
              ).map(([k, val]) => (
                <div key={k} className="rounded-sm border border-navy-line/60 bg-navy-deep/60 px-2.5 py-2">
                  <dt className="text-primary-subdued">{k}</dt>
                  <dd className="text-[13px] text-white">{val}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="bg-navy-deep p-4 text-white">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d9a441]">CNC-draaien</p>
          <p className="tnum mt-1 font-mono text-display-md font-medium tracking-tight">
            {turning.specifications?.maxDiameter}
          </p>
          <p className="text-caption text-primary-subdued">maximale diameter</p>
        </div>
      </div>
    </motion.div>
  )
}
