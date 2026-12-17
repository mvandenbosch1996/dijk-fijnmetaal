import { motion } from 'framer-motion'
import { ArrowRight, Check, Cog } from 'lucide-react'
import { ButtonLink } from './Button'
import HeroVisual from './HeroVisual'
import TechGrid from './TechGrid'
import { content, yearsActive } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

const stats = [
  { value: `${yearsActive}`, label: 'jaar ervaring' },
  { value: `${content.coreActivities.length}`, label: 'kernprocessen' },
  { value: `${content.materials.length}`, label: 'materiaalgroepen' },
  { value: `${content.sectors.length}`, label: 'sectoren' },
]

const checks = ['Enkelstuks tot middelgrote series', 'Frezen, draaien & zagen in eigen huis', 'Gevestigd in Assen']

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_70%_60%_at_80%_20%,rgba(47,110,165,0.22),transparent_70%),linear-gradient(180deg,#0a2540_0%,#061a30_100%)] pt-28 sm:pt-[9.5rem]">
      <TechGrid />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:pb-24">
        <div className="relative z-10 min-w-0">
          <div className="border-l-[3px] border-navy-line pl-5 sm:pl-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-primary-subdued"
            >
              Gespecialiseerd sinds {content.company.foundedYear}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="mt-4 text-[2.25rem] font-medium leading-[1.04] tracking-[-0.035em] text-white sm:text-[3.25rem] lg:text-[3.5rem]"
            >
              Luxe precisie in metaalbewerking &amp; CNC-toelevering
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-body-lg text-slate-300"
          >
            {content.company.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="#offerte">
              Vraag direct een offerte aan
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="#activiteiten" variant="onDark">
              <Cog className="h-4 w-4" aria-hidden />
              Bekijk ons machinepark
            </ButtonLink>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-7 flex flex-col gap-2 text-[14px] text-slate-200"
          >
            {checks.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-primary-soft" aria-hidden />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:pb-16">
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="tnum grid grid-cols-2 overflow-hidden rounded-lg border border-t-[3px] border-white/15 border-t-navy-line bg-gradient-to-b from-navy/90 to-navy-deep/90 shadow-deep sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse px-6 py-5 ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${
                i > 1 ? 'border-t border-white/10 sm:border-t-0' : ''
              } ${i > 0 ? 'sm:border-l sm:border-white/10' : ''}`}
            >
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">{s.label}</dt>
              <dd className="font-mono text-[2rem] font-medium leading-none tracking-[-0.04em] text-white">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
