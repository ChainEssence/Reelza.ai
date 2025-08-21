import React from 'react'

const Footer = () => {
  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'How it works', href: '#how' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Documentation', href: '/docs' }
    ],
    Security: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Security', href: '/security' },
      { name: 'Compliance', href: '/compliance' }
    ],
    Contacts: [
      { name: 'Support', href: '/support' },
      { name: 'Contact us', href: '/contact' },
      { name: 'Twitter', href: 'https://twitter.com/reelzaai' },
      { name: 'LinkedIn', href: 'https://linkedin.com/company/reelzaai' }
    ]
  }

  return (
    <footer className="border-t border-border bg-bg">
      <div className="container py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" className="text-xl font-semibold text-text hover:text-accent transition-colors">
              Reelza.ai
            </a>
            <p className="text-muted mt-4 leading-relaxed">
              Content creation without friction. From idea to published video in one unified flow.
            </p>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-text mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted hover:text-text transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-12 pt-8">
          <p className="text-center text-muted">
            © Reelza.ai
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
