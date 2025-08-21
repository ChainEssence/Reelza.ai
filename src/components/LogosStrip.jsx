import React from 'react'

const LogosStrip = () => {
  const logos = [
    { src: '/src/assets/logo-placeholder-1.svg', alt: 'Company 1' },
    { src: '/src/assets/logo-placeholder-2.svg', alt: 'Company 2' },
    { src: '/src/assets/logo-placeholder-3.svg', alt: 'Company 3' },
    { src: '/src/assets/logo-placeholder-4.svg', alt: 'Company 4' },
    { src: '/src/assets/logo-placeholder-5.svg', alt: 'Company 5' },
    { src: '/src/assets/logo-placeholder-6.svg', alt: 'Company 6' },
  ]

  return (
    <section className="py-16 border-t border-border">
      <div className="container">
        <div className="text-center">
          <p className="text-muted mb-12">Trusted by teams and creators</p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-60">
            {logos.map((logo, index) => (
              <img
                key={index}
                src={logo.src}
                alt={logo.alt}
                className="h-8 sm:h-10 w-auto grayscale hover:grayscale-0 transition-all duration-200"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LogosStrip
