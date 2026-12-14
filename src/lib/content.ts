import raw from '../data/content.json'

export interface Activity {
  id: string
  title: string
  description: string
  machines?: string[]
  specifications?: {
    maxDiameter: string
    barFeedDiameter: string
    maxLength: string
  }
}

export interface Sector {
  name: string
  description: string
}

export interface Content {
  company: {
    name: string
    tagline: string
    foundedYear: number
    description: string
    contact: {
      address: string
      postalCode: string
      city: string
      country: string
      phone: string
      website: string
    }
  }
  coreActivities: Activity[]
  materials: string[]
  sectors: Sector[]
}

export const content = raw as Content

export function activity(id: string): Activity {
  const found = content.coreActivities.find((a) => a.id === id)
  if (!found) throw new Error(`Activity "${id}" ontbreekt in content.json`)
  return found
}

export function parseMachine(value: string): { name: string; spec: string } {
  const match = value.match(/^(.*?)\s*\((.*)\)\s*$/)
  if (!match) return { name: value, spec: '' }
  return { name: match[1], spec: match[2].replace(/^(Bereik|Capaciteit):?\s*/i, '') }
}

export function parseAxes(spec: string): { x: string; y: string; z: string } | null {
  const match = spec.match(/X\s*(\d+)\s*\/\s*Y\s*(\d+)\s*\/\s*Z\s*(\d+)/i)
  return match ? { x: match[1], y: match[2], z: match[3] } : null
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function mapsHref(): string {
  const { address, postalCode, city } = content.company.contact
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, ${postalCode} ${city}`)}`
}

export const yearsActive = new Date().getFullYear() - content.company.foundedYear
