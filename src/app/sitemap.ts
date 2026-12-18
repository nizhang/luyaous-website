import { MetadataRoute } from 'next'
import { areas } from '@/data/areas'

// Listing pages are sample data (noindex) — add them back here once a real IDX feed is live.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://luyaous.com'

  const areaUrls = areas.map((a) => ({
    url: `${base}/areas/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  return [
    { url: base,               lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/areas`,    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    ...areaUrls,
    { url: `${base}/about`,    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`,  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ]
}
