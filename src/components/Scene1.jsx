import React from 'react'
import { motion } from 'framer-motion'
import CloudChip from './CloudChip'
import copyData from '../data/copy.json'

const Scene1 = () => {
  const sceneData = copyData.scenes.scene1

  const icons = [
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>,
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>,
    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
    </svg>
  ]

  return (
    <section id="scene1" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="section-title"
        >
          {sceneData.title}
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {sceneData.chips.map((chip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-20%" }}
            >
              <CloudChip
                title={chip.title}
                description={chip.description}
                icon={icons[index]}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Scene1
