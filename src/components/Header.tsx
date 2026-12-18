import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { ButtonLink } from './Button'
import Logo from './Logo'
import { content, phoneHref } from '../lib/content'

const links = [
  { href: '/#activiteiten', label: 'Activiteiten' },
  { href: '/machinepark', label: 'Machinepark' },
  { href: '/#werkstuk-check', label: 'Werkstuk-check' },
  { href: '/#werkwijze', label: 'Werkwijze' },
  { href: '/#sectoren', label: 'Sectoren' },
  { href: '/#contact', label: 'Contact' },
]

const linkClass =
  'relative rounded-sm px-3 py-2 text-[13.5px] text-ink-secondary hover:text-ink active:text-ink-mute'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const current = (href: string) => (href === pathname ? ('page' as const) : undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-xl ${
        scrolled ? 'border-hairline shadow-float' : 'border-transparent'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1200px] px-5 sm:px-6"
      >
        <div
          className="relative flex h-[72px] items-center justify-between"
        >
          <a href="/" className="flex items-center rounded-sm" aria-label={`${content.company.name} – naar boven`}>
            <Logo />
          </a>

          <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-0.5 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} aria-current={current(l.href)} className={`${linkClass} ${current(l.href) ? '!text-primary font-medium' : ''}`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={phoneHref(content.company.contact.phone)}
              className="hidden items-center gap-2 rounded-sm px-3 py-2 text-[13px] text-ink-secondary hover:text-ink active:text-ink-mute xl:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {content.company.contact.phone}
            </a>
            <ButtonLink href="/#offerte" className="hidden min-h-[40px] px-4 text-[13.5px] sm:inline-flex">
              Offerte aanvragen
            </ButtonLink>
            <button
              type="button"
              aria-label={open ? 'Menu sluiten' : 'Menu openen'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-ink/5 active:bg-ink/10 lg:hidden"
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
              className="absolute inset-x-0 top-full origin-top rounded-b-xl border-t border-hairline bg-white p-3 shadow-deep lg:hidden"
            >
              <ul className="flex flex-col">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={current(l.href)}
                      onClick={() => setOpen(false)}
                      className={`block rounded-md px-4 py-3 text-body-lg text-ink hover:bg-ink/5 active:bg-ink/10 ${current(l.href) ? 'font-medium text-primary' : ''}`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li className="mt-2">
                  <ButtonLink href="/#offerte" onClick={() => setOpen(false)} className="w-full">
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
