import type { Metadata } from 'next'
import Link from 'next/link'
import { areas, areaHref, serviceAreas } from '@/data/areas'

export const metadata: Metadata = {
  title: 'Areas We Serve — Metro Detroit City Guides',
  description:
    'Neighborhood and city guides for Novi, Troy, Northville, Ann Arbor and all of Metro Detroit — home prices, schools and local insight from Chinese-speaking realtor Luyao Jiang, EXP Realty. 大底特律华人买房城市指南。',
  alternates: { canonical: 'https://luyaous.com/areas' },
  openGraph: {
    title: 'Metro Detroit City Guides | Luyao Jiang Real Estate',
    description: 'Home prices, schools and local insight for cities across Metro Detroit.',
    url: 'https://luyaous.com/areas',
    images: ['/opengraph-image.jpg'],
  },
}

export default function AreasPage() {
  return (
    <main className="min-h-screen bg-cream">

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-cream-alt border-b border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Areas We Serve</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-playfair text-[#1A1A1A] leading-tight">
            Metro Detroit <span className="italic text-copper">City Guides</span>
          </h1>
          <p className="text-stone text-xl mt-4 mb-2 max-w-2xl">
            Home prices, schools and neighborhoods — local insight for every community we serve.
          </p>
          <p className="text-stone/60 text-sm">大底特律华人买房城市指南 · 学区、房价、社区一站了解</p>
        </div>
      </section>

      {/* ── FEATURED GUIDES ────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-copper text-xs tracking-[0.3em] uppercase mb-8">City Guides</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`}
                className="group bg-white border border-warm-line hover:border-copper p-8 transition-colors">
                <div className="text-copper text-[11px] tracking-[0.2em] uppercase mb-3">{a.county}</div>
                <h2 className="font-playfair text-3xl text-[#1A1A1A] mb-1">
                  {a.name}, MI <span className="text-stone/50 text-xl">{a.nameZh}</span>
                </h2>
                <p className="text-stone text-sm leading-relaxed mt-4 mb-6">{a.tagline}</p>
                <div className="flex gap-8 mb-6">
                  {a.market.stats.slice(0, 2).map((s) => (
                    <div key={s.label}>
                      <div className="font-playfair text-2xl text-[#1A1A1A]">{s.value}</div>
                      <div className="text-stone/70 text-[11px] tracking-widest uppercase">{s.label}</div>
                    </div>
                  ))}
                </div>
                <span className="text-copper text-sm tracking-widest uppercase group-hover:translate-x-1 inline-block transition-transform">
                  Explore {a.name} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALL COVERAGE ───────────────────────────────────────────────────── */}
      <section className="py-20 bg-cream-alt border-t border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-copper text-xs tracking-[0.3em] uppercase mb-4">Full Coverage</div>
          <h2 className="text-4xl font-playfair text-[#1A1A1A] mb-12">All of Greater Detroit</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceAreas.map((area) => (
              <div key={area.county} className="border-t-2 border-copper pt-6">
                <h3 className="font-playfair text-lg font-bold text-[#1A1A1A] mb-1">{area.county}</h3>
                <p className="text-copper text-xs tracking-[0.2em] uppercase mb-5">{area.highlight}</p>
                <ul className="space-y-2">
                  {area.cities.map((city) => {
                    const href = areaHref(city)
                    return (
                      <li key={city} className="text-stone text-sm flex items-center gap-2.5">
                        <div className="w-1 h-1 rounded-full bg-warm-line flex-shrink-0" />
                        {href
                          ? <Link href={href} className="text-copper hover:text-warm-dark underline underline-offset-4">{city}</Link>
                          : city}
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-stone text-sm mt-14">
            Don&apos;t see your city? Luyao serves all of Metro Detroit —{' '}
            <Link href="/contact" className="text-copper hover:text-warm-dark underline underline-offset-4">ask about any area</Link>.
          </p>
        </div>
      </section>
    </main>
  )
}
