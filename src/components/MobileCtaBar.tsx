import { FileText, Phone } from 'lucide-react'
import { content, phoneHref } from '../lib/content'

const link =
  'inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md px-4 text-[15px] font-medium focus-visible:outline-white active:opacity-80'

export default function MobileCtaBar() {
  return (
    <nav
      aria-label="Snelle acties"
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/15 bg-navy-deep/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden"
    >
      <a href={phoneHref(content.company.contact.phone)} className={`${link} bg-white/10 text-white ring-1 ring-inset ring-white/25`}>
        <Phone className="h-4 w-4" aria-hidden />
        Bel ons
      </a>
      <a href="#offerte" className={`${link} bg-primary text-white`}>
        <FileText className="h-4 w-4" aria-hidden />
        Offerte
      </a>
    </nav>
  )
}
