// ListingCard is a Server Component — no interactivity needed, just render data.
// Think of it as a pure function: Listing in → HTML out.

import Link from 'next/link'
import { Listing } from '@/types/listing'

// Cycles through gradient backgrounds for the placeholder image area
const gradients = [
  'from-blue-100 to-blue-200',
  'from-slate-100 to-blue-100',
  'from-blue-50 to-indigo-100',
]

interface ListingCardProps {
  listing: Listing
  index?: number
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function ListingCard({ listing, index = 0 }: ListingCardProps) {
  const gradient = gradients[index % gradients.length]

  const statusColors = {
    active: 'bg-green-500 text-white',
    pending: 'bg-amber-500 text-white',
    sold: 'bg-slate-500 text-white',
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group border border-slate-100">

      {/* Placeholder image area — replace with next/image when real photos are available */}
      <div className={`relative h-56 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <svg
          className="w-20 h-20 text-blue-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={0.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
          />
        </svg>

        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${statusColors[listing.status]}`}>
            {listing.status}
          </span>
        </div>

        {/* Zillow badge — shown when listing links to Zillow */}
        {listing.zillowUrl && (
          <div className="absolute top-3 right-3 bg-[#006aff] text-white text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wide">
            Z
          </div>
        )}

        {/* Price badge */}
        <div className="absolute bottom-3 right-3 bg-blue-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-bold">
          {formatPrice(listing.price)}
        </div>
      </div>

      {/* Card content */}
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 text-lg leading-tight group-hover:text-blue-700 transition-colors">
          {listing.address}
        </h3>
        <p className="text-slate-500 text-sm mt-0.5">
          {listing.city}, {listing.state} {listing.zip}
        </p>

        {/* Stats row: beds / baths / sqft */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            {/* Bed icon */}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
            <span><strong>{listing.beds}</strong> bd</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            {/* Bath icon */}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span><strong>{listing.baths}</strong> ba</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            {/* Sqft icon */}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
            </svg>
            <span><strong>{listing.sqft.toLocaleString()}</strong> sqft</span>
          </div>
        </div>

        {/* CTA — links to Zillow when available, internal route when IDX is ready */}
        <Link
          href={listing.zillowUrl ?? `/listings/${listing.id}`}
          target={listing.zillowUrl ? '_blank' : undefined}
          rel={listing.zillowUrl ? 'noopener noreferrer' : undefined}
          className="mt-4 flex items-center justify-center gap-1.5 w-full text-center px-4 py-2.5 bg-blue-50 hover:bg-blue-700 text-blue-700 hover:text-white text-sm font-semibold rounded-xl transition-all duration-200 group"
        >
          {listing.zillowUrl ? (
            <>
              View on Zillow
              <svg className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </>
          ) : (
            'View Details'
          )}
        </Link>
      </div>
    </div>
  )
}
