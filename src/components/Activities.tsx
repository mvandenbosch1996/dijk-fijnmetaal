import { motion } from 'framer-motion'
import { ArrowRight, Axis3d, Disc3, Layers, Slice, type LucideIcon } from 'lucide-react'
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
    <div className="relative h-36 shrink-0 sm:h-48 overflow-hidden bg-steel-900">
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

/** Titel als gestrekte link: de hele kaart is klikbaar, met zichtbare focus-ring op de kaart. */
function CardTitle({ href, children }: { href: string; children: ReactNode }) {
  return (
    <h3 className="mt-4 text-display-md sm:mt-5 font-medium tracking-[-0.02em]">
      <a
        href={href}
        className="rounded-sm after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[-3px] focus-visible:after:outline-primary"
      >
        {children}
      </a>
    </h3>
  )
}

function MoreLink({ label }: { label: string }) {
  return (
    <p aria-hidden className="mt-auto flex items-center gap-1.5 pt-4 text-[14px] font-medium text-primary group-hover:underline sm:pt-5">
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </p>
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

/** Splitst "ø 300 mm" / "500 mm" / "760" in kental, eenheid en Ø-vlag (data blijft uit content.json). */
function splitMeasure(raw: string, fallbackUnit = '') {
  const m = raw.trim().match(/^([øØ⌀])?[ ]*([0-9]+(?:[.,][0-9]+)?)[ ]*([a-zA-Z]+)?$/)
  if (!m) return { dia: false, value: raw, unit: fallbackUnit }
  return { dia: Boolean(m[1]), value: m[2], unit: m[3] ?? fallbackUnit }
}

function axisUnit(spec: string) {
  return spec.match(/([a-zA-Z]+)[ ]*$/)?.[1] ?? ''
}

function Stat({ label, raw, unit }: { label: string; raw: string; unit?: string }) {
  const { dia, value, unit: u } = splitMeasure(raw, unit)
  return (
    <div className="min-w-0 rounded-md bg-canvas-soft px-2 py-2 ring-1 ring-hairline sm:px-3 sm:py-2.5">
      <dt className="text-[11px] font-medium uppercase leading-tight tracking-[0.02em] sm:tracking-[0.06em] text-ink-mute">
        {label}
      </dt>
      <dd className="tnum mt-1 whitespace-nowrap font-mono text-[19px] font-semibold leading-none tracking-tight text-ink sm:text-[21px]">
        {dia && <span aria-label="diameter">Ø</span>}
        {value}
        {u && <span className="ml-0.5 text-[11px] font-medium text-ink-mute sm:text-[12px]">{u}</span>}
      </dd>
    </div>
  )
}

export default function Activities() {
  const milling = activity('cnc-milling')
  const turning = activity('cnc-turning')
  const sawing = activity('sawing')
  const saw = parseMachine(sawing.machines?.[0] ?? '')
  const sawUnit = saw.spec.match(/[0-9]+[ ]*([a-zA-Z]+)[ ]*$/)?.[1] ?? ''
  const sawCapacity = saw.spec.match(/(\d+)/)?.[1] ?? ''

  const turnSpecs = [
    { label: 'Max. Ø', raw: turning.specifications?.maxDiameter ?? '' },
    { label: 'Staaf Ø', raw: turning.specifications?.barFeedDiameter ?? '' },
    { label: 'Lengte', raw: turning.specifications?.maxLength ?? '' },
  ]

  return (
    <section
      id="activiteiten"
      className="relative isolate overflow-hidden border-t border-white/10 bg-slate-800 py-14 text-white sm:py-20 lg:py-28"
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
          <a
            href="/machinepark"
            className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-sm font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-primary-subdued underline-offset-4 hover:text-white hover:underline active:text-white/70"
          >
            Alle machines bekijken
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Card className="h-full">
              <CardImage
                src="/images/dijk-fijnmechanische-bewerking-frezen.jpg"
                alt="Freesmachine bewerkt een metalen werkstuk"
              />
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <IconChip icon={Axis3d} index="01" />
                <CardTitle href="/bewerkingen/cnc-frezen">{milling.title}</CardTitle>
                <p className="mt-2 text-body-md text-ink-secondary">{milling.description}</p>
                <div className="mt-4 grid gap-3 sm:mt-6 sm:gap-4 sm:grid-cols-2">
                  {milling.machines?.map((m) => {
                    const { name, spec } = parseMachine(m)
                    const axes = parseAxes(spec)
                    return (
                      <div key={m} className="rounded-lg bg-white p-3 ring-1 sm:p-4 ring-hairline">
                        <p className="text-[15px] font-medium text-ink">{name}</p>
                        <p className="text-caption text-ink-mute">Verplaatsingsbereik</p>
                        {axes ? (
                          <dl className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-3 sm:gap-2">
                            <Stat label="X" raw={axes.x} unit={axisUnit(spec)} />
                            <Stat label="Y" raw={axes.y} unit={axisUnit(spec)} />
                            <Stat label="Z" raw={axes.z} unit={axisUnit(spec)} />
                          </dl>
                        ) : (
                          <p className="tnum mt-3 font-mono text-[13px]">{spec}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
                <MoreLink label="Bekijk CNC-frezen" />
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <Card className="h-full">
              <CardImage src="/images/draaiwerk-draaibank.jpg" alt="Gedraaid RVS-onderdeel op een CNC-draaibank" />
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <IconChip icon={Disc3} index="02" />
                <CardTitle href="/bewerkingen/cnc-draaien">{turning.title}</CardTitle>
                <p className="mt-2 text-body-md text-ink-secondary">{turning.description}</p>
                <dl className="mt-4 grid grid-cols-3 gap-1.5 sm:mt-6 sm:gap-2 lg:grid-cols-1 xl:grid-cols-3">
                  {turnSpecs.map((s) => (
                    <Stat key={s.label} label={s.label} raw={s.raw} />
                  ))}
                </dl>
                <MoreLink label="Bekijk CNC-draaien" />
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
              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <IconChip icon={Slice} index="03" />
                <CardTitle href="/bewerkingen/zagen-en-afwerken">{sawing.title}</CardTitle>
                <p className="mt-2 text-body-md text-ink-secondary">{sawing.description}</p>
                <div className="mt-4 flex items-end justify-between gap-3 rounded-lg bg-canvas-soft p-3 sm:mt-6 sm:p-4 ring-1 ring-hairline">
                  <div>
                    <p className="text-[15px] font-medium text-ink">{saw.name}</p>
                    <p className="text-caption text-ink-mute">zaagcapaciteit</p>
                  </div>
                  <p className="tnum whitespace-nowrap font-mono text-[24px] font-semibold leading-none tracking-tight text-ink sm:text-display-md">
                    <span className="mr-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-ink-mute">tot</span>
                    {sawCapacity}
                    <span className="ml-1 text-[12px] font-medium text-ink-mute">{sawUnit}</span>
                  </p>
                </div>
                <MoreLink label="Bekijk zagen" />
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <Card className="h-full" dark>
              <div className="flex flex-1 flex-col p-5 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-white ring-1 ring-white/25">
                    <Layers className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-white/60">04</span>
                </div>
                <h3 className="mt-4 text-display-md sm:mt-5 font-medium tracking-[-0.02em]">Materialen</h3>
                <p className="mt-2 max-w-md text-body-md text-white/80">
                  Wij bewerken een breed palet aan hoogwaardige materialen, steeds met dezelfde focus op nauwkeurigheid
                  en afwerking.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-2.5">
                  {content.materials.map((m) => (
                    <li
                      key={m}
                      className="min-w-0 rounded-sm border border-white/20 bg-white/[0.07] px-3.5 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.10),0_1px_2px_rgba(6,26,48,0.45)] ring-1 ring-inset ring-primary-soft/20 sm:text-[13px]"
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
