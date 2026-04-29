'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/utils'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary-900 font-serif">
              PortfoLaw <span className="text-primary-600">.dev</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary-600">
                {CONTACT_INFO.phone}
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-gray-600 hover:text-primary-600"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href={CONTACT_INFO.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary-600"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
            <Button asChild>
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-primary-600 block px-3 py-2 text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t mt-4">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="flex items-center space-x-2 text-primary-600"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{CONTACT_INFO.phone}</span>
                  </a>
                </div>
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-gray-600 hover:text-primary-600"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                  <a
                    href={CONTACT_INFO.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-primary-600"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                </div>
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                    Get In Touch
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}