import { ArrowRight, Phone, Ruler } from 'lucide-react'
import { ButtonLink } from '../components/Button'
import MachineSketch from '../components/MachineSketch'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SpecStrip from '../components/SpecStrip'
import { content, phoneHref } from '../lib/content'
import { kindLabel, machines } from '../lib/machines'
import { MACHINEPARK_META } from '../lib/pages'
import { quoteHref } from '../lib/quotePrefill'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function Machinepark() {
  useDocumentMeta(MACHINEPARK_META.title, MACHINEPARK_META.description, '/machinepark')
  const list = machines()
  const lead = `${list.length} machines voor frezen, draaien en zagen. Het werkbereik per machine staat hieronder; past jouw werkstuk, dan vragen we direct een offerte aan.`

  return (
    <>
      <PageHero
        crumb="Machinepark"
        eyebrow="Machinepark"
        title="Ons machinepark in Assen"
        lead={lead}
        image={{ src: '/images/frezen-draaien-verspanen-dijk-fijnmetaal.jpg', alt: 'Freesgereedschap en spanen op een werkbank', pos: 'center 40%' }}
        caption="Verspanen in eigen huis"
        actions={
          <>
            <ButtonLink href="/#werkstuk-check" className="min-h-[48px]">
              <Ruler className="h-4 w-4" aria-hidden />
              Werkstuk-check
            </ButtonLink>
            <ButtonLink href="/#offerte" variant="onDark" className="min-h-[48px] !bg-transparent !ring-white/45">
              Offerte aanvragen
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </>
        }
      />

      <section className="relative isolate overflow-hidden bg-slate-800 py-12 text-white sm:py-16 lg:py-20">
        <div aria-hidden className="hairline-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Werkbereik per machine</p>
            <h2 className="mt-3 text-[1.75rem] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[2.25rem]">Specificaties</h2>
          </Reveal>

          <ul className="mt-8 grid gap-4 sm:gap-5 lg:grid-cols-2">
            {list.map((m, i) => (
              <li key={m.id} className="min-w-0">
                <Reveal delay={(i % 2) * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-lg border border-t-[3px] border-white/15 border-t-navy-line bg-[#12294a]/70 p-4 shadow-[0_24px_44px_-20px_rgba(2,8,23,0.85),0_8px_16px_-8px_rgba(29,90,140,0.35)] sm:p-6">
                    <header className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary-subdued">
                          Machine 0{i + 1} · {kindLabel(m.kind)}
                        </p>
                        <h3 className="mt-2 text-display-md font-medium tracking-[-0.02em] text-white">{m.name}</h3>
                      </div>
                    </header>

                    {m.photo ? (
                      <img src={m.photo.src} alt={m.photo.alt} loading="lazy" className="mt-4 aspect-[16/9] w-full rounded-md object-cover" />
                    ) : (
                      <div className="mt-4 flex justify-center rounded-md border border-white/10 bg-[#0b1a31] px-3 py-3">
                        <MachineSketch machine={m} />
                      </div>
                    )}

                    <div className="mt-4">
                      <SpecStrip stats={m.stats} label={`Specificaties ${m.name}`} />
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Kenmerken ${m.name}`}>
                      {m.features.map((f) => (
                        <li key={f} className="rounded-sm border border-white/20 bg-white/[0.06] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-slate-200">
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-col gap-2.5 pt-5 sm:flex-row">
                      <ButtonLink href={quoteHref(m.topic, m.name)} className="min-h-[44px] flex-1 px-4">
                        Offerte voor deze machine
                      </ButtonLink>
                      {m.kind !== 'zagen' && (
                        <ButtonLink href="/#werkstuk-check" variant="onDark" className="min-h-[44px] flex-1 px-4">
                          <Ruler className="h-4 w-4" aria-hidden />
                          Werkstuk-check
                        </ButtonLink>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mp-cta" className="relative isolate overflow-hidden border-t border-white/10 bg-[#0e1626] py-12 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-xl">
            <h2 id="mp-cta" className="text-[1.75rem] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[2.25rem]">
              Twijfel je of het past?
            </h2>
            <p className="mt-3 text-body-lg text-slate-300">Bel ons of stuur je tekening; wij bevestigen de haalbaarheid in de offerte.</p>
          </div>
          <ButtonLink href={phoneHref(content.company.contact.phone)} variant="onDark" className="min-h-[48px] !bg-transparent !ring-white/45">
            <Phone className="h-4 w-4" aria-hidden />
            Bel {content.company.contact.phone}
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
