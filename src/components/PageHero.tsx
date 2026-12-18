import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

interface Props {
  crumb: string
  eyebrow: string
  title: string
  lead: string
  image: { src: string; alt: string; pos?: string }
  caption?: string
  actions: ReactNode
}

/** Compacte hero voor subpagina's: zelfde navy/CAD-look als de homepage-hero. */
export default function PageHero({ crumb, eyebrow, title, lead, image, caption, actions }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[linear-gradient(100deg,#0f1f39_0%,#11264a_40%,#1b3a66_100%)] pt-[88px] sm:pt-[104px]">
      <div aria-hidden className="hairline-grid-dark absolute inset-0 -z-10 opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_95%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-navy-line" />
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-10 sm:px-6 sm:pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14 lg:pb-16">
        <div className="min-w-0">
          <nav aria-label="Kruimelpad" className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <a href="/" className="rounded-sm underline-offset-4 hover:text-white hover:underline active:text-white/60">
                  Home
                </a>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-3 w-3" />
              </li>
              <li aria-current="page" className="text-white">
                {crumb}
              </li>
            </ol>
          </nav>

          <p className="mt-6 flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary-subdued">
            <span aria-hidden className="h-px w-6 bg-[#d9a441]" />
            {eyebrow}
          </p>
          <div className="mt-3 border-l-[3px] border-navy-line pl-3.5">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="text-[2.125rem] font-medium leading-[1.06] tracking-[-0.035em] text-white sm:text-[3rem] lg:text-[3.25rem]"
            >
              {title}
            </motion.h1>
          </div>
          <p className="mt-5 max-w-[34rem] text-[17px] leading-[1.7] text-slate-300">{lead}</p>
          <div id="hero-cta" className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {actions}
          </div>
        </div>

        <figure className="relative m-0 aspect-[16/9] min-w-0 overflow-hidden rounded-xl border border-white/25 bg-navy-deep shadow-deep lg:aspect-[4/3]">
          <img
            src={image.src}
            alt={image.alt}
            {...{ fetchpriority: 'high' }}
            className="h-full w-full object-cover saturate-[0.85] contrast-[1.05]"
            style={{ objectPosition: image.pos ?? 'center' }}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent" />
          {caption && (
            <figcaption className="absolute inset-x-4 bottom-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
              {caption}
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
