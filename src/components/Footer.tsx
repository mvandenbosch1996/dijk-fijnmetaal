import Logo from './Logo'
import { content, phoneHref } from '../lib/content'

const links = [
  { href: '/#activiteiten', label: 'Activiteiten' },
  { href: '/bewerkingen/cnc-frezen', label: 'CNC-frezen' },
  { href: '/bewerkingen/cnc-draaien', label: 'CNC-draaien' },
  { href: '/bewerkingen/zagen-en-afwerken', label: 'Zagen' },
  { href: '/machinepark', label: 'Machinepark' },
  { href: '/#werkwijze', label: 'Werkwijze' },
  { href: '/#sectoren', label: 'Sectoren' },
  { href: '/#offerte', label: 'Offerte aanvragen' },
  { href: '/#contact', label: 'Contact' },
]

const linkClass = 'rounded-sm text-slate-400 hover:text-white active:text-white/60'
const headClass = 'font-mono text-[11px] uppercase tracking-[0.18em] text-white'

export default function Footer() {
  const { company } = content
  return (
    <footer className="border-t-4 border-primary bg-[#0a101c] px-5 pb-28 pt-huge text-slate-400 md:pb-huge sm:px-6">
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-sm text-caption" style={{ lineHeight: 1.7 }}>
            {company.tagline}
          </p>
        </div>

        <nav aria-label="Footernavigatie">
          <p className={headClass}>Navigatie</p>
          <ul className="mt-4 space-y-2 text-caption">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={headClass}>Contact</p>
          <p className="tnum mt-4 text-caption" style={{ lineHeight: 1.7 }}>
            {company.contact.address}
            <br />
            {company.contact.postalCode} {company.contact.city}
            <br />
            <a href={phoneHref(company.contact.phone)} className={linkClass}>
              {company.contact.phone}
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1200px] flex-col gap-2 border-t border-white/10 pt-6 text-caption sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {company.name} · {company.contact.address}, {company.contact.postalCode}{' '}
          {company.contact.city}
        </p>
        <p>Metaalbewerking sinds {company.foundedYear}</p>
      </div>
    </footer>
  )
}
