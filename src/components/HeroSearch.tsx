'use client'

// HeroSearch is a Client Component — it needs useState for the input value
// and useRouter to navigate on submit. Think of it as an interrupt handler
// that reacts to user input events.

import { useState } from 'react'

export default function HeroSearch() {
  const [query, setQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const term = query.trim()
    const url = term
      ? `https://www.zillow.com/homes/for_sale/${encodeURIComponent(term)}_rb/`
      : 'https://www.zillow.com/profile/luyaoj'
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by city, zip, or neighborhood..."
        className="flex-1 px-5 py-4 rounded-xl text-slate-900 bg-white/95 border border-white/50 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 text-base shadow-lg"
      />
      <button
        type="submit"
        className="px-8 py-4 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-xl transition-colors shadow-lg text-base whitespace-nowrap"
      >
        Search Homes
      </button>
    </form>
  )
}
