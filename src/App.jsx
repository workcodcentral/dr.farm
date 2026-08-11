import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import TopBar from './components/TopBar'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'
import Home from './pages/Home'
import Services from './pages/Services'
import Catalogue from './pages/Catalogue'
import Process from './pages/Process'
import Contact from './pages/Contact'
import QuoteModal from './components/QuoteModal'
import WhatsAppWidget from './components/WhatsAppWidget'
import { ModalProvider } from './context/ModalContext'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <ModalProvider>
      <Preloader />
      <Cursor />
      <ScrollToTop />
      <TopBar />
      <Header />
      <main>
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/services"  element={<Services />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/process"   element={<Process />} />
          <Route path="/contact"   element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <QuoteModal />
      <WhatsAppWidget />
    </ModalProvider>
  )
}
