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
  title: 'About — Greater Detroit Real Estate Expert',
  description:
    'Top 5% Metro Detroit real estate agent. Luyao Jiang serves buyers and sellers across Oakland County, Wayne County, Macomb County, and all of Greater Detroit.',
  openGraph: {
    title: 'About Luyao Jiang — Greater Detroit Real Estate Expert',
    description:
      'Top 5% Metro Detroit real estate agent serving all of Greater Detroit with a data-driven, client-first approach.',
    url: 'https://luyaous.com/about',
    images: ['/opengraph-image.jpg'],
  },
  alternates: { canonical: 'https://luyaous.com/about' },
}

// ─── Static data ──────────────────────────────────────────────────────────────

const achievements = [
  { value: 'Top 5%',  label: 'Metro Detroit',  sub: 'All Star Agent'                },
  { value: 'Rank 1',  label: 'eXp Michigan',   sub: 'May 2024 · Residential Agents' },
  { value: '30+',     label: 'Transactions',   sub: 'In a single year'              },
  { value: 'Top 100', label: 'Oakland County', sub: 'Among 17,000 Agents'           },
]

const approach = [
  {
    num: '01',
    title: 'Data-Driven Strategy',
    body: 'Every pricing decision, offer, and negotiation is backed by real market data — not guesswork. Luyao analyzes comparable sales, days on market, and micro-trends across all Metro Detroit counties.',
  },
  {
    num: '02',
    title: 'Full-Service Network',
    body: 'Access to a pre-vetted team of mortgage lenders, home inspectors, insurance agents, and contractors — covering everything from routine fixes and HVAC to full home remodels. Every professional is trusted and vetted.',
  },
  {
    num: '03',
    title: 'Deep Local Knowledge',
    body: 'Years of experience across Oakland, Wayne, Macomb, and Washtenaw counties means Luyao knows which streets, school districts, and developments matter most to buyers and sellers.',
  },
  {
    num: '04',
    title: 'Client-First Always',
    body: "Your goals, your timeline, your outcome. Whether you're a first-time buyer in Sterling Heights or a seller in Birmingham, Luyao's approach is built entirely around what matters most to you.",
  },
]

const credentials = [
  'NAR Member',
  'EXP Realty LLC',
  'Real Estate All Stars 2024',
  'North Oakland County Board of Realtors',
]

const serviceAreas = [
  { county: 'Oakland County',   cities: ['Birmingham', 'Bloomfield Hills', 'Troy', 'Novi', 'West Bloomfield', 'Royal Oak', 'Northville', 'Clarkston'] },
  { county: 'Wayne County',     cities: ['Grosse Pointe', 'Detroit', 'Livonia', 'Canton', 'Plymouth', 'Dearborn'] },
  { county: 'Macomb County',    cities: ['Sterling Heights', 'Shelby Township', 'Clinton Township', 'St. Clair Shores'] },
  { county: 'Washtenaw County', cities: ['Ann Arbor', 'Saline', 'Ypsilanti'] },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream">

      {/* ── HERO HEADER ─────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-cream-alt border-b border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Greater Detroit Real Estate Expert</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-playfair text-[#1A1A1A] leading-tight">
            About <span className="italic text-copper">Luyao Jiang</span>
          </h1>
          <p className="text-stone text-lg max-w-2xl mt-5">
            Top-producing agent serving buyers and sellers across the entire Metro Detroit
            area with precision, expertise, and unwavering commitment.
          </p>
        </div>
      </section>

      {/* ── BIO SECTION ─────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">

            {/* English */}
            <div>
              <div className="flex items-center gap-4 mb-7">
                <div className="w-14 h-px bg-copper" />
                <span className="text-copper text-xs tracking-[0.3em] uppercase">Biography</span>
              </div>
              <div className="space-y-5 text-stone leading-relaxed text-base">
                <p>
                  Luyao Jiang is a top-performing real estate agent serving the entire Greater
                  Detroit area with EXP Realty LLC — from Oakland County&apos;s premier communities
                  to Grosse Pointe, Livonia, Ann Arbor, and beyond. Recognized as a{' '}
                  <span className="text-[#1A1A1A] font-semibold">Top 5% Metro Detroit All Star Agent</span>{' '}
                  and{' '}
                  <span className="text-[#1A1A1A] font-semibold">Top 500 Real Producer in Oakland County</span>,
                  Luyao has built a reputation for delivering exceptional results across all price
                  ranges and property types.
                </p>
                <p>
                  With over 30 transactions closed in a single year and recognition in the{' '}
                  <span className="text-[#1A1A1A] font-semibold">Real Estate All Stars 2024</span>,
                  Luyao brings both the experience and the network to handle every aspect of your
                  transaction — from the first showing to the closing table.
                </p>
                <p>
                  What truly sets Luyao apart is a{' '}
                  <span className="text-[#1A1A1A] font-semibold">full contractor network</span>{' '}
                  available to every client — covering routine repairs, HVAC, home improvements,
                  kitchen and bathroom remodels, and everything in between. Whether you&apos;re a
                  buyer who needs work done before move-in, or a seller preparing your home to list,
                  Luyao connects you with trusted, pre-vetted professionals at every step.
                </p>
                <p>
                  Beyond residential transactions, Luyao also has deep experience in investment
                  real estate — managing a portfolio of rental properties across Metro Detroit.
                  This investor mindset means understanding a property&apos;s true value, not just
                  its listing price.
                </p>
              </div>
            </div>

            {/* Chinese */}
            <div>
              <div className="flex items-center gap-4 mb-7">
                <div className="w-14 h-px bg-copper" />
                <span className="text-copper text-xs tracking-[0.3em] uppercase">中文简介</span>
              </div>
              <div className="space-y-5 text-stone leading-relaxed text-base">
                <p>
                  Luyao 是 EXP Realty LLC 的房产经纪人，服务范围覆盖整个大底特律地区——从奥克兰县的高端社区，到 Grosse Pointe、Livonia、Ann Arbor 等各大区域。她先后获得{' '}
                  <span className="text-[#1A1A1A] font-semibold">大底特律前5%全明星经纪人</span>{' '}
                  和{' '}
                  <span className="text-[#1A1A1A] font-semibold">奥克兰县前500名优秀经纪人</span>{' '}
                  的认可，在不同价位和房产类型上都积累了丰富的成交经验。
                </p>
                <p>
                  Luyao 曾在单年内完成超过30笔交易，并入选{' '}
                  <span className="text-[#1A1A1A] font-semibold">2024年房地产全明星</span>。
                  她熟悉交易全流程，从带看到过户，每个环节都能给到专业的支持和建议。
                </p>
                <p>
                  Luyao 的一大优势是拥有{' '}
                  <span className="text-[#1A1A1A] font-semibold">完整的承包商资源网络</span>
                  ，涵盖日常维修、空调暖气、房屋翻新、厨卫改造等各类需求。不管是买房后需要装修，还是卖房前想提升房屋状态，她都可以帮你联系到靠谱的专业团队。
                </p>
                <p>
                  除了住宅买卖，Luyao 在投资房产方面也有实战经验，自己管理着分布在大底特律多个区域的出租物业。这让她在评估房产时更关注实际回报，而不只是看挂牌价格。
                </p>
              </div>
            </div>

          </div>

          {/* Credential badges */}
          <div className="flex flex-wrap gap-2 mb-10">
            {credentials.map((c) => (
              <span key={c} className="px-3 py-1.5 border border-warm-line text-stone text-xs tracking-wide">
                {c}
              </span>
            ))}
          </div>

          {/* Award badges */}
          <div className="flex flex-wrap items-center gap-5 mb-12">
            {[
              { src: badge6, alt: 'Hour Media Real Estate All-Star' },
              { src: badge4, alt: 'Top 100 Oakland County Real Producers 2024' },
              { src: badge2, alt: 'Top 300 Oakland County Real Producers 2026' },
              { src: badge5, alt: 'Top 500 Oakland County Real Producers 2023' },
              { src: badge3, alt: 'Top 500 Oakland County Real Producers 2022' },
              { src: badge1, alt: 'Oakland County Real Producers' },
            ].map((badge) => (
              <div key={badge.alt} className="bg-white rounded-sm p-2 shadow-sm border border-warm-line">
                <Image src={badge.src} alt={badge.alt} height={72} className="h-18 w-auto object-contain" />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact"
              className="px-7 py-3.5 bg-warm-dark hover:bg-[#1C1007] text-cream text-sm font-medium tracking-widest uppercase transition-colors">
              Work With Luyao →
            </Link>
            <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer"
              className="px-7 py-3.5 border border-warm-line hover:border-copper text-stone hover:text-copper text-sm font-medium tracking-widest uppercase transition-colors">
              Browse Listings
            </a>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ────────────────────────────────────────────────────── */}
      <section className="py-20 bg-cream-alt border-t border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-4 mb-14">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Achievements</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 md:gap-x-0 md:divide-x md:divide-warm-line">
            {achievements.map((a, i) => (
              <div key={a.label} className={`${i > 0 ? 'md:pl-10' : ''} border-t-2 border-copper pt-6`}>
                <div className="text-4xl sm:text-5xl font-bold font-playfair text-copper leading-none mb-2">{a.value}</div>
                <div className="text-[#1A1A1A] font-semibold text-sm mb-1">{a.label}</div>
                <div className="text-stone text-xs">{a.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MY APPROACH ─────────────────────────────────────────────────────── */}
      <section className="py-20 border-t border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">Approach</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-playfair text-[#1A1A1A]">How I Work</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {approach.map((item) => (
              <div key={item.title} className="border border-warm-line p-8 hover:border-copper transition-colors">
                <div className="text-4xl font-playfair font-bold text-copper/30 mb-5">{item.num}</div>
                <h3 className="text-[#1A1A1A] font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-stone text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREAS ───────────────────────────────────────────────────── */}
      <section className="py-20 border-t border-warm-line" style={{ background: 'linear-gradient(160deg, #2C1810, #1C1007)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-4 mb-14">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Coverage Areas</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {serviceAreas.map((area) => (
              <div key={area.county} className="border-t border-copper/40 pt-6">
                <h3 className="font-playfair text-lg font-bold text-cream mb-4">{area.county}</h3>
                <ul className="space-y-2.5">
                  {area.cities.map((city) => (
                    <li key={city} className="text-cream/50 text-sm flex items-center gap-2.5">
                      <div className="w-1 h-1 rounded-full bg-copper/50 flex-shrink-0" />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream-alt border-t border-warm-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Let&apos;s Connect</span>
            <div className="w-14 h-px bg-copper" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A] leading-tight mb-5">
            Let&apos;s Find Your <span className="italic text-copper">Next Home</span>
          </h2>
          <p className="text-stone text-lg mb-12 max-w-xl mx-auto">
            Buying, selling, or exploring the Metro Detroit market — reach out for a free,
            no-obligation conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="px-8 py-4 bg-warm-dark hover:bg-[#1C1007] text-cream font-semibold tracking-widest uppercase transition-colors">
              Get in Touch →
            </Link>
            <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 border border-warm-line hover:border-copper text-stone hover:text-copper font-medium tracking-widest uppercase transition-colors">
              Browse Listings
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
