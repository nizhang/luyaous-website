import { MetadataRoute } from 'next'

// Listing pages are sample data (noindex) — add them back here once a real IDX feed is live.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://luyaous.com'

  return [
    { url: base,               lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/about`,    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`,  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ]
}
