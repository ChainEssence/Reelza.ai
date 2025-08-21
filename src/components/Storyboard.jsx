import React from 'react'
import { motion } from 'framer-motion'

const Storyboard = () => {
  const frames = [
    {
      src: '/src/assets/storyboard-1.svg',
      caption: 'Scene 1 — offline chaos → break'
    },
    {
      src: '/src/assets/storyboard-2.svg',
      caption: 'Scene 2 — Reelza.ai interface → generation'
    },
    {
      src: '/src/assets/storyboard-3.svg',
      caption: 'Scene 3 — ready videos across creators'
    }
  ]

  return (
    <section id="storyboard" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="section-title"
        >
          Promo frames (60s)
        </motion.h2>
        
        <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {frames.map((frame, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-20%" }}
              className="text-center"
            >
              <div className="aspect-video bg-surface rounded-xl mb-4 overflow-hidden border border-border">
                <img
                  src={frame.src}
                  alt={frame.caption}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-sm text-muted">
                {frame.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Storyboard
