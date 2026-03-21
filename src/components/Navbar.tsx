'use client'

// Navbar is a Client Component because the mobile menu requires useState (interactive state)
// In C terms: this is the "interrupt-driven" part of the UI

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">LJ</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-tight">Luyao Jiang</p>
              <p className="text-xs text-blue-600 leading-tight">EXP Realty LLC</p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">
              Home
            </Link>
            <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">
              Listings
            </a>
            <Link href="/services" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors">
              Contact
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <button
            className="md:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-1">
          <Link href="/" className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer" className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
            Listings
          </a>
          <Link href="/services" className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
            Services
          </Link>
          <Link href="/about" className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/contact" className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  )
}
