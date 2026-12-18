import { activity, content, parseMachine } from './content'
import { millMachines, turnMachine } from './fitCheck'

/**
 * Machinegegevens voor /machinepark en de bewerkingspagina's.
 * Single source of truth blijft content.json (+ fitCheck.ts voor de parsing);
 * hier wordt alleen gepresenteerd, nooit iets bijverzonnen.
 */
export type MachineKind = 'frezen' | 'draaien' | 'zagen'
export type TopicKey = 'cnc-frezen' | 'cnc-draaien' | 'zagen'

export interface SpecStat {
  label: string
  value: string
  unit?: string
  dia?: boolean
}

export interface MachineInfo {
  id: string
  kind: MachineKind
  topic: TopicKey
  name: string
  /** Kenmerken die letterlijk uit content.json volgen. */
  features: string[]
  stats: [SpecStat, SpecStat, SpecStat]
  /** Optionele machinefoto. Nog niet aanwezig voor enige machine: zie rapportage. */
  photo?: { src: string; alt: string }
}

const KIND_LABEL: Record<MachineKind, string> = { frezen: 'CNC-frezen', draaien: 'CNC-draaien', zagen: 'Zagen' }
export const kindLabel = (k: MachineKind) => KIND_LABEL[k]

export const TURN_MACHINE_NAME = 'CNC-draaibank'

export function machines(): MachineInfo[] {
  const sawing = activity('sawing')

  const mills: MachineInfo[] = millMachines().map((m) => ({
    id: m.id,
    kind: 'frezen',
    topic: 'cnc-frezen',
    name: m.name,
    features: ['CNC-frezen', 'Enkelstuks tot middelgrote series'],
    stats: [
      { label: 'X', value: String(m.x), unit: 'mm' },
      { label: 'Y', value: String(m.y), unit: 'mm' },
      { label: 'Z', value: String(m.z), unit: 'mm' },
    ],
  }))

  const t = turnMachine()
  const lathe: MachineInfo = {
    id: 'cnc-draaibank',
    kind: 'draaien',
    topic: 'cnc-draaien',
    name: TURN_MACHINE_NAME,
    features: [`Stafaanvoer tot ø ${t.barDiameter} mm`, 'Draaien met hoge capaciteit'],
    stats: [
      { label: 'Max. Ø', value: String(t.maxDiameter), unit: 'mm', dia: true },
      { label: 'Staaf Ø', value: String(t.barDiameter), unit: 'mm', dia: true },
      { label: 'Lengte', value: String(t.maxLength), unit: 'mm' },
    ],
  }

  const saw = parseMachine(sawing.machines?.[0] ?? '')
  const capacity = saw.spec.match(/(\d+)/)?.[1] ?? ''
  const sawUnit = saw.spec.match(/([a-zA-Z]+)\s*$/)?.[1] ?? 'mm'
  const sawMachine: MachineInfo = {
    id: 'bomar',
    kind: 'zagen',
    topic: 'zagen',
    name: saw.name,
    features: ['Volautomatisch zagen', 'Voorbereiding van materiaal'],
    stats: [
      { label: 'Capaciteit', value: capacity, unit: sawUnit },
      { label: 'Aanvoer', value: 'Auto' },
      { label: 'Materialen', value: String(content.materials.length), unit: 'groepen' },
    ],
  }

  return [...mills, lathe, sawMachine]
}

export const machinesByKind = (kind: MachineKind) => machines().filter((m) => m.kind === kind)
