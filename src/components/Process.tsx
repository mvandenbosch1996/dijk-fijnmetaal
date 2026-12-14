import { ArrowRight, Cog, FileText, FileUp, type LucideIcon } from 'lucide-react'
import { ButtonLink } from './Button'
import Reveal from './Reveal'

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FileUp,
    title: 'Tekening aanleveren',
    text: 'Stuur je tekening of 3D-model (STEP, DXF, PDF) met de gewenste aantallen en het materiaal via het offerteformulier.',
  },
  {
    icon: FileText,
    title: 'Offerte op maat',
    text: 'Wij beoordelen je aanvraag en sturen een offerte die past bij jouw onderdeel, serie en specificaties.',
  },
  {
    icon: Cog,
    title: 'CNC-productie',
    text: 'Na akkoord maken wij je onderdeel op onze CNC-frees-, draai- en zaagmachines in Assen.',
  },
]

export default function Process() {
  return (
    <section
      id="werkwijze"
      className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-20 text-white lg:py-28"
    >
      <div
        aria-hidden
        className="hairline-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div aria-hidden className="section-rule" />
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Werkwijze</p>
          <h2 className="mt-4 text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[2.75rem] lg:text-display-xl">
            In drie stappen van tekening naar onderdeel
          </h2>
          <p className="mt-5 text-body-lg text-slate-300">
            Eenvoudig werk uit handen geven: wij nemen het over zodra je tekening binnen is.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <Reveal delay={i * 0.1} className="h-full">
                <div className="flex h-full flex-col rounded-lg border border-t-[3px] border-primary bg-white p-7 text-ink shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-white">
                      <s.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="tnum font-mono text-[2rem] font-medium leading-none tracking-[-0.04em] text-ink/20">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-heading-lg font-medium tracking-[-0.02em]">
                    <span className="sr-only">Stap {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-body-md text-ink-secondary">{s.text}</p>
                </div>
              </Reveal>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-[22px] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm border border-white/25 bg-primary text-white md:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </li>
          ))}
        </ol>

        <Reveal className="mt-12">
          <ButtonLink href="#offerte">
            Start met je offerte
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
