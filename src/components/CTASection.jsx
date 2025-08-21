import React from 'react'
import { motion } from 'framer-motion'
import copyData from '../data/copy.json'

const CTASection = () => {
  const { cta } = copyData

  const handlePrimaryCTA = () => {
    window.dataLayer?.push({ event: "cta_click", location: "cta_section" })
  }

  return (
    <section id="cta" className="section bg-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-6">
            {cta.title}
          </h2>
          
          <p className="text-xl text-muted mb-4 leading-relaxed">
            {cta.subhead}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handlePrimaryCTA}
              data-testid="cta-primary"
              className="btn-primary text-lg px-8 py-4"
            >
              {cta.cta_primary}
            </button>
            <a href="/contact" className="btn-secondary text-lg px-8 py-4">
              {cta.cta_secondary}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
