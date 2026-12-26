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
import './responsive.css'

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  const isDemo = path === '/demo'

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
  if (isDemo) page = <RequestDemo />

  return (
    <div className={isDemo ? 'light-header' : ''}>
      <Header light={isDemo} />
      {page}
      <Footer />
    </div>
  )
}

export default App