// Services page — Server Component
// Content sourced from Luyao's printed brochure / flyer.

import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services — Seller Strategy, Buyer Advocacy & Expert Negotiation',
  description:
    'Full-service real estate representation in Oakland County. Seller strategy, buyer advocacy, expert negotiation, and seamless execution — by Luyao Jiang, EXP Realty.',
  openGraph: {
    title: 'Services — Luyao Jiang Real Estate',
    description:
      'Seller strategy, buyer advocacy, expert negotiation, and seamless execution across Oakland County, Michigan.',
    url: 'https://luyaous.com/services',
  },
  alternates: { canonical: 'https://luyaous.com/services' },
}

// ─── Static data ───────────────────────────────────────────────────────────────

const services = [
  {
    label: '// seller_strategy',
    chinese: '卖方策略',
    title: 'Seller Strategy',
    headline: 'Maximize Property Value.',
    body: 'Data-driven pricing and premium marketing to sell your home for the highest possible price.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    label: '// expert_negotiation',
    chinese: '硬核谈判',
    title: 'Expert Negotiation',
    headline: 'Results-Driven Advocacy.',
    body: 'Negotiate the best terms and prices for your interest — with data, strategy, and experience on your side.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
  {
    label: '// buyer_advocacy',
    chinese: '买方代表',
    title: 'Buyer Advocacy',
    headline: 'Targeted Home Search.',
    body: 'Deep local insights to find and secure your perfect home or investment in any market condition.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    label: '// seamless_execution',
    chinese: '无忧成交',
    title: 'Seamless Execution',
    headline: 'End-to-End Support.',
    body: 'A full-service network of lenders and inspectors to ensure a smooth, stress-free close.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

const whyStats = [
  { value: 'Top 100', sub: 'Oakland County', detail: 'Out of 17,000 agents' },
  { value: 'Top 5%',  sub: 'Metro Detroit',  detail: 'Hour Magazine All-Star' },
  { value: '146+',   sub: 'Families Served', detail: 'With excellence' },
  { value: '$80M+',  sub: 'Sales Volume',    detail: 'Total lifetime' },
  { value: '45+',    sub: 'Five-Star Reviews', detail: 'Verified online' },
]

const pillars = [
  { word: 'Versatile',   desc: 'Primary homes or rentals, across all price ranges.' },
  { word: 'Expertise',   desc: 'Empowering you with knowledge from start to finish.' },
  { word: 'Network',     desc: 'Access to a proven team of lenders and contractors.' },
  { word: 'Commitment',  desc: 'Dedicated to your long-term real estate success.' },
]

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-950">

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-slate-950">

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-300 text-xs font-mono tracking-widest uppercase">
              // services.overview
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold leading-tight tracking-tight mb-6">
            <span className="text-white">Luyao Jiang</span>
            {'  '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              路遥
            </span>
          </h1>

          <p className="text-slate-300 text-xl mb-3">Your Michigan Real Estate Expert.</p>
          <p className="text-slate-500 text-base mb-10">
            Data-Driven. Client-Focused. 专业服务密歇根华人买房卖房.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors"
            >
              Free Consultation
            </Link>
            <a
              href="/brochure.pdf"
              download
              className="px-6 py-3 bg-white/[0.08] hover:bg-white/[0.14] text-slate-300 font-medium rounded-xl border border-white/10 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Brochure
            </a>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-mono tracking-widest uppercase">
              {'// our.services'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
              Full-Service Representation
            </h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">
              Whether buying or selling, you get expert strategy, local knowledge, and relentless advocacy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="relative group rounded-2xl p-px bg-gradient-to-b from-blue-500/20 to-transparent hover:from-blue-400/35 transition-all duration-300"
              >
                <div className="rounded-2xl bg-slate-900 p-8 h-full hover:bg-slate-800/80 transition-colors duration-300">

                  {/* Label row */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-slate-500 text-xs font-mono group-hover:text-blue-400/70 transition-colors">
                      {s.label}
                    </span>
                    <span className="text-slate-600 text-xs font-mono">{s.chinese}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-600/20 transition-colors">
                    {s.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-blue-300 text-sm font-medium mb-3">{s.headline}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ME ────────────────────────────────────────────────────── */}
      <section className="relative py-24 bg-slate-900 border-t border-white/[0.05] overflow-hidden">

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-400 text-xs font-mono tracking-widest uppercase">
              {'// why.choose.me'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
              A Track Record That Speaks for Itself
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {whyStats.map((s) => (
              <div
                key={s.sub}
                className="relative group rounded-2xl p-px bg-gradient-to-b from-blue-500/20 to-transparent hover:from-blue-400/40 transition-all duration-300"
              >
                <div className="rounded-2xl bg-slate-950 p-6 h-full text-center hover:bg-slate-900 transition-colors duration-300">
                  <div className="text-3xl sm:text-4xl font-bold font-mono bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent leading-none mb-2">
                    {s.value}
                  </div>
                  <div className="text-white text-xs font-semibold mb-1">{s.sub}</div>
                  <div className="text-slate-500 text-xs">{s.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLARS ──────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-950 border-t border-white/[0.05]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-14">
            <span className="text-blue-400 text-xs font-mono tracking-widest uppercase">
              {'// agent.principles'}
            </span>
            <h2 className="text-3xl font-bold text-white mt-4">What Sets Me Apart</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {pillars.map((p) => (
              <div key={p.word} className="flex gap-4 items-start p-6 rounded-2xl bg-slate-900 border border-white/[0.06] hover:border-blue-500/20 transition-colors">
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                <div>
                  <span className="text-white font-semibold">{p.word}: </span>
                  <span className="text-slate-400 text-sm">{p.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-blue-950/40 border-t border-white/[0.05]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-400 text-xs font-mono tracking-widest uppercase">
            {'// ready.to.start'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            Let&apos;s Talk About Your Goals
          </h2>
          <p className="text-slate-400 mb-8">
            Free consultation. No pressure. Just expert guidance.
            <br />
            <span className="text-slate-500 text-sm">免费咨询，专业建议，轻松无压力。</span>
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href="/brochure.pdf"
              download
              className="px-8 py-3.5 bg-white/[0.08] hover:bg-white/[0.14] text-slate-300 font-medium rounded-xl border border-white/10 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Brochure
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
