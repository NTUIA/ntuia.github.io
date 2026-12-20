import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { showDiwali } from './data/site.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Events from './pages/Events.jsx'
import News from './pages/News.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import NewStudents from './pages/NewStudents.jsx'
import NotFound from './pages/NotFound.jsx'
import DiwaliEvent from './pages/DiwaliEvent.jsx'
import Registration from './pages/Registration.jsx'
import DiwaliRundown from './pages/DiwaliRundown.jsx'
import PageErrorBoundary from './components/PageErrorBoundary.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()

  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <PageErrorBoundary key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/jashn-e-diwali-2026" element={showDiwali ? <DiwaliEvent /> : <Navigate to="/" replace />} />
          <Route path="/events/jashn-e-diwali-2026/rundown" element={showDiwali ? <DiwaliRundown /> : <Navigate to="/" replace />} />
          <Route path="/registration" element={showDiwali ? <Registration /> : <Navigate to="/" replace />} />
          <Route path="/news" element={<News />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/new-students" element={<NewStudents />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </PageErrorBoundary>
      </main>
      <Footer />
    </>
  )
}
