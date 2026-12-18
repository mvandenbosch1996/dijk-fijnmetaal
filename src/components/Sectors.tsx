import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Cog, Gem, HeartPulse, Ship, type LucideIcon } from 'lucide-react'
import { ButtonLink } from './Button'
import Reveal from './Reveal'
import { content } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

const visuals: Record<string, { icon: LucideIcon; src: string; alt: string }> = {
  'Medische industrie': {
    icon: HeartPulse,
    src: '/images/draaiwerk-draaibank.jpg',
    alt: 'Fijn afgewerkt gedraaid onderdeel met gladde RVS-oppervlakken',
  },
  Machinebouw: {
    icon: Cog,
    src: '/images/dijk-fijnmechanische-bewerking-frezen.jpg',
    alt: 'Frees bewerkt een maatvast machine-onderdeel',
  },
  Scheepsbouw: {
    icon: Ship,
    src: '/images/zagen-metaalbewerking-dijk-fijnmetaal.jpg',
    alt: 'Metalen profiel in een zaagmachine',
  },
  'Design & Architectuur': {
    icon: Gem,
    src: '/images/frezen-freeswerk-dijk-fijnmetaal-nauwkeurige-afwerking.jpg',
    alt: 'Glanzende, precies afgewerkte freesgereedschappen',
  },
}

export default function Sectors() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const sectors = content.sectors
  const current = sectors[active]
  const visual = visuals[current.name] ?? visuals.Machinebouw
  const Icon = visual.icon

  const focusTab = (i: number) => {
    const next = (i + sectors.length) % sectors.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        e.preventDefault()
        focusTab(active + 1)
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        e.preventDefault()
        focusTab(active - 1)
        break
      case 'Home':
        e.preventDefault()
        focusTab(0)
        break
      case 'End':
        e.preventDefault()
        focusTab(sectors.length - 1)
        break
    }
  }

  return (
    <section id="sectoren" className="relative isolate overflow-hidden border-t border-white/10 bg-slate-800 py-20 text-white lg:py-28">
      <div
        aria-hidden
        className="hairline-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div aria-hidden className="section-rule" />
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Sectoren</p>
          <h2 className="mt-4 text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] sm:text-[2.75rem] lg:text-display-xl">
            Precisie voor veeleisende branches
          </h2>
          <p className="mt-5 text-body-lg text-white/70">
            Onze componenten vinden hun weg naar sectoren waar afwijkingen geen optie zijn.
          </p>
        </Reveal>

        <div className="mt-12 grid min-w-0 gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
          <Reveal className="min-w-0">
            <div
              role="tablist"
              aria-label="Sectoren"
              onKeyDown={onKeyDown}
              className="grid min-w-0 grid-cols-2 gap-2 lg:flex lg:flex-col"
            >
              {sectors.map((s, i) => {
                const V = visuals[s.name]?.icon ?? Cog
                const selected = i === active
                return (
                  <button
                    key={s.name}
                    ref={(el) => {
                      tabRefs.current[i] = el
                    }}
                    role="tab"
                    id={`sector-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`sector-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    className="group relative flex min-h-[56px] min-w-0 items-center gap-2 rounded-lg px-2.5 py-3 text-left text-white/70 ring-1 ring-white/10 hover:text-white active:scale-[0.98] aria-selected:text-white sm:gap-3 sm:px-4 lg:ring-0"
                  >
                    {selected && (
                      <motion.span
                        layoutId="sector-active"
                        aria-hidden
                        className="absolute inset-0 rounded-lg bg-white/10 ring-1 ring-white/20"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      >
                        <span className="absolute inset-y-2.5 left-0 w-[3px] rounded-r-sm bg-primary" />
                      </motion.span>
                    )}
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-lg bg-white/[0.05] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <span className="relative flex h-8 w-8 shrink-0 sm:h-9 sm:w-9 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/10">
                      <V className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span className="relative min-w-0 text-[14px] font-normal leading-tight sm:text-[15px]">
                      {s.name}
                    </span>
                    <span className="relative ml-auto hidden font-mono text-[11px] tracking-[0.18em] text-white/40 lg:block">
                      0{i + 1}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div
              className="relative w-full min-w-0 max-w-full overflow-hidden rounded-xl border-t-[3px] border-primary bg-white/[0.05] p-2 shadow-deep ring-1 ring-white/15"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  role="tabpanel"
                  id={`sector-panel-${active}`}
                  aria-labelledby={`sector-tab-${active}`}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease }}
                  className="grid min-w-0 gap-2 rounded-lg md:grid-cols-2"
                >
                  <div className="flex min-w-0 flex-col justify-between break-words rounded-lg p-5 sm:p-8">
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white shadow-glow">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                        Sector 0{active + 1} / 0{sectors.length}
                      </p>
                      <h3 className="mt-3 text-[1.875rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-display-lg">
                        {current.name}
                      </h3>
                      <p className="mt-4 text-body-lg text-white/75">{current.description}</p>
                    </div>
                    <div className="mt-8">
                      <ButtonLink href="#offerte" variant="onDark">
                        Offerte voor {current.name.toLowerCase()}
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="relative min-h-[260px] overflow-hidden rounded-lg bg-steel-900 md:min-h-[380px]">
                    <img
                      src={visual.src}
                      alt={visual.alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover saturate-[0.85]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
