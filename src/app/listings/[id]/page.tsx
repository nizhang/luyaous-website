// Single listing detail page — Server Component
// Route: /listings/[id]
//
// generateStaticParams() tells Next.js which IDs exist at build time,
// so it pre-renders all listing pages as static HTML — fast and SEO-friendly.
// C analogy: like a lookup table defined at compile time.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { listings } from '@/data/listings'

// ─── Static generation ────────────────────────────────────────────────────────

export function generateStaticParams() {
  return listings.map((l) => ({ id: l.id }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  const listing = listings.find((l) => l.id === id)
  if (!listing) return {}
  return {
    title: `${listing.address}, ${listing.city} | Luyao Jiang EXP Realty`,
    description: listing.description,
    alternates: { canonical: `https://luyaous.com/listings/${listing.id}` },
    // Sample listings only — keep out of search results until a real IDX feed is wired up
    robots: { index: false, follow: true },
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price)
}

const statusColors: Record<string, string> = {
  active:  'bg-green-500/10 border-green-500/30 text-green-400',
  pending: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
  sold:    'bg-slate-500/10 border-slate-500/30 text-slate-400',
}

const typeLabels: Record<string, string> = {
  'single-family': 'Single Family',
  'condo':         'Condo',
  'townhouse':     'Townhouse',
  'multi-family':  'Multi-Family',
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ListingDetailPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const listing = listings.find((l) => l.id === id)

  // 404 if listing not found — same as returning NULL_PTR in C
  if (!listing) notFound()

  const details = [
    { label: 'Property Type', value: typeLabels[listing.type] ?? listing.type },
    { label: 'Year Built',    value: listing.yearBuilt                         },
    { label: 'Garage',        value: `${listing.garage}-car`                   },
    { label: 'Status',        value: listing.status.charAt(0).toUpperCase() + listing.status.slice(1) },
    { label: 'MLS Area',      value: 'Oakland County, MI'                      },
    { label: 'Listed By',     value: 'Luyao Jiang · EXP Realty LLC'           },
  ]

  return (
    <main className="min-h-screen bg-slate-950">

      {/* ── BACK NAV ─────────────────────────────────────────────────────── */}
      <div className="pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-mono transition-colors"
          >
            ← back to home
          </Link>
        </div>
      </div>

      {/* ── IMAGE PLACEHOLDER ────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="relative rounded-3xl overflow-hidden h-72 sm:h-96 bg-gradient-to-br from-blue-950 to-slate-900 border border-white/[0.07] flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="relative z-10 flex flex-col items-center gap-3 text-center">
            <svg className="w-20 h-20 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            <p className="text-slate-600 text-xs font-mono">{'// photos coming with IDX integration'}</p>
          </div>

          {/* Status badge */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide border ${statusColors[listing.status]}`}>
              {listing.status}
            </span>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,340px] gap-10 items-start">

          {/* ── Left: Listing info ── */}
          <div>
            {/* Price + address */}
            <div className="mb-8">
              <div className="text-4xl sm:text-5xl font-bold text-white font-mono mb-3">
                {formatPrice(listing.price)}
              </div>
              <h1 className="text-2xl font-bold text-white">{listing.address}</h1>
              <p className="text-slate-400 mt-1">{listing.city}, {listing.state} {listing.zip}</p>
            </div>

            {/* Key stats bar */}
            <div className="flex flex-wrap gap-4 mb-10 pb-8 border-b border-white/[0.07]">
              {[
                { label: 'beds',  value: listing.beds                        },
                { label: 'baths', value: listing.baths                       },
                { label: 'sqft',  value: listing.sqft.toLocaleString()       },
                { label: 'built', value: listing.yearBuilt                   },
                { label: 'garage',value: `${listing.garage}-car`             },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-5 py-3 text-center">
                  <div className="text-white font-bold font-mono text-lg">{stat.value}</div>
                  <div className="text-slate-500 text-xs font-mono mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-10">
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-4">
                {'// description'}
              </p>
              <p className="text-slate-300 leading-relaxed text-base">{listing.description}</p>
            </div>

            {/* Property details table */}
            <div>
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-4">
                {'// property_details'}
              </p>
              <div className="bg-white/[0.02] border border-white/[0.07] rounded-2xl overflow-hidden">
                {details.map((d, i) => (
                  <div
                    key={d.label}
                    className={`flex justify-between px-6 py-4 text-sm ${
                      i < details.length - 1 ? 'border-b border-white/[0.05]' : ''
                    }`}
                  >
                    <span className="text-slate-500 font-mono">{d.label}</span>
                    <span className="text-slate-200 font-medium">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Contact CTA (sticky) ── */}
          <div className="lg:sticky lg:top-24 space-y-4">

            {/* Agent card */}
            <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5 pb-5 border-b border-white/[0.07]">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-400 font-bold font-mono text-sm">LJ</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Luyao Jiang</p>
                  <p className="text-slate-500 text-xs">EXP Realty LLC</p>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                Interested in this property? Reach out to schedule a showing or ask any questions.
              </p>

              <div className="space-y-3">
                <Link
                  href={`/contact?listing=${encodeURIComponent(listing.address + ', ' + listing.city)}`}
                  className="block w-full py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold text-center rounded-xl transition-colors"
                >
                  Schedule a Showing →
                </Link>
                <Link
                  href="/contact"
                  className="block w-full py-3 bg-white/[0.05] hover:bg-white/[0.09] text-slate-300 text-sm font-medium text-center rounded-xl border border-white/[0.08] transition-colors"
                >
                  Ask a Question
                </Link>
              </div>
            </div>

            {/* Zillow fallback (shown if zillowUrl exists) */}
            {listing.zillowUrl && (
              <a
                href={listing.zillowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 border border-white/[0.08] text-slate-500 hover:text-slate-300 text-xs font-mono text-center rounded-xl transition-colors"
              >
                → view on zillow
              </a>
            )}

            {/* Disclaimer */}
            <p className="text-slate-600 text-xs text-center leading-relaxed px-2">
              Information deemed reliable but not guaranteed. Contact agent to verify details.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}
