import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services — Seller Strategy, Buyer Advocacy & Expert Negotiation',
  description:
    'Full-service real estate representation across Greater Detroit. Seller strategy, buyer advocacy, expert negotiation, and seamless execution — by Luyao Jiang, EXP Realty.',
  openGraph: {
    title: 'Services — Luyao Jiang Real Estate',
    description:
      'Seller strategy, buyer advocacy, expert negotiation, and seamless execution across Greater Detroit, Michigan.',
    url: 'https://luyaous.com/services',
    images: ['/opengraph-image.jpg'],
  },
  alternates: { canonical: 'https://luyaous.com/services' },
}

// ─── Static data ───────────────────────────────────────────────────────────────

const services = [
  {
    num: '01',
    chinese: '卖方策略',
    title: 'Seller Strategy',
    headline: 'Maximize Your Property Value',
    body: 'Data-driven pricing and premium marketing to sell your home for the highest possible price in the shortest time — across any Metro Detroit market.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    num: '02',
    chinese: '硬核谈判',
    title: 'Expert Negotiation',
    headline: 'Results-Driven Advocacy',
    body: 'Negotiate the best terms and prices for your interest — with real market data, strategic positioning, and years of experience across Greater Detroit.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
  {
    num: '03',
    chinese: '买方代表',
    title: 'Buyer Advocacy',
    headline: 'Targeted Home Search',
    body: 'Deep local expertise across all Metro Detroit counties to find and secure your perfect home or investment — in any market condition.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    num: '04',
    chinese: '无忧成交',
    title: 'Seamless Execution',
    headline: 'End-to-End Support',
    body: 'A full-service network of lenders, inspectors, and contractors to ensure a smooth, stress-free close — from first showing to final signature.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

const whyStats = [
  { value: 'Top 100', sub: 'Oakland County',    detail: 'Out of 17,000 agents'   },
  { value: 'Top 5%',  sub: 'Metro Detroit',     detail: 'Hour Magazine All-Star'  },
  { value: '146+',    sub: 'Families Served',   detail: 'With excellence'         },
  { value: '$80M+',   sub: 'Sales Volume',      detail: 'Total lifetime'          },
  { value: '45+',     sub: 'Five-Star Reviews', detail: 'Verified online'         },
]

const pillars = [
  { word: 'Versatile',   desc: 'Primary homes or investment properties, across all price ranges in Metro Detroit.' },
  { word: 'Expertise',   desc: 'Empowering you with local market knowledge from search to close.' },
  { word: 'Network',     desc: 'Access to a trusted team of lenders, inspectors, and contractors.' },
  { word: 'Commitment',  desc: 'Dedicated to your long-term real estate success across Greater Detroit.' },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-cream">

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-cream-alt border-b border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Services Overview</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-playfair text-[#1A1A1A] leading-tight">
            Luyao Jiang{' '}
            <span className="italic text-copper">路遥</span>
          </h1>
          <p className="text-stone text-xl mt-4 mb-2">Your Michigan Real Estate Expert.</p>
          <p className="text-stone/60 text-sm mb-10">
            Precision. Expertise. Discretion. 专业服务整个大底特律地区华人买房卖房.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact"
              className="px-7 py-3.5 bg-warm-dark hover:bg-[#1C1007] text-cream text-sm font-medium tracking-widest uppercase transition-colors">
              Free Consultation
            </Link>
            <a href="/brochure.pdf" download
              className="px-7 py-3.5 border border-warm-line hover:border-copper text-stone hover:text-copper text-sm font-medium tracking-widest uppercase transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Brochure
            </a>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-16">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">What I Offer</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A]">
              Full-Service Representation
            </h2>
            <p className="text-stone mt-3 max-w-xl">
              Whether buying or selling anywhere in Metro Detroit, you get expert strategy,
              local knowledge, and relentless advocacy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-px bg-warm-line">
            {services.map((s) => (
              <div key={s.title} className="bg-cream p-10 hover:bg-cream-alt transition-colors">
                <div className="flex items-start justify-between mb-8">
                  <span className="text-copper/40 text-xs tracking-[0.3em] uppercase font-playfair text-2xl font-bold">{s.num}</span>
                  <span className="text-stone/40 text-xs">{s.chinese}</span>
                </div>
                <div className="w-10 h-10 border border-warm-line flex items-center justify-center text-copper mb-6">
                  {s.icon}
                </div>
                <h3 className="text-xl font-playfair font-bold text-[#1A1A1A] mb-2">{s.title}</h3>
                <p className="text-copper text-sm font-medium tracking-wide mb-3">{s.headline}</p>
                <p className="text-stone text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRACK RECORD ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream-alt border-t border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-16">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">Track Record</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A]">
              A Record That Speaks for Itself
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6 md:gap-x-0 md:divide-x md:divide-warm-line">
            {whyStats.map((s, i) => (
              <div key={s.sub} className={`${i > 0 ? 'md:pl-8' : ''} border-t-2 border-copper pt-5`}>
                <div className="text-3xl sm:text-4xl font-bold font-playfair text-copper leading-none mb-2">{s.value}</div>
                <div className="text-[#1A1A1A] font-semibold text-xs mb-1 uppercase tracking-wide">{s.sub}</div>
                <div className="text-stone text-xs">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLARS ──────────────────────────────────────────────────────────── */}
      <section className="py-24 border-t border-warm-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-14">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">Principles</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A]">What Sets Me Apart</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {pillars.map((p) => (
              <div key={p.word} className="flex gap-5 items-start p-7 border border-warm-line hover:border-copper transition-colors">
                <div className="w-1 h-5 bg-copper flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#1A1A1A] font-semibold">{p.word}: </span>
                  <span className="text-stone text-sm">{p.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: 'linear-gradient(to bottom, #2C1810, #1C1007)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Ready to Start</span>
            <div className="w-14 h-px bg-copper" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-playfair text-cream leading-tight mb-5">
            Let&apos;s Talk About <span className="italic">Your Goals</span>
          </h2>
          <p className="text-cream/50 text-lg mb-12">
            Free consultation. No pressure. Just expert guidance across Greater Detroit.
            <br />
            <span className="text-cream/30 text-sm">免费咨询，专业建议，轻松无压力。</span>
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact"
              className="px-8 py-4 bg-copper hover:bg-copper/90 text-white font-semibold tracking-widest uppercase transition-colors">
              Get in Touch
            </Link>
            <a href="/brochure.pdf" download
              className="px-8 py-4 border border-cream/20 hover:border-copper text-cream/70 hover:text-copper font-medium tracking-widest uppercase transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Brochure
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
