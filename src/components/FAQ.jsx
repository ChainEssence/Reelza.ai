import React, { useState } from 'react'
import { motion } from 'framer-motion'
import faqData from '../data/faq.json'

const FAQ = ({ items = faqData }) => {
  const [openItem, setOpenItem] = useState(null)

  const toggleItem = (id) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section id="faq" className="section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="section-title"
        >
          FAQ
        </motion.h2>
        
        <div className="max-w-3xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-20%" }}
              className="border-b border-border last:border-b-0"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-accent transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-expanded={openItem === item.id}
                aria-controls={`faq-answer-${item.id}`}
                data-testid={`faq-item-${index + 1}`}
              >
                <span className="text-lg font-medium text-text pr-8">
                  {item.question}
                </span>
                <svg
                  className={`w-5 h-5 text-muted transition-transform ${
                    openItem === item.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openItem === item.id && (
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  className="pb-6"
                >
                  <p className="text-muted leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
