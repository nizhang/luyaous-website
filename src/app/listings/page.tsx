// Listings page — Server Component shell
// Data is fetched server-side and passed to ListingsClient for client-side filtering.
// Suspense is required because ListingsClient uses useSearchParams().

import type { Metadata } from 'next'
import { Suspense } from 'react'
import ListingsClient from './ListingsClient'
import { listings } from '@/data/listings'

export const metadata: Metadata = {
  title: 'Homes for Sale — Novi, Troy & Oakland County MI',
  description:
    'Browse homes for sale in Novi, Troy, Northville, Royal Oak and greater Oakland County. Filter by price, beds, and status. Listed by Luyao Jiang, EXP Realty.',
  openGraph: {
    title: 'Homes for Sale in Novi, Troy & Oakland County MI',
    description:
      'Browse homes for sale across Oakland County. Filter by price, beds, and status. Luyao Jiang · EXP Realty.',
    url: 'https://luyaous.com/listings',
  },
  alternates: {
    canonical: 'https://luyaous.com/listings',
  },
  // Sample listings only — keep out of search results until a real IDX feed is wired up
  robots: { index: false, follow: true },
}

export default function ListingsPage() {
  return (
    <main className="min-h-screen bg-slate-950">

      {/* ── HERO HEADER ──────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-blue-300 text-xs font-mono tracking-widest uppercase">
              {listings.filter((l) => l.status === 'active').length} Active Listings · Oakland County
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Browse{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              Properties
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl">
            Homes for sale in Novi, Troy, Northville, Royal Oak, and greater Oakland County.
          </p>
        </div>
      </section>

      {/* ── LISTINGS ─────────────────────────────────────────────────────── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/*
            Suspense is required here because ListingsClient calls useSearchParams().
            Without it, Next.js can't statically render this page.
            Think of it like a mutex guard around the async read of the URL state.
          */}
          <Suspense fallback={
            <div className="text-center py-24 text-slate-500 font-mono text-sm">
              {'// loading listings...'}
            </div>
          }>
            <ListingsClient listings={listings} />
          </Suspense>
        </div>
      </section>

    </main>
  )
}
