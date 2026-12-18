import { ArrowRight, ArrowUpRight, Check, Phone, Ruler } from 'lucide-react'
import { motion } from 'framer-motion'
import { Navigate, useParams } from 'react-router-dom'
import { ButtonLink } from '../components/Button'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SpecStrip from '../components/SpecStrip'
import { content, phoneHref } from '../lib/content'
import { machinesByKind, type MachineKind } from '../lib/machines'
import { operationBySlug, otherOperations, type OperationPage as Op } from '../lib/pages'
import { quoteHref } from '../lib/quotePrefill'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const KIND: Record<Op['slug'], MachineKind> = { 'cnc-frezen': 'frezen', 'cnc-draaien': 'draaien', 'zagen-en-afwerken': 'zagen' }

const grid = 'hairline-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]'
const h2 = 'mt-3 text-[1.75rem] font-medium leading-[1.12] tracking-[-0.035em] text-white sm:text-[2.25rem]'

function Page({ page }: { page: Op }) {
  useDocumentMeta(page.metaTitle, page.metaDescription, page.path)
  const machines = machinesByKind(KIND[page.slug])
  const others = otherOperations(page.slug)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.name,
    description: page.metaDescription,
    serviceType: page.name,
    areaServed: 'NL',
    provider: { '@type': 'LocalBusiness', name: content.company.name, url: content.company.contact.website },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        crumb={page.name}
        eyebrow={page.eyebrow}
        title={page.h1}
        lead={page.lead}
        image={page.image}
        caption={page.name}
        actions={
          <>
            <ButtonLink href={quoteHref(page.topic)} className="min-h-[48px]">
              Vraag een offerte aan
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            {page.checkLink ? (
              <ButtonLink href="/#werkstuk-check" variant="onDark" className="min-h-[48px] !bg-transparent !ring-white/45">
                <Ruler className="h-4 w-4" aria-hidden />
                Werkstuk-check
              </ButtonLink>
            ) : (
              <ButtonLink href={phoneHref(content.company.contact.phone)} variant="onDark" className="min-h-[48px] !bg-transparent !ring-white/45">
                <Phone className="h-4 w-4" aria-hidden />
                Bel {content.company.contact.phone}
              </ButtonLink>
            )}
          </>
        }
      />

      <section className="relative isolate overflow-hidden bg-slate-800 py-12 text-white sm:py-16 lg:py-20">
        <div aria-hidden className={grid} />
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
          <Reveal className="min-w-0">
            <p className="eyebrow">Technische uitleg</p>
            <h2 className={h2}>Zo werkt {page.name.toLowerCase().replace('cnc-', 'CNC-')}</h2>
            <div className="mt-5 space-y-4 text-body-lg text-slate-300">
              {page.explain.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="min-w-0">
            <p className="eyebrow">Specificaties</p>
            <h2 className={h2}>{page.specTitle}</h2>
            <div className="mt-5 space-y-4">
              {machines.map((m) => (
                <div key={m.id} className="rounded-lg border border-t-[3px] border-white/15 border-t-navy-line bg-[#12294a]/70 p-3.5 shadow-deep sm:p-5">
                  <p className="mb-3 flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-subdued">
                    <span className="min-w-0 truncate text-white">{m.name}</span>
                    {m.kind === 'frezen' && <span className="shrink-0">mm</span>}
                  </p>
                  <SpecStrip stats={m.stats} label={`Specificaties ${m.name}`} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-white/10 bg-[#0e1626] py-12 text-white sm:py-16 lg:py-20">
        <div aria-hidden className={grid} />
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Goed om te weten</p>
            <h2 className={h2}>Praktisch voor je aanvraag</h2>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-3">
            {page.good.map((g, i) => (
              <li key={g.title} className="min-w-0">
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-lg border border-white/15 bg-white/[0.04] p-5 shadow-[0_18px_34px_-18px_rgba(2,8,23,0.8)]">
                    <span className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-primary-subdued">
                      <Check className="h-4 w-4 text-[#5b9bd5]" aria-hidden />0{i + 1}
                    </span>
                    <h3 className="mt-3 text-heading-md font-medium tracking-[-0.02em]">{g.title}</h3>
                    <p className="mt-2 text-body-md text-slate-300">{g.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-white/10 bg-slate-800 py-12 text-white sm:py-16 lg:py-20">
        <div aria-hidden className={grid} />
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Ook in onze werkplaats</p>
            <h2 className={h2}>Meer bewerkingen onder één dak</h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {others.map((o) => (
              <li key={o.slug} className="min-w-0">
                <motion.a
                  href={o.path}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-t-[3px] border-primary bg-white text-ink shadow-card will-change-transform"
                >
                  <span className="relative block h-32 shrink-0 overflow-hidden bg-steel-900 sm:h-40">
                    <img src={o.cardImage.src} alt={o.cardImage.alt} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: o.cardImage.pos ?? 'center' }} />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-mute">{o.eyebrow}</span>
                    <span className="mt-2 text-display-md font-medium tracking-[-0.02em]">{o.name}</span>
                    <span className="mt-1.5 text-body-md text-ink-secondary">{o.lead}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary group-hover:underline">
                      Bekijk {o.name}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </span>
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="op-cta" className="relative isolate overflow-hidden border-t border-white/10 bg-[linear-gradient(100deg,#0f1f39_0%,#11264a_40%,#1b3a66_100%)] py-12 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-xl">
            <h2 id="op-cta" className="text-[1.75rem] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[2.25rem]">
              Offerte voor {page.name}?
            </h2>
            <p className="mt-3 text-body-lg text-slate-300">Stuur je tekening mee; wij vullen alvast het onderwerp voor je in.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={quoteHref(page.topic)} className="min-h-[48px]">
              Vraag een offerte aan
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href={phoneHref(content.company.contact.phone)} variant="onDark" className="min-h-[48px] !bg-transparent !ring-white/45">
              <Phone className="h-4 w-4" aria-hidden />
              Bel ons
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

export default function OperationPage() {
  const { slug } = useParams()
  const page = operationBySlug(slug)
  if (!page) return <Navigate to="/" replace />
  return <Page page={page} />
}
