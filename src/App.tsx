import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import MobileCtaBar from './components/MobileCtaBar'
import RouteEffects from './components/RouteEffects'
import Home from './pages/Home'
import Machinepark from './pages/Machinepark'
import OperationPage from './pages/OperationPage'

export default function App() {
  return (
    <>
      <RouteEffects />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-white"
      >
        Naar hoofdinhoud
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bewerkingen/:slug" element={<OperationPage />} />
          <Route path="/machinepark" element={<Machinepark />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  )
}
