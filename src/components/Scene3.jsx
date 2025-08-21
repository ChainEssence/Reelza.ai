import React from 'react'
import { motion } from 'framer-motion'
import CloudChip from './CloudChip'
import copyData from '../data/copy.json'

const Scene3 = () => {
  const sceneData = copyData.scenes.scene3

  return (
    <section id="scene3" className="section">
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
        
        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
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
                variant="metric"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Scene3
