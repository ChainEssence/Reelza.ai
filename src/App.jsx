import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import LogosStrip from './components/LogosStrip'
import Scene1 from './components/Scene1'
import Scene2 from './components/Scene2'
import Scene3 from './components/Scene3'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Hero />
        <LogosStrip />
        <Scene1 />
        <Scene2 />
        <Scene3 />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}

export default App
