import { content } from '../lib/content'

export default function Logo({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const light = tone === 'light'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg aria-hidden viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="none">
        <circle cx="16" cy="16" r="14" stroke={light ? '#ffffff' : '#0f172a'} strokeWidth="1.8" />
        <circle
          cx="16"
          cy="16"
          r="8"
          stroke={light ? 'rgba(255,255,255,0.6)' : '#1d5a8c'}
          strokeWidth="1.8"
          strokeDasharray="3 2.4"
        />
        <circle cx="16" cy="16" r="2.4" fill={light ? '#ffffff' : '#1d5a8c'} />
      </svg>
      <span className={`text-[19px] leading-none tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>
        <span className="font-normal">Dijk</span> <span className="font-semibold">Fijnmetaal</span>
        <span className="sr-only"> – {content.company.name}</span>
      </span>
    </span>
  )
}
