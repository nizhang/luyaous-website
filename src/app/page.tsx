// Homepage — Server Component
// Like main.c — assembles all sections. Only HeroSearch and CountUp are Client Components.

import Link from 'next/link'
import HeroSearch from '@/components/HeroSearch'
import CountUp from '@/components/CountUp'

// ─── Static data ─────────────────────────────────────────────────────────────

const stats = [
  { label: '// metro_ranking',  end: 5,    prefix: 'Top ', suffix: '%',  sub: 'All Star Agent'        },
  { label: '// county_rank',    end: 500,  prefix: 'Top ', suffix: '',   sub: 'Real Producer'         },
  { label: '// transactions',   end: 30,   prefix: '',     suffix: '+',  sub: 'In a single year'      },
  { label: '// recognition',    end: 2024, prefix: '',     suffix: '',   sub: 'Real Estate All Stars' },
]

const marketData = [
  { label: 'Median Sale Price',  end: 487, prefix: '$', suffix: 'K',    bar: 72 },
  { label: 'Active Listings',    end: 247, prefix: '',  suffix: '',      bar: 55 },
  { label: 'Avg Days on Market', end: 18,  prefix: '',  suffix: ' days', bar: 25 },
  { label: 'Sale-to-List Ratio', end: 102, prefix: '',  suffix: '%',     bar: 92 },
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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>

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

              <p className="text-slate-400 text-lg max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
                Expert real estate guidance for Novi, Troy, and surrounding areas.{' '}
                Data-driven. Client-first.
              </p>

              {/* Search bar */}
              <div className="flex justify-center lg:justify-start mb-8">
                <HeroSearch />
              </div>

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
                <div className="text-4xl font-bold text-white font-mono">247</div>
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
                <div className="text-4xl font-bold text-white font-mono">$487K</div>
                <div className="text-slate-500 text-xs mt-1.5 font-mono">sale price · Q1 2026</div>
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
                <div className="text-4xl font-bold text-white font-mono">18</div>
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

      {/* ── STATS — terminal / code aesthetic ─────────────────────────────── */}
      <section className="bg-slate-950 py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Terminal window chrome */}
          <div className="flex items-center gap-3 mb-10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <span className="text-slate-500 text-xs font-mono">agent.performance.stats</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-6 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all group"
              >
                {/* Code comment style label */}
                <div className="text-slate-500 text-xs font-mono mb-3 group-hover:text-blue-500/60 transition-colors">
                  {stat.label}
                </div>
                {/* Animated number */}
                <div className="text-3xl sm:text-4xl font-bold text-blue-400 font-mono">
                  <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-slate-500 text-xs mt-2">{stat.sub}</div>
              </div>
            ))}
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
            <span className="text-slate-500 text-xs font-mono">{'// updated Q1 2026'}</span>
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
                Oakland County is experiencing strong demand with limited inventory.
                Homes are selling at or above asking price — an optimal time to list.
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

      {/* ── FEATURED LISTINGS ─────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-blue-600 text-xs font-mono tracking-widest uppercase mb-2">{'// properties'}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Current Listings</h2>
            <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
              View Luyao&apos;s active listings in real time on Zillow.
            </p>
          </div>

          <a
            href="https://www.zillow.com/profile/luyaoj"
            target="_blank"
            rel="noopener noreferrer"
            className="group block max-w-xl mx-auto rounded-2xl border-2 border-dashed border-slate-200 hover:border-[#006aff] bg-white hover:shadow-lg transition-all duration-300 p-10 text-center"
          >
            {/* Zillow wordmark in brand blue */}
            <div className="text-4xl font-black tracking-tight text-[#006aff] mb-3">zillow</div>
            <p className="text-slate-600 text-sm mb-6">Browse all of Luyao&apos;s active listings</p>
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-[#006aff] group-hover:bg-[#0055cc] text-white font-semibold rounded-xl transition-colors text-sm">
              View on Zillow
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </span>
          </a>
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

      {/* ── ABOUT TEASER ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Photo placeholder */}
            <div className="relative flex justify-center lg:justify-start">
              <div className="aspect-[4/5] w-full max-w-sm rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center overflow-hidden">
                {/* Replace with <Image> when real agent photo is available */}
                <svg className="w-36 h-36 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              {/* Floating badge */}
              <div className="absolute bottom-6 -right-2 lg:-right-6 bg-white rounded-2xl shadow-lg p-4 border border-slate-100">
                <div className="text-2xl font-bold text-blue-700 font-mono">Top 5%</div>
                <div className="text-xs text-slate-500 mt-0.5">Metro Detroit Agent</div>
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
