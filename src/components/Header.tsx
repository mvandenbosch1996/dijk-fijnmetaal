import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { ButtonLink } from './Button'
import Logo from './Logo'
import { content, phoneHref } from '../lib/content'

const links = [
  { href: '#activiteiten', label: 'Activiteiten' },
  { href: '#werkwijze', label: 'Werkwijze' },
  { href: '#sectoren', label: 'Sectoren' },
  { href: '#contact', label: 'Contact' },
]

const linkClass =
  'relative rounded-sm px-3 py-2 text-[15px] text-white/80 hover:text-white active:text-white/60'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1200px]"
      >
        <div
          className={`relative flex items-center justify-between rounded-xl border-b-2 border-primary bg-ink/90 px-4 py-2.5 backdrop-blur-xl ring-1 ring-white/10 sm:px-6 ${
            scrolled ? 'shadow-deep' : 'shadow-float'
          }`}
        >
          <a href="#top" className="flex items-center rounded-sm" aria-label={`${content.company.name} – naar boven`}>
            <Logo tone="light" />
          </a>

          <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={phoneHref(content.company.contact.phone)}
              className="tnum hidden items-center gap-2 rounded-sm px-3 py-2 text-[15px] text-white/80 hover:text-white active:text-white/60 lg:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {content.company.contact.phone}
            </a>
            <ButtonLink href="#offerte" className="hidden ring-1 ring-white/20 sm:inline-flex">
              Offerte aanvragen
            </ButtonLink>
            <button
              type="button"
              aria-label={open ? 'Menu sluiten' : 'Menu openen'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/10 active:bg-white/20 md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobiele navigatie"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full mt-2 origin-top rounded-xl border-t-2 border-primary bg-ink p-3 shadow-deep ring-1 ring-white/10 md:hidden"
            >
              <ul className="flex flex-col">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-4 py-3 text-body-lg text-white hover:bg-white/10 active:bg-white/15"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="mt-2">
                  <ButtonLink href="#offerte" onClick={() => setOpen(false)} className="w-full">
                    Offerte aanvragen
                  </ButtonLink>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}
