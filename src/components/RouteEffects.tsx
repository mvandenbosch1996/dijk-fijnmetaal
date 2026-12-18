import { useEffect } from 'react'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * - Interne links ("/…") lopen client-side via de router (ook ButtonLink/motion.a).
 * - Na elke navigatie: naar #anker scrollen, anders naar boven.
 */
export default function RouteEffects() {
  const navigate = useNavigate()
  const location = useLocation()
  const type = useNavigationType()

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const href = a.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//')) return
      e.preventDefault()
      navigate(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])

  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1).split('?')[0])
    if (!id) {
      if (type !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    let tries = 0
    let raf = 0
    const go = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: reduced() || type === 'POP' ? 'auto' : 'smooth', block: 'start' })
      else if (tries++ < 30) raf = requestAnimationFrame(go)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [location.key, location.pathname, location.hash, type])

  return null
}
