import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import QuoteForm from './QuoteForm'
import Reveal from './Reveal'
import { content, mapsHref, phoneHref } from '../lib/content'

const rowClass =
  'group relative flex items-center gap-4 rounded-lg border border-steel-300 bg-canvas-soft p-4 hover:border-primary active:bg-canvas-silver'

export default function Contact() {
  const c = content.company.contact
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-white/10 bg-ink pt-20 text-white section-cta-pad lg:pt-28"
    >
      <div
        aria-hidden
        className="hairline-grid-dark absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div aria-hidden className="section-rule" />
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[2.75rem] lg:text-display-xl">
            Laten we je onderdeel maken
          </h2>
          <p className="mt-5 text-body-lg text-slate-300">
            Bel ons, kom langs of stuur direct je tekening mee voor een offerte op maat.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[400px_1fr] lg:gap-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-xl border border-t-[3px] border-steel-300 border-t-primary bg-white p-6 text-ink shadow-card sm:p-8">
              <h3 className="text-heading-lg font-medium tracking-[-0.01em]">{content.company.name}</h3>
              <p className="mt-2 text-body-md text-ink-secondary">{content.company.tagline}</p>

              <ul className="mt-7 space-y-3">
                <li>
                  <motion.a
                    href={mapsHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className={rowClass}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-caption text-ink-mute">Adres</span>
                      <address className="not-italic text-[15px] leading-snug text-ink">
                        {c.address}
                        <br />
                        {c.postalCode} {c.city}
                      </address>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-mute group-hover:text-primary" aria-hidden />
                    <span className="sr-only">(opent Google Maps in een nieuw tabblad)</span>
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    href={phoneHref(c.phone)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className={rowClass}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-caption text-ink-mute">Telefoon</span>
                      <span className="tnum text-[15px] text-ink">{c.phone}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-mute group-hover:text-primary" aria-hidden />
                  </motion.a>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <QuoteForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
