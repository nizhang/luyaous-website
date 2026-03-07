// About page — Server Component
// No interactivity needed — purely informational, fully server-rendered for SEO.

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import badge1 from '@/img/1.jpg'
import badge2 from '@/img/2.png'
import badge3 from '@/img/3.jpg'
import badge4 from '@/img/4.png'
import badge5 from '@/img/5.jpg'
import badge6 from '@/img/6.jpg'

export const metadata: Metadata = {
  title: 'About — Oakland County Real Estate Expert',
  description:
    'Top 5% Metro Detroit real estate agent. Luyao Jiang brings data-driven insight and a client-first approach to buying and selling homes in Novi, Troy, and Oakland County.',
  openGraph: {
    title: 'About Luyao Jiang — Oakland County Real Estate Expert',
    description:
      'Top 5% Metro Detroit real estate agent. Data-driven, client-first approach for buyers and sellers in Novi, Troy, and Oakland County.',
    url: 'https://luyaous.com/about',
  },
  alternates: {
    canonical: 'https://luyaous.com/about',
  },
}

// ─── Static data ──────────────────────────────────────────────────────────────

const achievements = [
  { value: 'Top 5%',  label: 'Metro Detroit',      sub: 'All Star Agent'           },
  { value: 'Rank 1st', label: 'eXp Michigan',        sub: 'May 2024 · Residential Agents' },
  { value: '30+',     label: 'Transactions',        sub: 'In a single year'         },
  { value: 'Top 100', label: 'Oakland County',      sub: 'Among 17,000 Agents'      },
]

const approach = [
  {
    icon: '📊',
    title: 'Data-Driven Strategy',
    body:  'Every pricing decision, offer, and negotiation is backed by real market data — not guesswork. Luyao analyzes comparable sales, days on market, and micro-trends specific to Oakland County.',
  },
  {
    icon: '🤝',
    title: 'Full-Service Network',
    body:  'Access to a pre-vetted team of mortgage lenders, home inspectors, insurance agents, and contractors — covering everything from routine fixes and HVAC to full home remodels. Every professional in the network is trusted and vetted.',
  },
  {
    icon: '📍',
    title: 'Deep Local Knowledge',
    body:  'Years of experience in Novi, Troy, Northville, and greater Oakland County means Luyao knows which streets, school districts, and developments matter most to buyers and sellers.',
  },
  {
    icon: '🎯',
    title: 'Client-First Always',
    body:  'Your goals, your timeline, your outcome. Whether you\'re a first-time buyer or a seasoned investor, Luyao\'s approach is built entirely around what matters most to you.',
  },
]

const credentials = [
  'NAR Member',
  'EXP Realty LLC',
  'Real Estate All Stars 2024',
  'North Oakland County Board of Realtors',
]

const serviceAreas = ['Novi', 'Troy', 'Northville', 'Royal Oak', 'West Bloomfield', 'Birmingham','All the surrounding areas']

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950">

      {/* ── HERO HEADER ────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-300 text-xs font-mono tracking-widest uppercase">
              Oakland County Real Estate Expert
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            About{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              Luyao Jiang
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Top-producing real estate agent serving Novi, Troy, and Oakland County
            with a data-driven, client-first approach.
          </p>
        </div>
      </section>

      {/* ── BIO SECTION ────────────────────────────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* English + Chinese — side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">

            {/* English */}
            <div>
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-6">
                {'// bio'}
              </p>
              <div className="space-y-5 text-slate-300 leading-relaxed text-base">
                <p>
                  Luyao Jiang is a top-performing real estate agent serving the Novi, Troy,
                  and greater Oakland County area with EXP Realty LLC. Recognized as a{' '}
                  <span className="text-white font-semibold">Top 5% Metro Detroit All Star Agent</span>{' '}
                  and{' '}
                  <span className="text-white font-semibold">Top 500 Real Producer in Oakland County</span>,
                  Luyao has built a reputation for delivering exceptional results across all price
                  ranges and property types.
                </p>
                <p>
                  With over 30 transactions closed in a single year and recognition in the{' '}
                  <span className="text-white font-semibold">Real Estate All Stars 2024</span>,
                  Luyao brings both the experience and the network to handle every aspect of
                  your transaction — from the first showing to the closing table.
                </p>
                <p>
                  What truly sets Luyao apart is a{' '}
                  <span className="text-white font-semibold">full contractor network</span>{' '}
                  available to every client — covering routine repairs, HVAC, home improvements,
                  kitchen and bathroom remodels, and everything in between. Whether you&apos;re
                  a buyer who needs work done before move-in, or a seller preparing your home
                  to list, Luyao connects you with trusted, pre-vetted professionals at every step.
                </p>
                <p>
                  Beyond residential transactions, Luyao also has deep experience in investment
                  real estate — managing a portfolio of rental properties across Novi, Northville,
                  Troy, and Royal Oak. This investor mindset means understanding a property&apos;s
                  true value, not just its listing price.
                </p>
              </div>
            </div>

            {/* Chinese */}
            <div>
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-6">
                {'// 中文简介'}
              </p>
              <div className="space-y-5 text-slate-300 leading-relaxed text-base">
                <p>
                  Luyao 是 EXP Realty LLC 的房产经纪人，主要服务于 Novi、Troy 以及奥克兰县周边地区。她先后获得{' '}
                  <span className="text-white font-semibold">大底特律前5%全明星经纪人</span>{' '}
                  和{' '}
                  <span className="text-white font-semibold">奥克兰县前500名优秀经纪人</span>{' '}
                  的认可，在不同价位和房产类型上都积累了丰富的成交经验。
                </p>
                <p>
                  Luyao 曾在单年内完成超过30笔交易，并入选{' '}
                  <span className="text-white font-semibold">2024年房地产全明星</span>。
                  她熟悉交易全流程，从带看到过户，每个环节都能给到专业的支持和建议。
                </p>
                <p>
                  Luyao 的一大优势是拥有{' '}
                  <span className="text-white font-semibold">完整的承包商资源网络</span>
                  ，涵盖日常维修、空调暖气、房屋翻新、厨卫改造等各类需求。不管是买房后需要装修，还是卖房前想提升房屋状态，她都可以帮你联系到靠谱的专业团队。
                </p>
                <p>
                  除了住宅买卖，Luyao 在投资房产方面也有实战经验，自己管理着分布在 Novi、Northville、Troy 和 Royal Oak 的多套出租物业。这让她在评估房产时更关注实际回报，而不只是看挂牌价格。
                </p>
              </div>
            </div>

          </div>

          {/* Credential badges */}
          <div className="flex flex-wrap gap-2 mt-8 mb-8">
            {credentials.map((c) => (
              <span
                key={c}
                className="px-3 py-1.5 bg-white/[0.04] border border-white/[0.08] text-slate-300 text-xs font-medium rounded-lg"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Award badges */}
          <div className="flex flex-wrap items-center gap-6 mb-4">
            {[
              { src: badge6, alt: 'Hour Media Real Estate All-Star' },
              { src: badge4, alt: 'Top 100 Oakland County Real Producers 2024' },
              { src: badge2, alt: 'Top 300 Oakland County Real Producers 2026' },
              { src: badge5, alt: 'Top 500 Oakland County Real Producers 2023' },
              { src: badge3, alt: 'Top 500 Oakland County Real Producers 2022' },
              { src: badge1, alt: 'Oakland County Real Producers' },
            ].map((badge) => (
              <div key={badge.alt} className="bg-white rounded-xl p-2 shadow-md">
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  height={80}
                  className="h-20 w-auto object-contain"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors"
            >
              Work With Luyao →
            </Link>
            <a
              href="https://www.zillow.com/profile/luyaoj"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white/[0.05] hover:bg-white/[0.10] text-slate-300 font-medium rounded-xl border border-white/10 transition-colors"
            >
              Browse Listings
            </a>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ───────────────────────────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <span className="text-slate-500 text-xs font-mono">agent.achievements</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((a) => (
              <div
                key={a.label}
                className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-6 hover:border-blue-500/30 transition-colors group"
              >
                <div className="text-3xl sm:text-4xl font-bold text-blue-400 font-mono">{a.value}</div>
                <div className="text-white font-semibold text-sm mt-2">{a.label}</div>
                <div className="text-slate-500 text-xs mt-0.5">{a.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MY APPROACH ────────────────────────────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-3">
              {'// approach'}
            </p>
            <h2 className="text-3xl font-bold text-white">How I Work</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {approach.map((item) => (
              <div
                key={item.title}
                className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-7 hover:border-blue-500/20 transition-colors"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREAS ──────────────────────────────────────────────────── */}
      <section className="py-16 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-6">
            {'// coverage.areas'}
          </p>
          <div className="flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span className="text-slate-300 text-sm font-medium">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section className="py-20 border-t border-white/[0.05]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-blue-400 text-xs font-mono tracking-widest uppercase mb-4">
            {'// ready_to_start'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s Find Your Next Home
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Whether you&apos;re buying, selling, or just exploring the Oakland County
            market — reach out for a free, no-obligation conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors"
            >
              Get in Touch →
            </Link>
            <a
              href="https://www.zillow.com/profile/luyaoj"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/20 text-white hover:bg-white/[0.07] font-semibold rounded-xl transition-colors"
            >
              Browse Listings
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
