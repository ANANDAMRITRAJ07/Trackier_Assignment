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
import './responsive.css'

function App() {
  const isPricing = window.location.pathname.startsWith('/pricing')

  return (
    <>
      <Header />
      {isPricing ? (
        <Pricing />
      ) : (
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
      )}
      <Footer />
    </>
  )
}

export default App