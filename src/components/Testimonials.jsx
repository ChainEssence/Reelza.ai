import React from 'react'
import { motion } from 'framer-motion'
import testimonialsData from '../data/testimonials.json'

const Testimonials = ({ variant = 'grid' }) => {
  const { title, subhead, items } = testimonialsData

  const QuoteIcon = () => (
    <svg 
      className="w-6 h-6 text-accent" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  )

  const TestimonialCard = ({ item, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
      viewport={{ once: true, margin: "-20%" }}
      className="cloud-chip"
    >
      <div className="flex justify-center mb-4">
        <QuoteIcon />
      </div>
      
      <blockquote className="text-text font-medium mb-6 text-lg leading-relaxed">
        "{item.quote}"
      </blockquote>
      
      <div className="flex items-center justify-center space-x-3 mb-4">
        <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center">
          <span className="text-accent font-semibold text-lg">
            {item.name.charAt(0)}
          </span>
        </div>
        <div className="text-center">
          <div className="font-semibold text-text">{item.name}</div>
          <div className="text-muted text-sm">{item.title} @ {item.company}</div>
        </div>
      </div>
      
      {item.metrics && item.metrics.length > 0 && (
        <div className="flex justify-center">
          {item.metrics.map((metric, idx) => (
            <span 
              key={idx}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent"
            >
              {metric}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )

  return (
    <section className="section bg-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="text-center mb-16"
        >
          <h2 className="section-title">{title}</h2>
          {subhead && (
            <p className="text-xl text-muted max-w-2xl mx-auto">{subhead}</p>
          )}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <TestimonialCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
