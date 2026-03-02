'use client'

// ListingsClient — handles all filtering, search, and sorting client-side.
//
// C analogy:
//   listings[]  = read-only input array (like const data in flash)
//   filters     = register set controlling what gets rendered
//   filtered[]  = computed output — derived from input + filters
//
// When IDX is integrated, replace the `listings` prop with an API call.

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import ListingCard from '@/components/ListingCard'
import { Listing } from '@/types/listing'

// ─── Filter types ─────────────────────────────────────────────────────────────

type SortKey = 'price_asc' | 'price_desc' | 'newest'

interface Filters {
  search:   string
  status:   string   // '' | 'active' | 'pending' | 'sold'
  minBeds:  number   // 0 = any
  maxPrice: number   // 0 = any
  sort:     SortKey
}

const INITIAL_FILTERS: Filters = {
  search:   '',
  status:   '',
  minBeds:  0,
  maxPrice: 0,
  sort:     'price_asc',
}

// ─── Filter helpers ───────────────────────────────────────────────────────────

function applyFilters(listings: Listing[], f: Filters): Listing[] {
  return listings
    .filter((l) => {
      if (f.search) {
        const haystack = `${l.address} ${l.city} ${l.zip}`.toLowerCase()
        if (!haystack.includes(f.search.toLowerCase())) return false
      }
      if (f.status   && l.status   !== f.status)   return false
      if (f.minBeds  && l.beds     <  f.minBeds)   return false
      if (f.maxPrice && l.price    >  f.maxPrice)  return false
      return true
    })
    .sort((a, b) => {
      if (f.sort === 'price_asc')  return a.price - b.price
      if (f.sort === 'price_desc') return b.price - a.price
      // 'newest' — use id as proxy until real dates are available
      return Number(b.id) - Number(a.id)
    })
}

// ─── Shared select / input className ─────────────────────────────────────────

const controlClass =
  'bg-slate-900 border border-white/[0.08] rounded-xl px-4 py-2.5 text-slate-300 text-sm ' +
  'focus:outline-none focus:border-blue-500 transition-colors cursor-pointer'

// ─── Component ────────────────────────────────────────────────────────────────

export default function ListingsClient({ listings }: { listings: Listing[] }) {
  const searchParams  = useSearchParams()
  const [filters, setFilters] = useState<Filters>({
    ...INITIAL_FILTERS,
    // Pre-fill search from URL query (?search=novi) — set by homepage search bar
    search: searchParams.get('search') ?? '',
  })

  // Sync URL search param if user navigates back from a listing
  useEffect(() => {
    const q = searchParams.get('search') ?? ''
    setFilters((prev) => ({ ...prev, search: q }))
  }, [searchParams])

  function set<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function reset() {
    setFilters(INITIAL_FILTERS)
  }

  const filtered   = applyFilters(listings, filters)
  const hasFilters = JSON.stringify(filters) !== JSON.stringify(INITIAL_FILTERS)

  return (
    <div>
      {/* ── FILTER BAR ────────────────────────────────────────────────────── */}
      <div className="bg-slate-900/60 border border-white/[0.07] rounded-2xl p-5 mb-8 backdrop-blur-sm">

        {/* Terminal label */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-slate-500 text-xs font-mono">{'// filter_listings'}</span>
          {hasFilters && (
            <button
              onClick={reset}
              className="text-blue-400 hover:text-blue-300 text-xs font-mono transition-colors"
            >
              → reset filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">

          {/* Search */}
          <div className="lg:col-span-1">
            <label className="block text-slate-500 text-xs font-mono uppercase tracking-widest mb-1.5">search</label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => set('search', e.target.value)}
              placeholder="City, address, zip..."
              className={`${controlClass} w-full placeholder:text-slate-600`}
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-slate-500 text-xs font-mono uppercase tracking-widest mb-1.5">status</label>
            <select
              value={filters.status}
              onChange={(e) => set('status', e.target.value)}
              className={`${controlClass} w-full`}
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="sold">Sold</option>
            </select>
          </div>

          {/* Min beds */}
          <div>
            <label className="block text-slate-500 text-xs font-mono uppercase tracking-widest mb-1.5">min_beds</label>
            <select
              value={filters.minBeds}
              onChange={(e) => set('minBeds', Number(e.target.value))}
              className={`${controlClass} w-full`}
            >
              <option value={0}>Any Beds</option>
              <option value={3}>3+ Beds</option>
              <option value={4}>4+ Beds</option>
              <option value={5}>5+ Beds</option>
            </select>
          </div>

          {/* Max price */}
          <div>
            <label className="block text-slate-500 text-xs font-mono uppercase tracking-widest mb-1.5">max_price</label>
            <select
              value={filters.maxPrice}
              onChange={(e) => set('maxPrice', Number(e.target.value))}
              className={`${controlClass} w-full`}
            >
              <option value={0}>Any Price</option>
              <option value={400000}>Under $400K</option>
              <option value={600000}>Under $600K</option>
              <option value={800000}>Under $800K</option>
            </select>
          </div>

        </div>

        {/* Sort row */}
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/[0.05]">
          <span className="text-slate-500 text-xs font-mono">sort_by:</span>
          {(['price_asc', 'price_desc', 'newest'] as SortKey[]).map((key) => {
            const labels: Record<SortKey, string> = {
              price_asc:  'Price ↑',
              price_desc: 'Price ↓',
              newest:     'Newest',
            }
            return (
              <button
                key={key}
                onClick={() => set('sort', key)}
                className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                  filters.sort === key
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white border border-white/[0.07] hover:border-white/20'
                }`}
              >
                {labels[key]}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── RESULTS COUNT ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-blue-400 font-mono font-bold text-sm">{filtered.length}</span>
        <span className="text-slate-400 text-sm font-mono">
          {filtered.length === 1 ? 'property found' : 'properties found'}
        </span>
        {filters.search && (
          <span className="text-slate-500 text-sm font-mono">
            for &quot;{filters.search}&quot;
          </span>
        )}
      </div>

      {/* ── LISTING GRID ──────────────────────────────────────────────────── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((listing, i) => (
            <ListingCard key={listing.id} listing={listing} index={i} />
          ))}
        </div>
      ) : (
        /* ── Empty state ── */
        <div className="text-center py-24 bg-white/[0.02] border border-white/[0.06] rounded-2xl">
          <div className="text-4xl mb-4">🏠</div>
          <div className="text-slate-400 text-xs font-mono mb-2">{'// no_results'}</div>
          <p className="text-white font-semibold mb-2">No properties match your filters</p>
          <p className="text-slate-500 text-sm mb-6">Try adjusting your search or clearing the filters.</p>
          <button
            onClick={reset}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}
