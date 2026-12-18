import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Na zoveel ms wordt content altijd getoond, ook als IntersectionObserver nooit vuurt
 *  (full-page screenshots, snelle scrolls, print). */
const FAILSAFE_MS = 2500

export default function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const [forced, setForced] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setForced(true), FAILSAFE_MS)
    const show = () => setForced(true)
    window.addEventListener('beforeprint', show)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('beforeprint', show)
    }
  }, [])

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={inView || forced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.7, delay: inView ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
