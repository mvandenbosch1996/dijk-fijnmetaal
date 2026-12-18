import Activities from './components/Activities'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MobileCtaBar from './components/MobileCtaBar'
import Process from './components/Process'
import Sectors from './components/Sectors'
import WerkstukCheck from './components/WerkstukCheck'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-white"
      >
        Naar hoofdinhoud
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Activities />
        <WerkstukCheck />
        <Process />
        <Sectors />
        <Contact />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  )
}
