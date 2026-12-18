import { motion } from 'framer-motion'
import { ArrowRight, Phone } from 'lucide-react'
import { ButtonLink } from './Button'
import HeroVisual from './HeroVisual'
import { content, phoneHref, yearsActive } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

// Zeer licht blueprint-raster, alleen aan de rechterkant zichtbaar.
const calmGrid = {
  backgroundImage: [
    'linear-gradient(to right, rgba(120,170,215,0.06) 1px, transparent 1px)',
    'linear-gradient(to bottom, rgba(120,170,215,0.06) 1px, transparent 1px)',
  ].join(','),
  backgroundSize: '64px 64px',
}

const stats = [
  { value: `${yearsActive}`, label: 'jaar ervaring' },
  { value: `${content.coreActivities.length}`, label: 'kernprocessen' },
  { value: `${content.materials.length}`, label: 'materiaalgroepen' },
  { value: `${content.sectors.length}`, label: 'sectoren' },
]

const { phone, city } = content.company.contact

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10 bg-[#0f1f39] pt-[5.5rem] sm:pt-[9rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          style={calmGrid}
          className="absolute inset-0 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent_65%)] [-webkit-mask-image:linear-gradient(to_left,rgba(0,0,0,0.9),transparent_65%)]"
        />
      </div>

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-7 px-5 pb-10 sm:gap-10 sm:px-6 sm:pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16 lg:pb-20">
        <div className="relative z-10 min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary-subdued"
          >
            Metaalbewerking
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-3 text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[3rem] xl:text-[3.5rem]"
          >
            CNC-frezen en draaien in {city}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-4 max-w-[30rem] text-[16px] leading-[1.7] text-slate-300 sm:text-[17px]"
          >
            Nauwkeurig frees- en draaiwerk voor enkelstuks en series, in eigen huis.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            id="hero-cta"
            className="mt-6 flex flex-col gap-3.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-6"
          >
            <ButtonLink href="#offerte" className="min-h-[48px] w-full sm:w-auto">
              Offerte aanvragen
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <a
              href={phoneHref(phone)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 self-center rounded-md px-2 text-[15px] font-medium text-slate-200 underline decoration-white/25 underline-offset-[6px] hover:text-white hover:decoration-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:opacity-80"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Bel {phone}
            </a>
          </motion.div>
        </div>

        <HeroVisual />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 pb-10 sm:px-6 lg:pb-14">
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease }}
          className="tnum grid grid-cols-2 border-y border-white/12 sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse px-1 py-4 sm:px-6 sm:first:pl-0 ${i % 2 === 1 ? 'border-l border-white/10 pl-5 sm:pl-6' : ''} ${
                i > 1 ? 'border-t border-white/10 sm:border-t-0' : ''
              } ${i > 0 ? 'sm:border-l sm:border-white/10' : ''}`}
            >
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">{s.label}</dt>
              <dd className="font-mono text-[1.75rem] font-medium leading-none tracking-[-0.04em] text-white">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
