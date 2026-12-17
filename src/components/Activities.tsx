import { motion } from 'framer-motion'
import { Axis3d, Disc3, Layers, Slice, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import Reveal from './Reveal'
import { activity, content, parseAxes, parseMachine } from '../lib/content'

interface CardProps {
  className?: string
  children: ReactNode
  dark?: boolean
}

function Card({ className = '', children, dark }: CardProps) {
  const skin = dark
    ? 'border border-white/25 bg-primary text-white'
    : 'border border-t-[3px] border-primary bg-white text-ink'
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative flex flex-col overflow-hidden rounded-lg shadow-card will-change-transform ${skin} ${className}`}
    >
      {children}
    </motion.article>
  )
}

function CardImage({ src, alt, pos = 'center' }: { src: string; alt: string; pos?: string }) {
  return (
    <div className="relative h-48 shrink-0 overflow-hidden bg-steel-900">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        style={{ objectPosition: pos }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
    </div>
  )
}

function IconChip({ icon: Icon, index }: { icon: LucideIcon; index: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary ring-1 ring-primary/20">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="font-mono text-[11px] tracking-[0.18em] text-ink-mute">{index}</span>
    </div>
  )
}

function Stat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="rounded-md bg-canvas-soft px-3 py-2.5 ring-1 ring-hairline">
      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-mute">{label}</dt>
      <dd className="tnum mt-0.5 font-mono text-[17px] text-ink">
        {value}
        {unit && <span className="ml-1 text-[12px] text-ink-mute">{unit}</span>}
      </dd>
    </div>
  )
}

export default function Activities() {
  const milling = activity('cnc-milling')
  const turning = activity('cnc-turning')
  const sawing = activity('sawing')
  const saw = parseMachine(sawing.machines?.[0] ?? '')
  const sawCapacity = saw.spec.match(/(\d+)/)?.[1] ?? ''

  const turnSpecs = [
    { label: 'Max. diameter', value: turning.specifications?.maxDiameter ?? '' },
    { label: 'Stafaanvoer', value: turning.specifications?.barFeedDiameter ?? '' },
    { label: 'Max. lengte', value: turning.specifications?.maxLength ?? '' },
  ]

  return (
    <section
      id="activiteiten"
      className="relative isolate overflow-hidden border-t border-white/10 bg-slate-800 py-20 text-white lg:py-28"
    >
      <div
        aria-hidden
        className="hairline-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div aria-hidden className="section-rule" />
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Kernactiviteiten</p>
          <h2 className="mt-4 text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[2.75rem] lg:text-display-xl">
            Machinepark &amp; specificaties
          </h2>
          <p className="mt-5 text-body-lg text-slate-300">
            Van enkelstuks tot middelgrote series: drie kernprocessen, één streven naar maatvaste, strak afgewerkte
            componenten.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Card className="h-full">
              <CardImage
                src="/images/dijk-fijnmechanische-bewerking-frezen.jpg"
                alt="Freesmachine bewerkt een metalen werkstuk"
              />
              <div className="flex flex-1 flex-col p-8">
                <IconChip icon={Axis3d} index="01" />
                <h3 className="mt-5 text-display-md font-medium tracking-[-0.02em]">{milling.title}</h3>
                <p className="mt-2 text-body-md text-ink-secondary">{milling.description}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {milling.machines?.map((m) => {
                    const { name, spec } = parseMachine(m)
                    const axes = parseAxes(spec)
                    return (
                      <div key={m} className="rounded-lg bg-white p-4 ring-1 ring-hairline">
                        <p className="text-[15px] font-medium text-ink">{name}</p>
                        <p className="text-caption text-ink-mute">Verplaatsingsbereik (mm)</p>
                        {axes ? (
                          <dl className="mt-3 grid grid-cols-3 gap-2">
                            <Stat label="X" value={axes.x} />
                            <Stat label="Y" value={axes.y} />
                            <Stat label="Z" value={axes.z} />
                          </dl>
                        ) : (
                          <p className="tnum mt-3 font-mono text-[13px]">{spec}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <Card className="h-full">
              <CardImage src="/images/draaiwerk-draaibank.jpg" alt="Gedraaid RVS-onderdeel op een CNC-draaibank" />
              <div className="flex flex-1 flex-col p-8">
                <IconChip icon={Disc3} index="02" />
                <h3 className="mt-5 text-display-md font-medium tracking-[-0.02em]">{turning.title}</h3>
                <p className="mt-2 text-body-md text-ink-secondary">{turning.description}</p>
                <dl className="mt-6 grid grid-cols-3 gap-2 lg:grid-cols-1 xl:grid-cols-3">
                  {turnSpecs.map((s) => (
                    <Stat key={s.label} label={s.label} value={s.value} />
                  ))}
                </dl>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.04} className="lg:col-span-5">
            <Card className="h-full">
              <CardImage
                src="/images/zagen-metaalbewerking-dijk-fijnmetaal.jpg"
                alt="Zaagblad snijdt door een metalen profiel"
                pos="center 25%"
              />
              <div className="flex flex-1 flex-col p-8">
                <IconChip icon={Slice} index="03" />
                <h3 className="mt-5 text-display-md font-medium tracking-[-0.02em]">{sawing.title}</h3>
                <p className="mt-2 text-body-md text-ink-secondary">{sawing.description}</p>
                <div className="mt-6 flex items-end justify-between rounded-lg bg-canvas-soft p-4 ring-1 ring-hairline">
                  <div>
                    <p className="text-[15px] font-medium text-ink">{saw.name}</p>
                    <p className="text-caption text-ink-mute">zaagcapaciteit</p>
                  </div>
                  <p className="tnum font-mono text-display-md tracking-tight text-ink">
                    <span className="mr-1.5 text-[13px] text-ink-mute">tot</span>
                    {sawCapacity}
                    <span className="ml-1 text-[13px] text-ink-mute">mm</span>
                  </p>
                </div>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <Card className="h-full" dark>
              <div className="flex flex-1 flex-col p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white ring-1 ring-white/25">
                    <Layers className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-white/60">04</span>
                </div>
                <h3 className="mt-5 text-display-md font-medium tracking-[-0.02em]">Materialen</h3>
                <p className="mt-2 max-w-md text-body-md text-white/80">
                  Wij bewerken een breed palet aan hoogwaardige materialen, steeds met dezelfde focus op nauwkeurigheid
                  en afwerking.
                </p>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {content.materials.map((m) => (
                    <li
                      key={m}
                      className="rounded-sm border border-white/30 bg-white px-4 py-2 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
