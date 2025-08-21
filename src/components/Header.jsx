import React, { useState } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleCTAClick = () => {
    window.dataLayer?.push({ event: "cta_click", location: "header" })
    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur-sm border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-xl font-semibold text-text hover:text-accent transition-colors">
              Reelza.ai
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-text hover:text-accent transition-colors">Product</a>
            <a href="#how" className="text-text hover:text-accent transition-colors">How it works</a>
            <a href="#pricing" className="text-text hover:text-accent transition-colors">Pricing</a>
            <a href="#faq" className="text-text hover:text-accent transition-colors">FAQ</a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="/signin" className="text-text hover:text-accent transition-colors">
              Sign in
            </a>
            <button onClick={handleCTAClick} className="btn-primary">
              Try for free
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-surface transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              <a href="#features" className="text-text hover:text-accent transition-colors">Product</a>
              <a href="#how" className="text-text hover:text-accent transition-colors">How it works</a>
              <a href="#pricing" className="text-text hover:text-accent transition-colors">Pricing</a>
              <a href="#faq" className="text-text hover:text-accent transition-colors">FAQ</a>
              <div className="pt-4 border-t border-border">
                <a href="/signin" className="block text-text hover:text-accent transition-colors mb-4">
                  Sign in
                </a>
                <button onClick={handleCTAClick} className="btn-primary w-full">
                  Try for free
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
