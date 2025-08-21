import React from 'react'
import { motion } from 'framer-motion'

const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      title: 'Start',
      description: 'Write from scratch • Find a trend • Import by link',
      thumbnail: (
        <div className="w-16 h-12 bg-surface rounded border-2 border-border flex items-center justify-center">
          <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
      )
    },
    {
      number: '2',
      title: 'Script & voice',
      description: 'Choose avatar, voice, style',
      thumbnail: (
        <div className="w-16 h-12 bg-surface rounded border-2 border-border flex items-center justify-center">
          <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </div>
      )
    },
    {
      number: '3',
      title: 'Assemble for channels',
      description: 'Vertical 9:16 / Horizontal 16:9, brand presets',
      thumbnail: (
        <div className="w-16 h-12 bg-surface rounded border-2 border-border flex items-center justify-center">
          <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )
    },
    {
      number: '4',
      title: 'Publish',
      description: 'Export and queue. Done.',
      thumbnail: (
        <div className="w-16 h-12 bg-surface rounded border-2 border-border flex items-center justify-center">
          <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
      )
    }
  ]

  return (
    <section id="how" className="section bg-surface">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="section-title"
        >
          How it works
        </motion.h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-20%" }}
              className="text-center"
            >
              <div className="flex justify-center mb-4">
                {step.thumbnail}
              </div>
              <div className="w-8 h-8 bg-accent text-accent-ink rounded-full flex items-center justify-center text-sm font-semibold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-text mb-3">
                {step.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
