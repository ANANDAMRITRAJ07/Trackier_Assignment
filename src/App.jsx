import Header from './components/Header'
import Hero from './components/Hero'
import LogoStrip from './components/LogoStrip'
import Solutions from './components/Solutions'
import Features from './components/Features'
import AiAssistant from './components/AiAssistant'
import Testimonials from './components/Testimonials'
import DemoBanner from './components/DemoBanner'
import Faq from './components/Faq'
import Footer from './components/Footer'
import Pricing from './pages/Pricing'
import RequestDemo from './pages/RequestDemo'
import FreeTrial from './pages/FreeTrial'
import './responsive.css'

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  const light = path === '/demo' || path === '/trial'

  let page = (
    <main>
      <Hero />
      <LogoStrip />
      <Solutions />
      <Features />
      <AiAssistant />
      <Testimonials />
      <DemoBanner />
      <Faq />
    </main>
  )
  if (path === '/pricing') page = <Pricing />
  if (path === '/demo') page = <RequestDemo />
  if (path === '/trial') page = <FreeTrial />

  return (
    <div className={light ? 'light-header' : ''}>
      <Header light={light} />
      {page}
      <Footer />
    </div>
  )
}

export default App