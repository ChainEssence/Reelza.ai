import React from 'react'
import { motion } from 'framer-motion'
import VideoPlayer from './VideoPlayer'
import copyData from '../data/copy.json'

const Hero = () => {
  const { hero } = copyData

  const handlePrimaryCTA = () => {
    window.dataLayer?.push({ event: "cta_click", location: "hero" })
    // VideoPlayer will handle the analytics event
  }

  const handleSecondaryCTA = () => {
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" data-testid="hero" className="pt-8 pb-20 sm:pt-16 sm:pb-32 min-h-[80vh] sm:min-h-screen flex items-center">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-text mb-6 leading-tight">
            {hero.h1}
          </h1>
          {/* Alternative headlines for A/B testing */}
          {/* <h1>{hero.h1_alternatives[0]}</h1> */}
          {/* <h1>{hero.h1_alternatives[1]}</h1> */}
          
          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-text mb-12 leading-relaxed">
            <strong>{hero.subhead}</strong>
          </p>

          {/* Video Block */}
          <div className="aspect-video max-w-3xl mx-auto mb-8 rounded-2xl overflow-hidden shadow-lg">
            <VideoPlayer
              poster="/src/assets/hero-poster.jpg"
              src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
              title="Watch 60s demo"
            />
          </div>
          
          <p className="text-muted mb-12">{hero.video_caption}</p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button onClick={handlePrimaryCTA} className="btn-primary text-lg px-8 py-4">
              {hero.cta_primary}
            </button>
            <button onClick={handleSecondaryCTA} className="btn-secondary text-lg px-8 py-4">
              {hero.cta_secondary}
            </button>
          </div>

          {/* Feature Bullets */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-muted">
            {hero.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
