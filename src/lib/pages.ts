import { activity, content } from './content'
import type { TopicKey } from './machines'

export interface OperationPage {
  slug: 'cnc-frezen' | 'cnc-draaien' | 'zagen-en-afwerken'
  path: string
  topic: TopicKey
  activityId: 'cnc-milling' | 'cnc-turning' | 'sawing'
  /** Korte naam voor kruimelpad, navigatie en kaarten. */
  name: string
  eyebrow: string
  h1: string
  metaTitle: string
  metaDescription: string
  lead: string
  image: { src: string; alt: string; pos?: string }
  /** Kaartafbeelding (ook gebruikt onder "Ook in onze werkplaats"). */
  cardImage: { src: string; alt: string; pos?: string }
  explain: string[]
  specTitle: string
  good: Array<{ title: string; text: string }>
  checkLink: boolean
}

const dutchList = (items: string[]) => items.slice(0, -1).join(', ') + ' en ' + items[items.length - 1]
const materials = dutchList(content.materials.map((m) => m.replace(/\s*\(.*\)/, '').replace('Diverse hoogwaardige kunststoffen', 'kunststoffen')))

export const operationPages: OperationPage[] = [
  {
    slug: 'cnc-frezen',
    path: '/bewerkingen/cnc-frezen',
    topic: 'cnc-frezen',
    activityId: 'cnc-milling',
    name: 'CNC-frezen',
    eyebrow: 'Bewerking 01',
    h1: 'CNC-frezen in Assen',
    metaTitle: 'CNC-frezen in Assen | Dijk Fijnmetaal',
    metaDescription:
      'CNC-frezen van enkelstuks tot middelgrote series op Leadwell en Hyundai freesmachines. Bekijk het werkbereik en vraag een offerte aan bij Dijk Fijnmetaal in Assen.',
    lead: activity('cnc-milling').description,
    image: { src: '/images/frezen-2.jpg', alt: 'Frees bewerkt een gleuf in een metalen werkstuk', pos: 'center 35%' },
    cardImage: { src: '/images/dijk-fijnmechanische-bewerking-frezen.jpg', alt: 'Freesmachine bewerkt een metalen werkstuk' },
    explain: [
      'Bij CNC-frezen verwijdert een draaiend snijgereedschap materiaal van een stilstaand werkstuk. Een CNC-programma stuurt gereedschap en tafel langs de assen X, Y en Z.',
      'Zo ontstaan vlakken, kamers, gleuven, boringen en draad in één opspanning of in meerdere. Frezen past vooral bij prismatische onderdelen en onderdelen met veel verschillende vlakken.',
    ],
    specTitle: 'Verplaatsingsbereik per freesmachine',
    good: [
      { title: 'Maat binnen het bereik', text: 'Het werkstuk moet binnen X, Y en Z van de machine passen. Twijfel je? De Werkstuk-check geeft direct een indicatie.' },
      { title: 'Tekening of model', text: 'Een tekening met maten en toleranties, bij voorkeur met 3D-model, helpt ons snel beoordelen wat er nodig is.' },
      { title: 'Materiaal en aantal', text: `Wij bewerken ${materials}. Geef het aantal erbij: van enkelstuks tot middelgrote series.` },
    ],
    checkLink: true,
  },
  {
    slug: 'cnc-draaien',
    path: '/bewerkingen/cnc-draaien',
    topic: 'cnc-draaien',
    activityId: 'cnc-turning',
    name: 'CNC-draaien',
    eyebrow: 'Bewerking 02',
    h1: 'CNC-draaien in Assen',
    metaTitle: 'CNC-draaien in Assen | Dijk Fijnmetaal',
    metaDescription:
      'CNC-draaien met stafaanvoer tot ø 65 mm en een maximale draaidiameter van ø 300 mm. Vraag een offerte aan bij Dijk Fijnmetaal in Assen.',
    lead: activity('cnc-turning').description,
    image: { src: '/images/draaibank-1.jpg', alt: 'Werkstuk draait in een CNC-draaibank', pos: 'center 55%' },
    cardImage: { src: '/images/draaiwerk-draaibank.jpg', alt: 'Gedraaid RVS-onderdeel op een CNC-draaibank' },
    explain: [
      'Bij CNC-draaien draait het werkstuk rond terwijl een vast gereedschap materiaal afneemt. Dat is dé methode voor assen, bussen, pennen en andere rotatiesymmetrische onderdelen.',
      'Met stafaanvoer wordt het materiaal vanuit een lange staaf toegevoerd, wat handig is voor series. Grotere, losse werkstukken draaien we op de draaibank zelf.',
    ],
    specTitle: 'Capaciteit draaibank',
    good: [
      { title: 'Diameter en lengte', text: 'Controleer de maximale diameter en lengte van het werkstuk. De Werkstuk-check toont ook of het uit staaf kan.' },
      { title: 'Uit staaf of los', text: 'Past de diameter binnen de stafdoorlaat, dan kan het werkstuk uit staaf. Daarboven is draaien als los werkstuk mogelijk.' },
      { title: 'Materiaal en aantal', text: `Wij bewerken ${materials}. Geef het aantal erbij: van enkelstuks tot middelgrote series.` },
    ],
    checkLink: true,
  },
  {
    slug: 'zagen-en-afwerken',
    path: '/bewerkingen/zagen-en-afwerken',
    topic: 'zagen',
    activityId: 'sawing',
    name: 'Zagen',
    eyebrow: 'Bewerking 03',
    h1: 'Volautomatisch zagen in Assen',
    metaTitle: 'Zagen in Assen | Dijk Fijnmetaal',
    metaDescription:
      'Volautomatisch zagen tot 400 mm op een Bomar zaagmachine, als snelle voorbereiding van materiaal. Vraag een offerte aan bij Dijk Fijnmetaal in Assen.',
    lead: activity('sawing').description,
    image: { src: '/images/zagen-metaalbewerking-dijk-fijnmetaal.jpg', alt: 'Zaagblad snijdt door een metalen profiel', pos: 'center 25%' },
    cardImage: { src: '/images/zagen-metaalbewerking-dijk-fijnmetaal.jpg', alt: 'Zaagblad snijdt door een metalen profiel', pos: 'center 25%' },
    explain: [
      'Zagen is de eerste stap: staaf, plaat of profiel gaat op lengte, zodat frezen en draaien starten met een passend stuk materiaal. Een volautomatische zaagmachine doet dat snel en herhaalbaar.',
      'Zagen en vervolgbewerking vinden in dezelfde werkplaats plaats. Dat houdt de doorlooptijd van ruw materiaal tot eindproduct overzichtelijk.',
    ],
    specTitle: 'Capaciteit zaagmachine',
    good: [
      { title: 'Zaagcapaciteit', text: 'De Bomar zaagt tot 400 mm. Is jouw materiaal groter, geef dat dan door; dan beoordelen we samen de mogelijkheden.' },
      { title: 'Zagen als onderdeel van de route', text: 'Meestal volgt na het zagen frezen of draaien. Vraag daarom één offerte voor de hele route.' },
      { title: 'Materiaal en aantal', text: `Wij bewerken ${materials}. Geef het aantal erbij: van enkelstuks tot middelgrote series.` },
    ],
    checkLink: false,
  },
]

export const operationBySlug = (slug?: string) => operationPages.find((p) => p.slug === slug)
export const otherOperations = (slug: string) => operationPages.filter((p) => p.slug !== slug)

export const HOME_META = {
  title: 'Dijk Fijnmetaal | CNC-frezen, draaien en zagen in Assen',
  description:
    'Nauwkeurig CNC-frees-, draai- en zaagwerk van enkelstuks tot middelgrote series voor veeleisende industrieën. Sinds 2004 in Assen.',
}
export const MACHINEPARK_META = {
  title: 'Machinepark | Dijk Fijnmetaal',
  description:
    'Het machinepark van Dijk Fijnmetaal in Assen: Leadwell en Hyundai freesmachines, CNC-draaibank met stafaanvoer en een volautomatische Bomar zaagmachine, met werkbereik per machine.',
}
