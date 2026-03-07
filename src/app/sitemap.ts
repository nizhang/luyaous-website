import { MetadataRoute } from 'next'
import { listings } from '@/data/listings'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://luyaous.com'

  const listingUrls = listings.map((listing) => ({
    url: `${base}/listings/${listing.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [
    { url: base,               lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/about`,    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`,  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/listings`, lastModified: new Date(), changeFrequency: 'daily',   priority: 0.9 },
    ...listingUrls,
  ]
}
