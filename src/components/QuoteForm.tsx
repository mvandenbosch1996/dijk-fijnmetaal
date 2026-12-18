import { useCallback, useEffect, useId, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, FileBox, Loader2, Send, UploadCloud, X } from 'lucide-react'
import { Button } from './Button'
import { content, phoneHref } from '../lib/content'
import { useLocation } from 'react-router-dom'
import { PREFILL_EVENT, PREFILL_MARK, TOPIC_MARK, parsePrefillHash, prefillMessage, type QuotePrefill } from '../lib/quotePrefill'

const MAX_FILES = 5
const MAX_SIZE = 25 * 1024 * 1024
const ALLOWED_EXT = ['step', 'stp', 'iges', 'igs', 'stl', 'dxf', 'dwg', 'pdf', 'sldprt', 'x_t']
const ACCEPT = ALLOWED_EXT.map((e) => `.${e}`).join(',')
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+\d\s()-]{6,20}$/

interface Values {
  name: string
  company: string
  email: string
  phone: string
  message: string
  consent: boolean
  website: string
}

type Errors = Partial<Record<keyof Values, string>>
type Status = 'idle' | 'sending' | 'success' | 'error' | 'preview'

const empty: Values = { name: '', company: '', email: '', phone: '', message: '', consent: false, website: '' }

const inputClass =
  'block w-full min-h-[44px] rounded-sm border bg-white px-3 py-2.5 text-[15px] text-ink placeholder:text-ink-mute/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/25 border-hairline-input'

function validate(v: Values): Errors {
  const e: Errors = {}
  const name = v.name.trim()
  if (name.length < 2) e.name = 'Vul je naam in (minimaal 2 tekens).'
  else if (name.length > 100) e.name = 'Naam is te lang.'
  if (!EMAIL_RE.test(v.email.trim()) || v.email.length > 254) e.email = 'Vul een geldig e-mailadres in.'
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Vul een geldig telefoonnummer in.'
  if (v.company.length > 120) e.company = 'Bedrijfsnaam is te lang.'
  const msg = v.message.trim()
  if (msg.length < 10) e.message = 'Omschrijf je aanvraag in minimaal 10 tekens.'
  else if (msg.length > 2000) e.message = 'Bericht mag maximaal 2000 tekens bevatten.'
  if (!v.consent) e.consent = 'Geef toestemming om contact met je op te nemen.'
  return e
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-normal text-ink">
        {label}
        {required && (
          <span className="text-primary" aria-hidden>
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-caption text-ink-mute">
          {hint}
        </p>
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 text-caption text-danger"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function QuoteForm() {
  const uid = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [files, setFiles] = useState<File[]>([])
  const [fileError, setFileError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const id = (k: string) => `${uid}-${k}`
  const describe = (k: keyof Values, hint?: boolean) =>
    [errors[k] ? `${id(k)}-error` : null, hint && !errors[k] ? `${id(k)}-hint` : null].filter(Boolean).join(' ') ||
    undefined

  const applyPrefill = useCallback((p: QuotePrefill, focus: boolean) => {
    const text = prefillMessage(p)
    setValues((v) => {
      const cur = v.message.trim()
      const message = !cur || cur.startsWith(PREFILL_MARK) || cur.startsWith(TOPIC_MARK) ? text : `${text}

${v.message}`
      return { ...v, message }
    })
    setErrors((er) => ({ ...er, message: undefined }))
    if (focus) {
      window.setTimeout(() => {
        const el = document.getElementById(`${uid}-message`) as HTMLTextAreaElement | null
        if (el) {
          el.focus({ preventScroll: true })
          el.setSelectionRange(el.value.length, el.value.length)
        }
      }, 450)
    }
  }, [uid])

  useEffect(() => {
    const onPrefill = (e: Event) => applyPrefill((e as CustomEvent<QuotePrefill>).detail, true)
    window.addEventListener(PREFILL_EVENT, onPrefill)
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill)
  }, [applyPrefill])

  // Deeplink: #offerte?modus=frezen&maat=120x80x30 of #offerte?onderwerp=cnc-frezen&machine=…
  // Router-navigatie (pushState vanaf subroute of binnen de homepage) vuurt geen hashchange; daarom ook
  // op de router-locatie reageren, plus hashchange/popstate voor handmatig aangepaste of teruggenavigeerde URL's.
  const { hash: routerHash } = useLocation()
  const lastHash = useRef('')
  useEffect(() => {
    const sync = (initial: boolean) => {
      const h = window.location.hash
      if (h === lastHash.current) return
      lastHash.current = h
      const fromHash = parsePrefillHash(h)
      if (!fromHash) return
      applyPrefill(fromHash, false)
      if (initial) window.setTimeout(() => document.getElementById('offerte')?.scrollIntoView(), 300)
    }
    sync(true)
    const onChange = () => sync(false)
    window.addEventListener('hashchange', onChange)
    window.addEventListener('popstate', onChange)
    return () => {
      window.removeEventListener('hashchange', onChange)
      window.removeEventListener('popstate', onChange)
    }
  }, [applyPrefill, routerHash])

  const set =
    <K extends keyof Values>(key: K) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = (e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value) as Values[K]
      setValues((v) => ({ ...v, [key]: value }))
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    }

  const addFiles = (incoming: FileList | File[]) => {
    const next = [...files]
    let problem = ''
    for (const f of Array.from(incoming)) {
      const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
      if (!ALLOWED_EXT.includes(ext)) problem = `“${f.name}” wordt niet ondersteund. Toegestaan: ${ALLOWED_EXT.join(', ').toUpperCase()}.`
      else if (f.size > MAX_SIZE) problem = `“${f.name}” is groter dan 25 MB.`
      else if (next.length >= MAX_FILES) problem = `Maximaal ${MAX_FILES} bestanden per aanvraag.`
      else if (!next.some((n) => n.name === f.name && n.size === f.size)) next.push(f)
    }
    setFiles(next)
    setFileError(problem)
  }

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files)
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(id(first))?.focus()
      return
    }
    if (values.website) {
      setStatus('success')
      return
    }

    setStatus('sending')
    const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT
    if (!endpoint && !import.meta.env.DEV) {
      // Concept/preview-build zonder koppeling: geen foutmelding, wel een nette toelichting.
      setStatus('preview')
      return
    }
    try {
      if (endpoint) {
        const body = new FormData()
        body.append('name', values.name.trim())
        body.append('company', values.company.trim())
        body.append('email', values.email.trim())
        body.append('phone', values.phone.trim())
        body.append('message', values.message.trim())
        files.forEach((f) => body.append('files', f, f.name))
        const ctrl = new AbortController()
        const timer = setTimeout(() => ctrl.abort(), 30000)
        const res = await fetch(endpoint, { method: 'POST', body, signal: ctrl.signal })
        clearTimeout(timer)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
      } else if (import.meta.env.DEV) {
        await new Promise((r) => setTimeout(r, 900))
      } else {
        throw new Error('Geen endpoint geconfigureerd')
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(empty)
    setFiles([])
    setErrors({})
    setFileError('')
    setStatus('idle')
  }

  return (
    <div className="relative rounded-xl border border-t-[3px] border-steel-300 border-t-primary bg-white p-6 text-ink shadow-card sm:p-8" id="offerte">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div
            key="ok"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary ring-1 ring-primary/20"
            >
              <CheckCircle2 className="h-8 w-8" aria-hidden />
            </motion.span>
            <h3 className="mt-6 text-display-md font-medium tracking-[-0.02em]">Bedankt voor je aanvraag</h3>
            <p className="mt-3 max-w-sm text-body-md text-ink-secondary">
              We nemen zo snel mogelijk contact met je op om je aanvraag door te nemen.
            </p>
            <Button variant="secondary" onClick={reset} className="mt-8" type="button">
              Nieuwe aanvraag
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-labelledby={id('title')}
          >
            <h3 id={id('title')} className="text-display-md font-medium tracking-[-0.02em]">
              Vraag direct een offerte aan
            </h3>
            <p className="mt-2 text-body-md text-ink-secondary">
              Stuur je tekening of 3D-model mee voor een nauwkeurige prijsopgave.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field id={id('name')} label="Naam" required error={errors.name}>
                <input
                  id={id('name')}
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  value={values.name}
                  onChange={set('name')}
                  aria-invalid={!!errors.name}
                  aria-describedby={describe('name')}
                  className={inputClass}
                />
              </Field>
              <Field id={id('company')} label="Bedrijf" error={errors.company}>
                <input
                  id={id('company')}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={120}
                  value={values.company}
                  onChange={set('company')}
                  aria-invalid={!!errors.company}
                  aria-describedby={describe('company')}
                  className={inputClass}
                />
              </Field>
              <Field id={id('email')} label="E-mailadres" required error={errors.email}>
                <input
                  id={id('email')}
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  maxLength={254}
                  value={values.email}
                  onChange={set('email')}
                  aria-invalid={!!errors.email}
                  aria-describedby={describe('email')}
                  className={inputClass}
                />
              </Field>
              <Field id={id('phone')} label="Telefoon" error={errors.phone}>
                <input
                  id={id('phone')}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={20}
                  value={values.phone}
                  onChange={set('phone')}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describe('phone')}
                  className={inputClass}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field
                  id={id('message')}
                  label="Omschrijving van je aanvraag"
                  required
                  error={errors.message}
                  hint="Aantal stuks, materiaal, toleranties en gewenste levertijd."
                >
                  <textarea
                    id={id('message')}
                    name="message"
                    rows={4}
                    maxLength={2000}
                    value={values.message}
                    onChange={set('message')}
                    aria-invalid={!!errors.message}
                    aria-describedby={describe('message', true)}
                    className={`${inputClass} resize-y`}
                  />
                </Field>
              </div>

              <div className="sm:col-span-2">
                <p className="mb-1.5 text-[14px] font-normal text-ink">CAD- of tekenbestanden</p>
                <label
                  htmlFor={id('files')}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={onDrop}
                  className={`group relative flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed px-4 py-7 text-center has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary ${
                    dragging ? 'border-primary bg-primary/[0.06]' : 'border-hairline-input bg-canvas-soft hover:bg-primary/[0.04]'
                  }`}
                >
                  <motion.span animate={dragging ? { y: -4, scale: 1.1 } : { y: 0, scale: 1 }} className="text-primary">
                    <UploadCloud className="h-7 w-7" aria-hidden />
                  </motion.span>
                  <span className="text-[15px] text-ink">
                    <span className="text-primary underline-offset-2 group-hover:underline">Kies bestanden</span> of sleep ze
                    hierheen
                  </span>
                  <span className="text-caption text-ink-mute">
                    STEP, IGES, STL, DXF, DWG, PDF · max. {MAX_FILES} bestanden · 25 MB per bestand
                  </span>
                  <input
                    ref={fileInput}
                    id={id('files')}
                    type="file"
                    multiple
                    accept={ACCEPT}
                    className="sr-only"
                    aria-describedby={fileError ? id('files-error') : undefined}
                    onChange={(e) => {
                      if (e.target.files) addFiles(e.target.files)
                      e.target.value = ''
                    }}
                  />
                </label>
                {fileError && (
                  <p id={id('files-error')} role="alert" className="mt-1.5 text-caption text-danger">
                    {fileError}
                  </p>
                )}
                <ul className="mt-3 space-y-2" aria-label="Geselecteerde bestanden">
                  <AnimatePresence initial={false}>
                    {files.map((f) => (
                      <motion.li
                        key={`${f.name}-${f.size}`}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        className="flex items-center gap-3 rounded-md bg-white px-3 py-2 ring-1 ring-hairline"
                      >
                        <FileBox className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                        <span className="min-w-0 flex-1 truncate text-[14px] text-ink">{f.name}</span>
                        <span className="tnum shrink-0 font-mono text-[12px] text-ink-mute">{formatSize(f.size)}</span>
                        <button
                          type="button"
                          aria-label={`${f.name} verwijderen`}
                          onClick={() => setFiles((l) => l.filter((x) => x !== f))}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-mute hover:bg-canvas-soft hover:text-danger active:bg-hairline"
                        >
                          <X className="h-4 w-4" aria-hidden />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>

              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor={id('website')}>Website (niet invullen)</label>
                <input
                  id={id('website')}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={set('website')}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-[14px] text-ink-secondary">
                  <input
                    id={id('consent')}
                    type="checkbox"
                    checked={values.consent}
                    onChange={set('consent')}
                    aria-invalid={!!errors.consent}
                    aria-describedby={describe('consent')}
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-xs border-hairline-input accent-primary"
                  />
                  <span>Ik geef toestemming om mijn gegevens te gebruiken om contact met mij op te nemen over deze aanvraag.</span>
                </label>
                {errors.consent && (
                  <p id={`${id('consent')}-error`} role="alert" className="mt-1.5 text-caption text-danger">
                    {errors.consent}
                  </p>
                )}
              </div>
            </div>

            <AnimatePresence>
              {status === 'error' && (
                <motion.p
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 rounded-md bg-danger/[0.07] px-4 py-3 text-[14px] text-danger ring-1 ring-danger/20"
                >
                  Versturen is niet gelukt. Probeer het opnieuw of bel ons op{' '}
                  <a href={phoneHref(content.company.contact.phone)} className="underline">
                    {content.company.contact.phone}
                  </a>
                  .
                </motion.p>
              )}
              {status === 'preview' && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 rounded-md bg-primary/[0.07] px-4 py-3 text-[14px] text-ink ring-1 ring-primary/20"
                >
                  Dit is een conceptversie: het formulier is nog niet gekoppeld, dus uw aanvraag is niet verstuurd. Bel ons gerust op{' '}
                  <a href={phoneHref(content.company.contact.phone)} className="underline">
                    {content.company.contact.phone}
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-7 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-caption text-ink-mute">Velden met * zijn verplicht.</p>
              <Button type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    Versturen…
                  </>
                ) : (
                  <>
                    Offerte aanvragen
                    <Send className="h-4 w-4" aria-hidden />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
