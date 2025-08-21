import React, { useState } from 'react'
import { motion } from 'framer-motion'
import pricingData from '../data/pricing.json'

const Pricing = ({ billing = 'monthly' }) => {
  const [billingPeriod, setBillingPeriod] = useState(billing)
  const { title, plans, footnote } = pricingData

  const handleToggle = (period) => {
    setBillingPeriod(period)
    window.dataLayer?.push({ 
      event: "billing_toggle", 
      value: period 
    })
  }

  return (
    <section id="pricing" className="section bg-surface">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, margin: "-20%" }}
          className="section-title"
        >
          {title}
        </motion.h2>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-16">
          <div 
            data-testid="pricing-toggle"
            className="flex items-center bg-bg rounded-xl p-1 border border-border"
          >
            <button
              onClick={() => handleToggle('monthly')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                billingPeriod === 'monthly'
                  ? 'bg-accent text-accent-ink'
                  : 'text-muted hover:text-text'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => handleToggle('yearly')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                billingPeriod === 'yearly'
                  ? 'bg-accent text-accent-ink'
                  : 'text-muted hover:text-text'
              }`}
            >
              Yearly
              {billingPeriod === 'yearly' && (
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                  Save 15%
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
              viewport={{ once: true, margin: "-20%" }}
              className={`card relative ${
                plan.popular 
                  ? 'ring-2 ring-accent ring-opacity-50' 
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-accent-ink px-3 py-1 rounded-full text-sm font-medium">
                    Popular
                  </span>
                </div>
              )}

              <div className="text-center">
                <h3 className="text-xl font-semibold text-text mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted mb-6">
                  {plan.audience}
                </p>
                
                <div className="mb-6">
                  <span className="text-3xl font-semibold text-text">
                    ${billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  <span className="text-muted">
                    /{billingPeriod === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>

                <p className="text-muted mb-8 text-sm leading-relaxed">
                  {plan.description}
                </p>

                <button className={`w-full ${
                  plan.popular ? 'btn-primary' : 'btn-secondary'
                }`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted text-sm mt-12">
          {footnote}
        </p>
      </div>
    </section>
  )
}

export default Pricing
