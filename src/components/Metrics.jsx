import React from 'react'
import { motion } from 'framer-motion'

const Metrics = () => {
  const metrics = [
    {
      value: '−48%',
      label: 'production time',
      color: 'text-green-600'
    },
    {
      value: '×2',
      label: 'posts per week',
      color: 'text-blue-600'
    },
    {
      value: '+27%',
      label: 'engagement',
      color: 'text-accent'
    }
  ]

  return (
    <section id="metrics" className="section bg-surface">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="section-title"
        >
          Results
        </motion.h2>
        
        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-20%" }}
              className="text-center"
            >
              <div className={`text-4xl sm:text-5xl font-semibold mb-2 ${metric.color}`}>
                {metric.value}
              </div>
              <div className="text-muted">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Metrics
