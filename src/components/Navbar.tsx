'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-warm-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 border border-copper/50 flex items-center justify-center flex-shrink-0">
              <span className="text-copper font-bold text-sm font-playfair">LJ</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-[#1A1A1A] leading-tight tracking-wide">Luyao Jiang</p>
              <p className="text-xs text-stone leading-tight tracking-widest uppercase">EXP Realty LLC</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Home', href: '/' },
              { label: 'Listings', href: 'https://www.zillow.com/profile/luyaoj', external: true },
              { label: 'Services', href: '/services' },
              { label: 'Areas', href: '/areas' },
              { label: 'About', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((link) =>
              link.external ? (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="text-sm text-[#3D2B1F] hover:text-copper transition-colors tracking-wide">
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href}
                  className="text-sm text-[#3D2B1F] hover:text-copper transition-colors tracking-wide">
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Link href="/contact"
              className="px-5 py-2 bg-warm-dark hover:bg-[#1C1007] text-cream text-sm font-medium tracking-widest uppercase transition-colors">
              Consult
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden p-2 text-[#3D2B1F] hover:text-copper transition-colors"
            onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? (
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-warm-line px-4 py-4 space-y-1">
          {[
            { label: 'Home', href: '/', external: false },
            { label: 'Listings', href: 'https://www.zillow.com/profile/luyaoj', external: true },
            { label: 'Services', href: '/services', external: false },
            { label: 'Areas', href: '/areas', external: false },
            { label: 'About', href: '/about', external: false },
            { label: 'Contact', href: '/contact', external: false },
          ].map((link) =>
            link.external ? (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                className="block px-3 py-2.5 text-sm text-[#3D2B1F] hover:text-copper transition-colors border-b border-warm-line/50 last:border-0"
                onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ) : (
              <Link key={link.label} href={link.href}
                className="block px-3 py-2.5 text-sm text-[#3D2B1F] hover:text-copper transition-colors border-b border-warm-line/50 last:border-0"
                onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  )
}
