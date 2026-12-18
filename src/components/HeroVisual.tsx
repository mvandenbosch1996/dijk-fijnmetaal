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
      className="mx-auto grid w-full min-w-0 max-w-[530px] grid-cols-5 gap-px overflow-hidden rounded-xl border border-white/25 bg-white/10 shadow-deep"
    >
      <figure className="relative col-span-5 m-0 aspect-[4/3] overflow-hidden bg-navy-deep">
        <img
          src="/images/draaiwerk-draaibank.jpg"
          alt="Nauwkeurig gedraaid RVS-onderdeel op een CNC-draaibank"
          width={480}
          height={380}
          {...{ fetchpriority: 'high' }}
          className="h-full w-full object-cover saturate-[0.85] contrast-[1.05]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />
        <figcaption className="absolute inset-x-5 bottom-[22px] text-white">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">Precisiedraaien</span>
          <span className="mt-1.5 block text-[17.5px] font-medium leading-snug tracking-[-0.02em]">Maatvast tot in de details</span>
        </figcaption>
      </figure>

      <div className="relative col-span-2 overflow-hidden bg-navy-deep">
        <img
          src="/images/frezen-freeswerk-dijk-fijnmetaal-nauwkeurige-afwerking.jpg"
          alt="Rij hoogwaardige freesgereedschappen in hardmetaal"
          width={459}
          height={704}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>

      <div className="col-span-3 flex min-h-[282px] min-w-0 flex-col gap-px">
        <div className="flex-1 bg-[#1e385f] p-5 text-white">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5b9bd5]">CNC-frezen · {lead.name}</p>
          {axes && (
            <dl className="tnum mt-3.5 grid grid-cols-3 gap-2 font-mono text-[10px]">
              {(
                [
                  ['X', axes.x],
                  ['Y', axes.y],
                  ['Z', axes.z],
                ] as const
              ).map(([k, val]) => (
                <div key={k} className="rounded-md border border-white/10 bg-[#0f1f39] px-2.5 py-2">
                  <dt className="text-primary-subdued">{k}</dt>
                  <dd className="mt-0.5 text-[17px] font-medium leading-tight text-white">{val}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="flex-1 bg-gradient-to-b from-[#0c2032] to-[#091928] p-5 text-white">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d9a441]">CNC-draaien</p>
          <p className="tnum mt-2.5 font-mono text-[30px] font-medium leading-none tracking-tight">
            {turning.specifications?.maxDiameter}
          </p>
          <p className="mt-1 text-[14px] text-slate-300">maximale diameter</p>
        </div>
      </div>
    </motion.div>
  )
}
