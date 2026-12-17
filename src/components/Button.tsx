import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'onDark'

const base =
  'group relative inline-flex min-h-[44px] select-none items-center justify-center gap-2 overflow-hidden rounded-md px-6 text-[14px] font-medium leading-none will-change-transform disabled:cursor-not-allowed disabled:opacity-60'

const skin: Record<Variant, { box: string; hover: string; press: string }> = {
  primary: {
    box: 'bg-primary text-white shadow-glow',
    hover: 'bg-primary-deep',
    press: 'bg-primary-press',
  },
  secondary: {
    box: 'bg-white text-primary ring-1 ring-inset ring-primary/35 shadow-lift',
    hover: 'bg-primary/[0.07]',
    press: 'bg-primary/[0.14]',
  },
  onDark: {
    box: 'bg-white/10 text-white ring-1 ring-inset ring-white/25',
    hover: 'bg-white/10',
    press: 'bg-white/20',
  },
}

function Inner({ variant, children }: { variant: Variant; children: ReactNode }) {
  const s = skin[variant]
  return (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${s.hover}`}
      />
      <span
        aria-hidden
        className={`absolute inset-0 opacity-0 transition-opacity duration-100 group-active:opacity-100 ${s.press}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  )
}

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

export function ButtonLink({
  variant = 'primary',
  children,
  className = '',
  ...rest
}: CommonProps & Omit<HTMLMotionProps<'a'>, 'children' | 'className'>) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${base} ${skin[variant].box} ${className}`}
      {...rest}
    >
      <Inner variant={variant}>{children}</Inner>
    </motion.a>
  )
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  ...rest
}: CommonProps & Omit<HTMLMotionProps<'button'>, 'children' | 'className'>) {
  return (
    <motion.button
      whileHover={rest.disabled ? undefined : { y: -2 }}
      whileTap={rest.disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${base} ${skin[variant].box} ${className}`}
      {...rest}
    >
      <Inner variant={variant}>{children}</Inner>
    </motion.button>
  )
}
