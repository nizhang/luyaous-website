// Homepage — Server Component
// Like main.c — assembles all sections. Only HeroSearch and CountUp are Client Components.

import Link from 'next/link'
import Image from 'next/image'
import CountUp from '@/components/CountUp'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import profileImg from '@/img/profile.jpg'

// ─── Static data ─────────────────────────────────────────────────────────────

const stats = [
  { label: '// metro_ranking',   end: 5,   prefix: 'Top ', suffix: '%',  sub: 'Hour Magazine All-Star · Metro Detroit'  },
  { label: '// families_served', end: 146, prefix: '',     suffix: '+',  sub: 'Families Served with Excellence'         },
  { label: '// sales_volume',    end: 80,  prefix: '$',    suffix: 'M+', sub: 'Total Lifetime Sales Volume'             },
  { label: '// recognition',     end: 100, prefix: 'Top ', suffix: '',   sub: 'Among 17,000 Oakland County Agents'     },
]

const marketData = [
  { label: 'Median Sale Price',  end: 395,  prefix: '$', suffix: 'K',    bar: 66 },
  { label: 'Active Listings',    end: 3414, prefix: '',  suffix: '',      bar: 60 },
  { label: 'Avg Days on Market', end: 23,   prefix: '',  suffix: ' days', bar: 30 },
  { label: 'Sale-to-List Ratio', end: 100,  prefix: '',  suffix: '%',     bar: 90 },
]

const serviceAreas = [
  { name: 'Novi',             description: 'High-tech corridor, Twelve Oaks area, top-rated schools'       },
  { name: 'Troy',             description: 'Corporate hub, luxury homes, award-winning school district'     },
  { name: 'Northville',       description: 'Charming downtown, family-friendly, historic character'         },
  { name: 'Royal Oak',        description: 'Vibrant urban living, arts district, walkable neighborhoods'    },
  { name: 'West Bloomfield',  description: 'Lakefront properties, upscale communities, quiet suburbs'       },
  { name: 'Birmingham',       description: 'Premier luxury, boutique shopping, high-end dining'             },
]

const credentials = ['NAR Member', 'EXP Realty', 'Real Estate All Stars 2024', 'Oakland County Specialist']

const videos = [
  { id: 'dG_nIIOiHxo', title: 'Oakland County Real Estate — Expert Tips & Market Insights' },
  { id: 'loekQI4k9p0', title: 'Real Estate Video 2' },
  { id: 'YmtwSnSAcEs', title: 'Real Estate Video 3' },
  { id: 'VkmCSWL6U40', title: 'Real Estate Video 4' },
  { id: '_ba4aA2fQD8', title: 'Real Estate Video 5' },
  { id: 'jlQzfNT4VQU', title: 'Real Estate Video 6' },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Luyao Jiang',
  url: 'https://luyaous.com',
  description:
    'Top 5% Metro Detroit real estate agent. Ranked #1 among eXp Michigan residential agents (May 2024). Specializing in Novi, Troy, Northville, Royal Oak, West Bloomfield, and Oakland County.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Novi',
    addressRegion: 'MI',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Novi',            containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Troy',            containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Northville',      containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Royal Oak',       containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'West Bloomfield', containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Birmingham',      containedInPlace: { '@type': 'State', name: 'Michigan' } },
  ],
  sameAs: [
    'https://www.youtube.com/@Luyaorealestatemi',
  ],
  memberOf: {
    '@type': 'Organization',
    name: 'EXP Realty LLC',
  },
}

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ──────────────────────────────────────────────────────────────
          Layout: text left + floating data cards right (desktop)
          Mobile: single column, floating cards hidden               */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-950">

        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950" />

        {/* Dot-grid overlay — the "tech grid" texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Glow orbs — large blurred circles for depth */}
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="grid lg:grid-cols-[1fr,480px] gap-16 items-center">

            {/* ── Left: text content ── */}
            <div className="text-center lg:text-left">

              {/* Live badge */}
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-blue-300 text-xs font-mono tracking-widest uppercase">
                  Serving Oakland County, Michigan
                </span>
              </div>

              {/* Gradient headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
                <span className="text-white">Find Your</span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
                  Dream Home
                </span>
                <br />
                <span className="text-white">in Oakland County</span>
              </h1>

              <p className="text-slate-400 text-lg max-w-lg mx-auto lg:mx-0 mb-3 leading-relaxed">
                Expert real estate guidance for Novi, Troy, and surrounding areas.{' '}
                Data-driven. Client-first.
              </p>

              {/* Chinese-language tagline — SEO signal + serves Chinese-speaking clients */}
              <p className="text-slate-500 text-sm max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
                专业服务密歇根华人买房卖房 · Novi / Troy / Oakland County 华人房产经纪人
              </p>

              {/* Quick action pills */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 text-sm font-medium rounded-xl border border-white/10 transition-all">
                  Browse Listings
                </a>
                <Link href="/contact" className="px-5 py-2.5 bg-white/[0.08] hover:bg-white/[0.15] text-slate-300 text-sm font-medium rounded-xl border border-white/10 transition-all">
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* ── Right: floating glassmorphic data cards (desktop only) ── */}
            <div className="hidden lg:block relative h-[440px]">

              {/* Decorative rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border border-blue-500/10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-blue-500/5" />

              {/* Connector lines between cards */}
              <div className="absolute top-[148px] left-[100px] w-px h-20 bg-gradient-to-b from-blue-500/25 to-transparent" />
              <div className="absolute top-[148px] right-[80px] w-px h-20 bg-gradient-to-b from-blue-500/25 to-transparent" />

              {/* Card 1 — Active Listings */}
              <div
                className="absolute top-0 left-0 w-52 bg-slate-800/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-blue-500/40 transition-colors cursor-default"
                style={{ animation: 'float 6s ease-in-out infinite' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-slate-400 text-xs font-mono tracking-widest uppercase">Active</span>
                </div>
                <div className="text-4xl font-bold text-white font-mono">3,414</div>
                <div className="text-slate-500 text-xs mt-1.5 font-mono">listings · Oakland Co.</div>
              </div>

              {/* Card 2 — Median Price */}
              <div
                className="absolute top-[148px] right-0 w-52 bg-slate-800/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-blue-500/40 transition-colors cursor-default"
                style={{ animation: 'float 6s ease-in-out infinite 2s' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span className="text-slate-400 text-xs font-mono tracking-widest uppercase">Median</span>
                </div>
                <div className="text-4xl font-bold text-white font-mono">$395K</div>
                <div className="text-slate-500 text-xs mt-1.5 font-mono">sale price · Jun 2026</div>
              </div>

              {/* Card 3 — Days on Market */}
              <div
                className="absolute bottom-0 left-12 w-52 bg-slate-800/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:border-blue-500/40 transition-colors cursor-default"
                style={{ animation: 'float 6s ease-in-out infinite 4s' }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span className="text-slate-400 text-xs font-mono tracking-widest uppercase">Speed</span>
                </div>
                <div className="text-4xl font-bold text-white font-mono">23</div>
                <div className="text-slate-500 text-xs mt-1.5 font-mono">avg. days on market</div>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600">
          <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
          <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-slate-950 py-20 border-t border-white/[0.05] overflow-hidden">

        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section label */}
          <div className="text-center mb-14">
            <span className="text-blue-400 text-xs font-mono tracking-widest uppercase">
              {'// agent.performance.stats'}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="relative group rounded-2xl p-px bg-gradient-to-b from-blue-500/20 to-transparent hover:from-blue-400/40 transition-all duration-300"
              >
                <div className="rounded-2xl bg-slate-900 p-7 h-full hover:bg-slate-800/80 transition-colors duration-300">
                  <div className="text-slate-500 text-xs font-mono mb-4 group-hover:text-blue-400/70 transition-colors">
                    {stat.label}
                  </div>
                  <div className="text-4xl sm:text-5xl font-bold font-mono bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent leading-none mb-3">
                    <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <div className="text-slate-400 text-xs leading-relaxed">{stat.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Profile photo */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src={profileImg}
                  alt="Luyao Jiang — Oakland County Top Producer"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 384px, 50vw"
                />
              </div>
            </div>

            {/* Bio content */}
            <div>
            <p className="text-blue-600 text-xs font-mono tracking-widest uppercase mb-3">{'// about'}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Your Oakland County<br />Real Estate Expert
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Luyao Jiang is a top-performing real estate agent serving Novi, Troy, and the greater
              Oakland County area. Recognized as a Top 5% Metro Detroit agent and Top 500 Real Producer,
              Luyao brings data-driven insight and a client-first approach to every transaction.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Whether you&apos;re buying your first home, upgrading to your dream property, or selling
              for maximum value — Luyao&apos;s comprehensive network ensures a seamless experience from
              offer to close.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {credentials.map((badge) => (
                <span key={badge} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-lg border border-blue-100">
                  {badge}
                </span>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-xl transition-colors"
            >
              Learn More →
            </Link>
          </div>

          </div>
        </div>
      </section>

      {/* ── MARKET PULSE — data dashboard ─────────────────────────────────── */}
      <section className="bg-slate-950 py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-blue-400 text-xs font-mono tracking-widest mb-2">
                {`> market.getData('oakland-county')`}
              </div>
              <h2 className="text-3xl font-bold text-white">Market Pulse</h2>
            </div>
            <span className="text-slate-500 text-xs font-mono">{'// updated Jun 2026 · source: Realcomp MLS'}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Data rows with progress bars */}
            <div className="space-y-8">
              {marketData.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-slate-400 text-sm">{item.label}</span>
                    <span className="text-white font-mono font-bold text-sm">
                      <CountUp end={item.end} prefix={item.prefix} suffix={item.suffix} />
                    </span>
                  </div>
                  <div className="h-1 bg-white/[0.07] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                      style={{ width: `${item.bar}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Market summary card */}
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 hover:border-blue-500/20 transition-colors">
              <div className="text-slate-500 text-xs font-mono mb-6">{'// market_summary'}</div>
              <div className="mb-5">
                <div className="text-5xl font-bold text-white">Seller&apos;s</div>
                <div className="text-blue-400 font-mono text-xl mt-1">Market</div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Oakland County prices are up 3.9% year over year with only ~2 months of supply.
                Inventory is rising, but well-priced homes still sell at full asking price — a strong time to list.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-blue-400 text-sm font-mono font-semibold hover:text-blue-300 transition-colors"
              >
                → discuss your strategy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── YOUTUBE VIDEOS ────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-950 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="mb-12">
            <div className="text-blue-400 text-xs font-mono tracking-widest mb-2">
              {'// media.watch()'}
            </div>
            <h2 className="text-3xl font-bold text-white">Featured Videos</h2>
            <p className="text-slate-400 text-sm mt-3 max-w-xl">
              Real estate tips, market updates, and local insights — straight from Luyao.
            </p>
          </div>

          <div className={`grid gap-6 ${videos.length === 1 ? 'max-w-2xl' : videos.length === 2 ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {videos.map((v) => (
              <YouTubeEmbed key={v.id} videoId={v.id} title={v.title} />
            ))}
          </div>

          {/* Link to YouTube channel */}
          <div className="mt-10">
            <a
              href="https://www.youtube.com/@Luyaorealestatemi/videos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-mono transition-colors"
            >
              <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              → more videos on YouTube
            </a>
          </div>

        </div>
      </section>

      {/* ── SERVICE AREAS ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-xs font-mono tracking-widest uppercase mb-2">{'// coverage.areas'}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Areas I Serve</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto text-sm">
              Deep local knowledge across Oakland County and the greater Metro Detroit region.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {serviceAreas.map((area) => (
              <div
                key={area.name}
                className="p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md hover:shadow-blue-100/50 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:scale-150 transition-transform" />
                  <h3 className="font-bold text-slate-900">{area.name}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed pl-4">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-blue-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-blue-300 text-xs font-mono tracking-widest uppercase mb-4">
            {'// ready_to_start'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            What&apos;s Your Home Worth?
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
            Get a free, no-obligation home valuation from an Oakland County expert.
            Know your number before you list.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-8 py-4 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl transition-colors">
              Get Free Valuation
            </Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-white/40 text-white hover:bg-white/10 font-semibold rounded-xl transition-colors">
              Send a Message
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
