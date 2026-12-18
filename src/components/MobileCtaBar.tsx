import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FileText, Phone } from 'lucide-react'
import { content, phoneHref } from '../lib/content'

const link =
  'inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md px-4 text-[15px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:opacity-80'

export default function MobileCtaBar() {
  // Pas tonen als de hero-knoppen uit beeld zijn (voorbij gescrold).
  const [visible, setVisible] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setVisible(false)
    const target = document.getElementById('hero-cta')
    if (!target || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      setVisible(!e.isIntersecting && e.boundingClientRect.top < 0)
    })
    io.observe(target)
    return () => io.disconnect()
  }, [pathname])

  return (
    <nav
      aria-label="Snelle acties"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/10 bg-navy-deep/80 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <a href={phoneHref(content.company.contact.phone)} tabIndex={visible ? 0 : -1} className={`${link} bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/15`}>
        <Phone className="h-4 w-4" aria-hidden />
        Bel ons
      </a>
      <a href="/#offerte" tabIndex={visible ? 0 : -1} className={`${link} bg-primary text-white hover:brightness-110`}>
        <FileText className="h-4 w-4" aria-hidden />
        Offerte
      </a>
    </nav>
  )
}
