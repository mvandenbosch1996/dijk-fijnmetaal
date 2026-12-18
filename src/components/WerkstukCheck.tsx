import { useId, useMemo, useState, type ChangeEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, CircleSlash, RotateCcw, Ruler, TriangleAlert, type LucideIcon } from 'lucide-react'
import { Button } from './Button'
import Reveal from './Reveal'
import { MillDrawing, STATUS_COLOR, TurnDrawing } from './WerkstukDrawings'
import {
  checkMill,
  checkTurn,
  fmt,
  millMachines,
  parseDim,
  turnMachine,
  type FitStatus,
  type MillResult,
  type Mode,
} from '../lib/fitCheck'
import { requestQuote } from '../lib/quotePrefill'

type Fields = Record<string, string>

const FIELDS: Record<Mode, Array<{ key: string; label: string; short: string }>> = {
  frezen: [
    { key: 'l', label: 'Lengte', short: 'L' },
    { key: 'b', label: 'Breedte', short: 'B' },
    { key: 'h', label: 'Hoogte', short: 'H' },
  ],
  draaien: [
    { key: 'd', label: 'Diameter', short: 'ø' },
    { key: 'l', label: 'Lengte', short: 'L' },
  ],
}

const PRESETS: Record<Mode, Array<{ name: string; hint: string; v: Fields }>> = {
  frezen: [
    { name: 'Klein blok', hint: '150 × 80 × 40', v: { l: '150', b: '80', h: '40' } },
    { name: 'Grondplaat', hint: '740 × 440 × 50', v: { l: '740', b: '440', h: '50' } },
    { name: 'Lang profiel', hint: '1200 × 120 × 60', v: { l: '1200', b: '120', h: '60' } },
  ],
  draaien: [
    { name: 'As uit staaf', hint: 'ø 50 × 120', v: { d: '50', l: '120' } },
    { name: 'Flensbus', hint: 'ø 285 × 300', v: { d: '285', l: '300' } },
    { name: 'Grote ring', hint: 'ø 320 × 80', v: { d: '320', l: '80' } },
  ],
}

const BADGE: Record<FitStatus, { text: string; Icon: LucideIcon }> = {
  fit: { text: 'Past', Icon: Check },
  tight: { text: 'Krap', Icon: TriangleAlert },
  over: { text: 'Te groot', Icon: CircleSlash },
  info: { text: 'Niet uit staaf', Icon: CircleSlash },
}

function Badge({ status, text }: { status: FitStatus; text?: string }) {
  const { text: t, Icon } = BADGE[status]
  const c = STATUS_COLOR[status]
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1.5 rounded-sm px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ring-1 ring-inset"
      style={{ color: c, backgroundColor: `${c}1f`, ['--tw-ring-color' as string]: `${c}55` }}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {text ?? t}
    </span>
  )
}

function NumberField({
  id, label, short, value, error, onChange,
}: { id: string; label: string; short: string; value: string; error?: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline gap-2 text-[13px] text-slate-300">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary-soft">{short}</span>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={7}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          placeholder="0"
          className="tnum block min-h-[46px] w-full rounded-md border border-white/15 bg-[#06121f] py-2 pl-3.5 pr-12 font-mono text-[16px] text-white shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] placeholder:text-slate-500 hover:border-white/30 focus:border-primary-soft focus:outline-none focus:ring-2 focus:ring-primary-soft/35 aria-[invalid=true]:border-[#ef6b61] aria-[invalid=true]:focus:ring-[#ef6b61]/30"
        />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center font-mono text-[12px] text-slate-400">
          mm
        </span>
      </div>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-[12.5px] text-[#ff8a82]">
          {error}
        </p>
      )}
    </div>
  )
}

function MachineCard({
  title, range, status, note, selected, onSelect, best, badgeText,
}: {
  title: string; range: string; status: FitStatus; note: string; selected?: boolean; onSelect?: () => void; best?: boolean; badgeText?: string
}) {
  const c = STATUS_COLOR[status]
  const body = (
    <>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[2px]" style={{ backgroundColor: c }} />
      <span className="flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="block text-[15px] font-medium tracking-[-0.01em] text-white">
            {title}
            {best && (
              <span className="ml-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-gold align-middle" title="Ruimste marge" />
            )}
          </span>
          <span className="tnum mt-0.5 block font-mono text-[11.5px] tracking-[0.04em] text-slate-400">{range}</span>
        </span>
        <Badge status={status} text={badgeText} />
      </span>
      <span className="mt-3 block text-[13.5px] leading-[1.6] text-slate-300">{note}</span>
    </>
  )
  const cls = `relative block w-full overflow-hidden rounded-lg bg-[#0d2238] p-4 pt-5 text-left shadow-[0_14px_28px_-16px_rgba(2,10,22,0.9)] ring-1 ${
    selected ? 'ring-primary-soft' : 'ring-white/10'
  }`
  return onSelect ? (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`${cls} hover:bg-[#10283f] hover:ring-white/30 active:bg-[#0a1b2e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-soft`}
    >
      {body}
    </button>
  ) : (
    <div className={cls}>{body}</div>
  )
}

export default function WerkstukCheck() {
  const uid = useId().replace(/:/g, '')
  const [mode, setMode] = useState<Mode>('frezen')
  const [vals, setVals] = useState<Record<Mode, Fields>>({ frezen: {}, draaien: {} })
  const [rotate, setRotate] = useState(true)
  const [picked, setPicked] = useState<string | null>(null)

  const machines = useMemo(millMachines, [])
  const lathe = useMemo(turnMachine, [])

  const fields = FIELDS[mode]
  const parsed = fields.map((f) => ({ ...f, ...parseDim(vals[mode][f.key] ?? '') }))
  const complete = parsed.every((p) => p.value !== null)
  const nums = parsed.map((p) => p.value as number)

  const millResults: MillResult[] | null =
    mode === 'frezen' && complete
      ? machines.map((m) => checkMill(m, { l: nums[0], b: nums[1], h: nums[2] }, rotate))
      : null
  const turnResult = mode === 'draaien' && complete ? checkTurn(lathe, { d: nums[0], l: nums[1] }) : null

  const rank = (r: MillResult) => Math.min(r.marginX / r.machine.x, r.marginY / r.machine.y, r.marginZ / r.machine.z)
  const bestMill = millResults ? [...millResults].sort((a, b) => rank(b) - rank(a))[0] : null
  const shownMill = millResults ? (millResults.find((r) => r.machine.id === picked) ?? bestMill) : null
  const anyFits = millResults?.some((r) => r.status !== 'over') ?? false

  const setField = (key: string) => (e: ChangeEvent<HTMLInputElement>) =>
    setVals((v) => ({ ...v, [mode]: { ...v[mode], [key]: e.target.value } }))
  const reset = () => {
    setVals({ frezen: {}, draaien: {} })
    setRotate(true)
    setPicked(null)
  }

  let summary = 'Vul alle maten in om te zien of je werkstuk past.'
  if (millResults && bestMill) {
    summary = anyFits
      ? `Past op ${millResults.filter((r) => r.status !== 'over').map((r) => r.machine.name).join(' en ')}.`
      : 'Past op geen van onze freesmachines.'
  } else if (turnResult) {
    summary =
      turnResult.status === 'over'
        ? 'Past niet op de draaibank.'
        : `Past op de draaibank${turnResult.bar.status !== 'info' ? ', ook uit staaf' : ''}.`
  }

  const onQuote = () => {
    if (millResults && bestMill) {
      const fitting = shownMill && shownMill.status !== 'over' ? shownMill : bestMill
      const ok = fitting.status !== 'over'
      requestQuote({
        mode,
        dims: nums,
        machine: ok ? fitting.machine.name : undefined,
        verdict: ok ? BADGE[fitting.status].text.toLowerCase() : undefined,
        rotated: ok && fitting.rotated,
      })
    } else if (turnResult) {
      requestQuote({
        mode,
        dims: nums,
        machine: turnResult.status !== 'over' ? 'CNC-draaibank' : undefined,
        verdict: turnResult.status !== 'over' ? BADGE[turnResult.status].text.toLowerCase() : undefined,
      })
    }
  }

  const switchMode = (m: Mode) => {
    setMode(m)
    setPicked(null)
  }

  return (
    <section
      id="werkstuk-check"
      aria-labelledby="werkstuk-check-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-navy-deep pt-20 text-white section-cta-pad lg:pt-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="hairline-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(47,110,165,0.22),transparent)]" />
      </div>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div aria-hidden className="section-rule" />
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            Werkstuk-check <span className="text-gold">· indicatie</span>
          </p>
          <h2
            id="werkstuk-check-title"
            className="mt-4 text-[2rem] font-medium leading-[1.1] tracking-[-0.035em] text-white sm:text-[2.75rem] lg:text-display-xl"
          >
            Past jouw werkstuk op onze machines?
          </h2>
          <p className="mt-5 text-body-lg text-slate-300">
            Vul de ruwe maten in en zie direct op schaal wat er binnen het werkbereik van onze freesmachines en
            draaibank valt.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <div className="relative overflow-hidden rounded-xl bg-[#0a1a2d] shadow-[0_40px_70px_-36px_rgba(2,10,22,0.95),0_14px_30px_-18px_rgba(29,90,140,0.45)] ring-1 ring-white/10">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-soft/70 to-transparent" />
            <div className="grid lg:grid-cols-[360px_minmax(0,1fr)]">
              {/* ── invoer ── */}
              <div className="border-b border-white/10 bg-[#081727] p-5 sm:p-7 lg:border-b-0 lg:border-r">
                <fieldset>
                  <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Bewerking</legend>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#06121f] p-1 ring-1 ring-white/10">
                    {(['frezen', 'draaien'] as Mode[]).map((m) => (
                      <label
                        key={m}
                        className="relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-md text-[14px] font-medium text-slate-300 hover:text-white has-[:checked]:bg-primary has-[:checked]:text-white has-[:checked]:shadow-glow has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary-soft"
                      >
                        <input type="radio" name={`${uid}-mode`} value={m} checked={mode === m} onChange={() => switchMode(m)} className="sr-only" />
                        {m === 'frezen' ? 'Frezen' : 'Draaien'}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6">
                  <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    <Ruler className="h-3.5 w-3.5" aria-hidden />
                    {mode === 'frezen' ? 'Lengte × Breedte × Hoogte' : 'Diameter × Lengte'}
                  </p>
                  <div className={`grid gap-3 ${mode === 'frezen' ? 'grid-cols-3 max-[420px]:grid-cols-1' : 'grid-cols-2 max-[420px]:grid-cols-1'}`}>
                    {parsed.map((p) => (
                      <NumberField
                        key={`${mode}-${p.key}`}
                        id={`${uid}-${mode}-${p.key}`}
                        label={p.label}
                        short={p.short}
                        value={vals[mode][p.key] ?? ''}
                        error={p.error}
                        onChange={setField(p.key)}
                      />
                    ))}
                  </div>
                </div>

                {mode === 'frezen' && (
                  <label className="mt-5 flex min-h-[44px] cursor-pointer items-start gap-3 text-[13.5px] leading-[1.5] text-slate-300 hover:text-white">
                    <input
                      type="checkbox"
                      checked={rotate}
                      onChange={(e) => setRotate(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-xs accent-primary-soft"
                    />
                    <span>
                      Werkstuk mag 90° gedraaid worden
                      <span className="block text-[12.5px] text-slate-400">Automatisch de gunstigste stand op X/Y.</span>
                    </span>
                  </label>
                )}

                <div className="mt-6">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">Snel testen</p>
                  <ul className="grid gap-2">
                    {PRESETS[mode].map((p) => (
                      <li key={p.name}>
                        <button
                          type="button"
                          onClick={() => {
                            setVals((v) => ({ ...v, [mode]: p.v }))
                            setPicked(null)
                          }}
                          className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md bg-white/[0.04] px-3.5 text-left text-[14px] text-white ring-1 ring-inset ring-white/12 hover:bg-white/[0.09] hover:ring-white/30 active:bg-white/[0.14] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-soft"
                        >
                          <span>{p.name}</span>
                          <span className="tnum font-mono text-[12px] text-slate-400">{p.hint}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-md px-2 text-[13.5px] text-slate-300 hover:text-white active:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-soft"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    Reset
                  </button>
                </div>
              </div>

              {/* ── resultaat ── */}
              <div className="min-w-0 p-5 sm:p-7">
                <p role="status" aria-live="polite" className="text-[15px] font-medium tracking-[-0.01em] text-white">
                  {summary}
                </p>

                <div className="relative mt-4 overflow-hidden rounded-lg bg-[#06121f] ring-1 ring-white/10">
                  <AnimatePresence mode="wait" initial={false}>
                    {(shownMill || turnResult) ? (
                      <motion.div
                        key={mode}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="p-2 sm:p-4"
                      >
                        {shownMill ? (
                          <MillDrawing result={shownMill} uid={`${uid}-m`} />
                        ) : (
                          turnResult && <TurnDrawing machine={lathe} d={nums[0]} l={nums[1]} result={turnResult} uid={`${uid}-t`} />
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`empty-${mode}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex min-h-[260px] flex-col items-center justify-center gap-3 px-6 py-10 text-center"
                      >
                        <Ruler className="h-8 w-8 text-primary-soft" aria-hidden />
                        <p className="max-w-xs text-[14px] leading-[1.6] text-slate-300">
                          Nog geen maten. Vul {mode === 'frezen' ? 'lengte, breedte en hoogte' : 'diameter en lengte'} in
                          of kies een voorbeeld; de schaaltekening verschijnt hier.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {shownMill && (
                  <p className="mt-3 text-[12.5px] text-slate-400">
                    Getoond: <span className="text-slate-200">{shownMill.machine.name}</span>
                    {shownMill.rotated ? ' · werkstuk 90° gedraaid' : ''} · werkstuk tegen het nulpunt, <span className="text-gold">rest</span> = vrije verplaatsing.
                  </p>
                )}
                {turnResult && (
                  <p className="mt-3 text-[12.5px] text-slate-400">
                    Langsdoorsnede met hartlijn · <span className="text-gold">rest</span> = vrije lengte.
                  </p>
                )}

                {(millResults || turnResult) && (
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2" aria-label="Resultaat per machine">
                    {millResults?.map((r) => (
                      <li key={r.machine.id}>
                        <MachineCard
                          title={r.machine.name}
                          range={`X${fmt(r.machine.x)} · Y${fmt(r.machine.y)} · Z${fmt(r.machine.z)} mm`}
                          status={r.status}
                          note={r.note}
                          selected={shownMill?.machine.id === r.machine.id}
                          best={anyFits && bestMill?.machine.id === r.machine.id && millResults.length > 1}
                          onSelect={() => setPicked(r.machine.id)}
                        />
                      </li>
                    ))}
                    {turnResult && (
                      <>
                        <li>
                          <MachineCard
                            title="CNC-draaibank"
                            range={`ø${fmt(lathe.maxDiameter)} · L${fmt(lathe.maxLength)} mm`}
                            status={turnResult.status}
                            note={turnResult.note}
                          />
                        </li>
                        <li>
                          <MachineCard
                            title="Stafaanvoer"
                            range={`doorlaat ø${fmt(lathe.barDiameter)} mm`}
                            status={turnResult.bar.status}
                            note={turnResult.bar.note}
                            badgeText={turnResult.bar.status === 'info' ? 'Los werkstuk' : undefined}
                          />
                        </li>
                      </>
                    )}
                  </ul>
                )}

                <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-md text-[12.5px] leading-[1.6] text-slate-400">
                    Indicatie op basis van het werkbereik. Krap = minder dan 10% van het bereik over. Opspanning en
                    gereedschap blijven altijd een voorbehoud; wij bevestigen de haalbaarheid in de offerte.
                  </p>
                  <Button type="button" onClick={onQuote} disabled={!complete} className="shrink-0">
                    Offerte met deze maten
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
