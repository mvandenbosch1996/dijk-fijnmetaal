import { motion } from 'framer-motion'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { ButtonLink } from './Button'
import HeroVisual from './HeroVisual'
import { content, phoneHref, yearsActive } from '../lib/content'

const ease = [0.22, 1, 0.36, 1] as const

// Rustig blueprint-raster: ruimer, ~halve opacity, nog maar licht zichtbaar.
const calmGrid = {
  backgroundImage: [
    'linear-gradient(to right, rgba(120,170,215,0.085) 1px, transparent 1px)',
    'linear-gradient(to bottom, rgba(120,170,215,0.085) 1px, transparent 1px)',
    'linear-gradient(to right, rgba(120,170,215,0.032) 1px, transparent 1px)',
    'linear-gradient(to bottom, rgba(120,170,215,0.032) 1px, transparent 1px)',
  ].join(','),
  backgroundSize: '200px 200px, 200px 200px, 40px 40px, 40px 40px',
}

const stats = [
  { value: `${yearsActive}`, label: 'jaar ervaring' },
  { value: `${content.coreActivities.length}`, label: 'kernprocessen' },
  { value: `${content.materials.length}`, label: 'materiaalgroepen' },
  { value: `${content.sectors.length}`, label: 'sectoren' },
]

const checks = ['Enkelstuks tot middelgrote series', 'Frezen, draaien & zagen in eigen huis', 'Gevestigd in Assen']

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-white/10 bg-[linear-gradient(100deg,#0f1f39_0%,#11264a_40%,#1b3a66_100%)] pt-24 sm:pt-[9.5rem]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* outer: zachte uitloop richting stats-strook en sectie eronder */}
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_92%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_92%)]">
          {/* inner: raster smelt weg rond kop, tekst en knoppen; blijft voelbaar rechts en aan de randen */}
          <div
            style={calmGrid}
            className="absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_42%,transparent_0%,rgba(0,0,0,0.2)_60%,black_100%)] [-webkit-mask-image:radial-gradient(ellipse_75%_70%_at_50%_42%,transparent_0%,rgba(0,0,0,0.2)_60%,black_100%)] lg:opacity-100 lg:[mask-image:radial-gradient(ellipse_52%_62%_at_27%_46%,transparent_0%,transparent_35%,rgba(0,0,0,0.3)_68%,black_100%)] lg:[-webkit-mask-image:radial-gradient(ellipse_52%_62%_at_27%_46%,transparent_0%,transparent_35%,rgba(0,0,0,0.3)_68%,black_100%)]"
          />
        </div>
        <div className="absolute inset-x-0 top-0 h-[3px] bg-navy-line" />
      </div>

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-12 sm:gap-12 sm:px-6 sm:pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,530px)] lg:gap-14 lg:pb-24">
        <div className="relative z-10 min-w-0 lg:pt-2.5">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-subdued"
          >
            <span aria-hidden className="h-px w-6 bg-[#d9a441]" />
            Gespecialiseerd sinds {content.company.foundedYear}
          </motion.p>

          <div className="mt-4 sm:mt-[19px] border-l-[3px] border-navy-line pl-3.5">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
              className="text-[2.25rem] font-medium leading-[1.06] tracking-[-0.035em] text-white sm:text-[3.25rem] lg:text-[2.75rem] xl:text-[3.5rem]"
            >
              Precisie in metaalbewerking &amp; CNC-toelevering
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-[31.5rem] sm:mt-8 text-[17px] leading-[1.73] tracking-[-0.005em] text-slate-300"
          >
            Specialist in nauwkeurig CNC-frezen, draaien en zagen in Assen. Van enkelstuks tot middelgrote series voor industrie en machinebouw.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            id="hero-cta"
            className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
          >
            <ButtonLink href="#offerte" className="min-h-[48px]">
              Vraag direct een offerte aan
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={phoneHref(content.company.contact.phone)}
              variant="onDark"
              className="min-h-[48px] !bg-transparent !ring-white/45"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Bel {content.company.contact.phone}
            </ButtonLink>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="mt-6 flex flex-col gap-2 sm:mt-[30px] sm:gap-[9px] text-[14px] leading-6 text-slate-200"
          >
            {checks.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check className="h-4 w-4 text-[#5b9bd5]" aria-hidden />
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <HeroVisual />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-5 pb-12 sm:px-6 lg:pb-16">
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="tnum grid grid-cols-2 overflow-hidden rounded-lg border border-t-[3px] border-white/15 border-t-navy-line bg-[#1e385f]/90 shadow-deep sm:grid-cols-4"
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
