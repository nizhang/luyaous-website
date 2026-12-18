// City guide page — /areas/[slug]
//
// One template for every city in src/data/areas.ts. Statically generated at
// build time; adding a city only requires a new data entry.

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { areas, getArea, areaHref } from '@/data/areas'

const BASE = 'https://luyaous.com'

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const area = getArea(slug)
  if (!area) return {}
  const url = `${BASE}/areas/${area.slug}`
  return {
    title: area.seoTitle,
    description: area.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${area.seoTitle} | Luyao Jiang`,
      description: area.seoDescription,
      url,
      images: [{ url: area.hero.src.src, alt: area.hero.alt }],
    },
  }
}

// ─── Small shared pieces ──────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="w-14 h-px bg-copper" />
      <span className="text-copper text-xs tracking-[0.3em] uppercase">{children}</span>
    </div>
  )
}

// Tailwind needs full class names, so map leftover grid slots to classes
function tipSpan(cards: number) {
  const md = cards % 2 === 0 ? 'md:col-span-2' : 'md:col-span-1'
  const lg = ({ 0: 'lg:col-span-3', 1: 'lg:col-span-2', 2: 'lg:col-span-1' } as const)[cards % 3 as 0 | 1 | 2]
  return `${md} ${lg}`
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const area = getArea(slug)
  if (!area) notFound()

  const url = `${BASE}/areas/${area.slug}`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',  item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Areas', item: `${BASE}/areas` },
        { '@type': 'ListItem', position: 3, name: `${area.name}, MI`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: area.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: 'Luyao Jiang',
      url: BASE,
      knowsLanguage: ['en', 'zh'],
      areaServed: {
        '@type': 'City',
        name: area.name,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${area.county}, Michigan` },
      },
      memberOf: { '@type': 'Organization', name: 'EXP Realty LLC' },
    },
  ]

  return (
    <main className="bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden">
        <Image
          src={area.hero.src}
          alt={area.hero.alt}
          fill
          priority
          placeholder="blur"
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1007]/90 via-[#1C1007]/70 to-[#1C1007]/35" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1C1007]/60 to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-36">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-cream/50 text-xs tracking-widest uppercase mb-8">
            <Link href="/" className="hover:text-copper transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/areas" className="hover:text-copper transition-colors">Areas</Link>
            <span className="mx-2">/</span>
            <span className="text-cream/80">{area.name}</span>
          </nav>

          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">{area.county} · Michigan</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-playfair text-cream leading-[1.05] mb-4">
            {area.name}, MI<br />
            <span className="italic text-copper">Real Estate</span>
          </h1>
          <p className="text-cream/80 text-lg sm:text-xl max-w-2xl mb-2">{area.tagline}</p>
          <p className="text-cream/50 text-sm mb-10">{area.nameZh}买房卖房 · {area.taglineZh}</p>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact"
              className="px-7 py-3.5 bg-copper hover:bg-copper/90 text-white text-sm font-medium tracking-widest uppercase transition-colors">
              Free Consultation
            </Link>
            <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer"
              className="px-7 py-3.5 border border-cream/30 hover:border-copper text-cream/80 hover:text-copper text-sm font-medium tracking-widest uppercase transition-colors">
              Browse Listings
            </a>
          </div>
        </div>

        {/* Photo credit (required by license) */}
        <p className="absolute bottom-3 right-4 z-10 text-[10px] text-cream/40">
          Photo:{' '}
          <a href={area.hero.creditUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cream/70 underline">
            {area.hero.credit}
          </a>
          {' · '}
          <a href={area.hero.licenseUrl} target="_blank" rel="noopener noreferrer license" className="hover:text-cream/70 underline">
            {area.hero.license}
          </a>
        </p>
      </section>

      {/* ── MARKET SNAPSHOT ────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: 'linear-gradient(160deg, #1C1007 0%, #2C1810 60%, #3D2B1F 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

            <div className="lg:col-span-3">
              <SectionLabel>Market Snapshot</SectionLabel>
              <h2 className="text-4xl sm:text-5xl font-playfair text-cream leading-tight mb-3">
                {area.name} <span className="italic">Housing Market</span>
              </h2>
              <p className="text-cream/40 text-xs tracking-widest uppercase mb-12">
                {area.market.asOf} · {area.market.source}
              </p>

              <div className="grid grid-cols-2 gap-px bg-cream/10 border border-cream/10">
                {area.market.stats.map((s) => (
                  <div key={s.label} className="bg-[#22140B] p-6 sm:p-8">
                    <div className="text-cream/50 text-xs tracking-[0.2em] uppercase mb-3">{s.label}</div>
                    <div className="text-4xl sm:text-5xl font-playfair text-cream">{s.value}</div>
                    {s.note && <div className="text-cream/35 text-xs mt-2">{s.note}</div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 border border-cream/10 p-10">
              <div className="text-copper text-xs tracking-[0.3em] uppercase mb-8">What It Means</div>
              <div className="text-4xl font-playfair text-cream mb-1">{area.market.headline}</div>
              <div className="text-copper text-sm tracking-[0.2em] uppercase mb-8">{area.market.headlineSub}</div>
              <p className="text-cream/55 text-sm leading-relaxed mb-10">{area.market.summary}</p>
              <Link href="/contact"
                className="inline-flex items-center gap-3 text-copper hover:text-copper/70 text-sm tracking-widest uppercase transition-colors group">
                <span>Get a Free Home Valuation</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ───────────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2">
            <SectionLabel>Living in {area.name}</SectionLabel>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A] leading-tight mb-8">
              Why Families <span className="italic text-copper">Choose {area.name}</span>
            </h2>
            <div className="border-l-2 border-copper pl-6 text-stone text-sm leading-loose">
              {area.overviewZh}
            </div>
          </div>
          <div className="lg:col-span-3 space-y-6 text-[#3A2E25] text-base sm:text-lg leading-relaxed lg:pt-16">
            {area.overview.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* ── QUICK FACTS ────────────────────────────────────────────────────── */}
      <section className="bg-cream border-y border-warm-line">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-px bg-warm-line">
          {area.facts.map((f) => (
            <div key={f.label} className="bg-cream py-10 px-4 text-center last:col-span-2 md:last:col-span-1">
              <div className="text-3xl font-playfair text-[#1A1A1A]">{f.value}</div>
              <div className="text-copper text-[11px] tracking-[0.2em] uppercase mt-2">{f.label}</div>
              {f.note && <div className="text-stone/70 text-xs mt-1">{f.note}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── SCHOOLS ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <SectionLabel>Schools · 学区</SectionLabel>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A] leading-tight mb-5">
              {area.name} <span className="italic text-copper">Schools</span>
            </h2>
            <p className="text-stone text-lg leading-relaxed">{area.schools.intro}</p>
            <p className="text-stone/70 text-sm mt-3">{area.schools.introZh}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {area.schools.items.map((s) => (
              <div key={s.name} className="bg-white border border-warm-line p-8 hover:border-copper/50 transition-colors">
                {s.tag && <div className="text-copper text-[11px] tracking-[0.2em] uppercase mb-4">{s.tag}</div>}
                <h3 className="font-playfair text-xl text-[#1A1A1A] mb-3">{s.name}</h3>
                <p className="text-stone text-sm leading-relaxed">{s.detail}</p>
              </div>
            ))}

            {/* School-boundary warning — widens to fill the last row */}
            <div className={`bg-warm-dark p-8 ${tipSpan(area.schools.items.length)}`}>
              <div className="text-copper text-[11px] tracking-[0.2em] uppercase mb-4">Buyer Tip</div>
              <p className="text-cream/80 text-sm leading-relaxed">{area.schools.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEIGHBORHOODS ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <SectionLabel>Neighborhoods</SectionLabel>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A] leading-tight mb-5">
              Where to Live <span className="italic text-copper">in {area.name}</span>
            </h2>
            <p className="text-stone text-lg leading-relaxed">{area.neighborhoods.intro}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {area.neighborhoods.items.map((n) => (
              <div key={n.name} className="border-t-2 border-copper pt-6">
                <h3 className="font-playfair text-xl font-bold text-[#1A1A1A] mb-1">{n.name}</h3>
                <p className="text-copper text-xs tracking-[0.2em] uppercase mb-4">{n.bestFor}</p>
                <p className="text-stone text-sm leading-relaxed">{n.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream-alt border-t border-warm-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>FAQ · 常见问题</SectionLabel>
          <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A] leading-tight mb-12">
            Buying &amp; Selling <span className="italic text-copper">in {area.name}</span>
          </h2>

          <div className="border-t border-warm-line">
            {area.faqs.map((f) => (
              <details key={f.q} className="group border-b border-warm-line">
                <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="font-playfair text-lg sm:text-xl text-[#1A1A1A] group-hover:text-copper transition-colors">{f.q}</h3>
                  <span className="text-copper text-2xl leading-none mt-1 transition-transform group-open:rotate-45 flex-shrink-0">+</span>
                </summary>
                <p className="text-stone leading-relaxed pb-6 pr-10">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEARBY ─────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-cream border-t border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
          <div className="text-copper text-xs tracking-[0.3em] uppercase flex-shrink-0">Nearby Areas</div>
          <ul className="flex flex-wrap gap-3">
            {area.nearby.map((city) => {
              const href = areaHref(city)
              return (
                <li key={city}>
                  {href ? (
                    <Link href={href}
                      className="inline-block px-5 py-2.5 border border-warm-line hover:border-copper text-stone hover:text-copper text-sm transition-colors">
                      {city} →
                    </Link>
                  ) : (
                    <span className="inline-block px-5 py-2.5 border border-warm-line/60 text-stone/60 text-sm">{city}</span>
                  )}
                </li>
              )
            })}
            <li>
              <Link href="/areas"
                className="inline-block px-5 py-2.5 text-copper hover:text-warm-dark text-sm tracking-widest uppercase transition-colors">
                All Areas →
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: 'linear-gradient(to bottom, #2C1810, #1C1007)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Ready to Start</span>
            <div className="w-14 h-px bg-copper" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-playfair text-cream leading-tight mb-5">
            Thinking About <span className="italic">{area.name}?</span>
          </h2>
          <p className="text-cream/50 text-lg mb-12">
            Whether you&apos;re buying your first home or selling a family home, get local,
            data-driven advice — in English or Mandarin.
            <br />
            <span className="text-cream/30 text-sm">想在{area.nameZh}买房或卖房？欢迎免费咨询，中英文服务。</span>
          </p>
          <Link href="/contact"
            className="inline-block px-8 py-4 bg-copper hover:bg-copper/90 text-white font-semibold tracking-widest uppercase transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* ── SOURCES ────────────────────────────────────────────────────────── */}
      <section className="py-8 bg-[#1C1007] border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-cream/35 text-xs leading-relaxed">
          <span className="tracking-widest uppercase mr-2">Sources:</span>
          {area.sources.map((s, i) => (
            <span key={s.label}>
              {i > 0 && ' · '}
              {s.url
                ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-copper underline underline-offset-2">{s.label}</a>
                : s.label}
            </span>
          ))}
          <span className="block mt-2">Market data deemed reliable but not guaranteed. School assignments must be verified for each address.</span>
        </div>
      </section>
    </main>
  )
}
