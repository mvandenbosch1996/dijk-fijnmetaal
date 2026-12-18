import Activities from '../components/Activities'
import Contact from '../components/Contact'
import Hero from '../components/Hero'
import Process from '../components/Process'
import Sectors from '../components/Sectors'
import WerkstukCheck from '../components/WerkstukCheck'
import { HOME_META } from '../lib/pages'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function Home() {
  useDocumentMeta(HOME_META.title, HOME_META.description, '/')
  return (
    <>
      <Hero />
      <Activities />
      <WerkstukCheck />
      <Process />
      <Sectors />
      <Contact />
    </>
  )
}
