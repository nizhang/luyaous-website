import Link from 'next/link'
import Image from 'next/image'
import CountUp from '@/components/CountUp'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import profileImg from '@/img/profile.jpg'
import heroImg from '@/img/hero.jpg'

// ─── Static data ─────────────────────────────────────────────────────────────

const stats = [
  { label: 'Metro Ranking',   end: 5,   prefix: 'Top ', suffix: '%',  sub: 'Hour Magazine All-Star · Metro Detroit'    },
  { label: 'Families Served', end: 146, prefix: '',     suffix: '+',  sub: 'Families Served with Excellence'           },
  { label: 'Sales Volume',    end: 80,  prefix: '$',    suffix: 'M+', sub: 'Total Lifetime Sales Volume'               },
  { label: 'Recognition',     end: 100, prefix: 'Top ', suffix: '',   sub: 'Among 17,000 Greater Detroit Agents'       },
]

const marketData = [
  { label: 'Median Sale Price',  end: 395,  prefix: '$', suffix: 'K',    bar: 55 },
  { label: 'Active Listings',    end: 8500, prefix: '',  suffix: '+',    bar: 70 },
  { label: 'Avg Days on Market', end: 28,   prefix: '',  suffix: ' days', bar: 35 },
  { label: 'Sale-to-List Ratio', end: 100,  prefix: '',  suffix: '%',     bar: 90 },
]

const serviceAreas = [
  {
    county: 'Oakland County',
    highlight: 'Premier Communities',
    cities: ['Birmingham', 'Bloomfield Hills', 'Troy', 'Novi', 'West Bloomfield', 'Royal Oak', 'Northville', 'Clarkston'],
  },
  {
    county: 'Wayne County',
    highlight: 'Urban & Established',
    cities: ['Grosse Pointe', 'Detroit', 'Livonia', 'Canton', 'Plymouth', 'Dearborn'],
  },
  {
    county: 'Macomb County',
    highlight: 'Growing Communities',
    cities: ['Sterling Heights', 'Shelby Township', 'Clinton Township', 'St. Clair Shores'],
  },
  {
    county: 'Washtenaw County',
    highlight: 'University Town & Beyond',
    cities: ['Ann Arbor', 'Saline', 'Ypsilanti'],
  },
]

const credentials = ['NAR Member', 'EXP Realty', 'Real Estate All Stars 2024', 'Metro Detroit Specialist']

const videos = [
  { id: 'dG_nIIOiHxo', title: 'Oakland County Real Estate — Expert Tips & Market Insights' },
  { id: 'loekQI4k9p0', title: 'Real Estate Video 2' },
  { id: 'YmtwSnSAcEs', title: 'Real Estate Video 3' },
  { id: 'VkmCSWL6U40', title: 'Real Estate Video 4' },
  { id: '_ba4aA2fQD8', title: 'Real Estate Video 5' },
  { id: 'jlQzfNT4VQU', title: 'Real Estate Video 6' },
]

// ─── SEO ─────────────────────────────────────────────────────────────────────

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Luyao Jiang',
  url: 'https://luyaous.com',
  image: 'https://luyaous.com/opengraph-image.jpg',
  knowsLanguage: ['en', 'zh'],
  description:
    'Top 5% Metro Detroit real estate agent. Serving Oakland County, Wayne County, Macomb County, Washtenaw County, and all of Greater Detroit.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Novi',
    addressRegion: 'MI',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Oakland County',   containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'AdministrativeArea', name: 'Wayne County',     containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'AdministrativeArea', name: 'Macomb County',    containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'AdministrativeArea', name: 'Washtenaw County', containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Birmingham',    containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Bloomfield Hills', containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Troy',          containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Novi',          containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Northville',    containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Royal Oak',     containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'West Bloomfield', containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Grosse Pointe', containedInPlace: { '@type': 'State', name: 'Michigan' } },
    { '@type': 'City', name: 'Ann Arbor',     containedInPlace: { '@type': 'State', name: 'Michigan' } },
  ],
  sameAs: [
    'https://www.youtube.com/@Luyaorealestatemi',
    'https://www.zillow.com/profile/luyaoj',
    'https://www.google.com/search?kgmid=/g/11z1xw8kxt',   // Google Business Profile
  ],
  memberOf: { '@type': 'Organization', name: 'EXP Realty LLC' },
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── HERO ─────────────────────────────────────────────────────────────
          Full-screen dark warm gradient — replace the inner div with an
          <Image fill className="object-cover" /> + overlay div once you have
          a property photo.                                                   */}
      <section className="relative min-h-screen flex items-end overflow-hidden">

        {/* Hero photo */}
        <Image
          src={heroImg}
          alt="Luxury home in Greater Detroit"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Dark overlay — makes text readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1007]/90 via-[#1C1007]/65 to-[#1C1007]/30" />

        {/* Gradient fade at bottom for smooth section transition */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#2C1810] to-transparent pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 pt-32">

          {/* Location label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Greater Detroit · Metro Michigan</span>
          </div>

          {/* Headline */}
          <h1 className="font-playfair text-cream leading-[0.92] tracking-tight mb-8">
            <span className="block text-5xl sm:text-6xl lg:text-7xl font-normal">Your</span>
            <span className="block text-6xl sm:text-7xl lg:text-8xl italic text-copper">Dream Home</span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl font-normal">Awaits.</span>
          </h1>

          <p className="text-cream/60 text-lg max-w-lg mb-3 leading-relaxed">
            White-glove real estate guidance across the entire Metro Detroit area —
            from Birmingham to Grosse Pointe, Novi to Ann Arbor.
          </p>
          <p className="text-cream/35 text-sm mb-12">
            专业服务整个大底特律地区华人买房卖房
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3.5 bg-copper hover:bg-copper/90 text-white text-sm font-semibold tracking-widest uppercase transition-colors">
              Browse Listings
            </a>
            <Link href="/contact"
              className="px-8 py-3.5 border border-cream/25 hover:border-copper text-cream/80 hover:text-copper text-sm font-medium tracking-widest uppercase transition-colors">
              Free Consult
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-cream/30">
          <span className="text-[10px] tracking-[0.3em] uppercase" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────────────
          Cream background — editorial divider-top style stats             */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center gap-4 mb-16">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">By The Numbers</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 md:gap-x-0 md:divide-x md:divide-warm-line">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`${i > 0 ? 'md:pl-10' : ''} border-t-2 border-copper pt-6`}>
                <div className="text-5xl sm:text-6xl font-bold font-playfair text-copper leading-none mb-3">
                  <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-[#1A1A1A] font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-stone text-xs leading-relaxed">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Profile photo */}
            <div>
              <div className="relative aspect-[3/4] max-w-sm rounded-sm overflow-hidden shadow-2xl">
                <Image
                  src={profileImg}
                  alt="Luyao Jiang — Greater Detroit Real Estate Expert"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 384px, 50vw"
                />
              </div>
            </div>

            {/* Text */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-px bg-copper" />
                <span className="text-copper text-xs tracking-[0.3em] uppercase">About Luyao</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A] leading-tight mb-6">
                Greater Detroit&apos;s<br />
                <span className="italic text-copper">Trusted Expert</span>
              </h2>
              <p className="text-stone leading-relaxed mb-4">
                Luyao Jiang is a top-producing real estate agent with EXP Realty LLC, serving
                clients across the entire Metro Detroit area. Recognized as a Top 5% Metro Detroit
                agent and Top 500 Real Producer in Oakland County, Luyao delivers exceptional
                results at every price point.
              </p>
              <p className="text-stone leading-relaxed mb-10">
                Whether you&apos;re buying your first home in Novi, upgrading to a Birmingham
                estate, or selling for maximum value in Grosse Pointe — Luyao&apos;s deep local
                knowledge and comprehensive contractor network ensures a seamless experience.
              </p>

              <div className="flex flex-wrap gap-2 mb-10">
                {credentials.map((badge) => (
                  <span key={badge} className="px-3 py-1.5 border border-warm-line text-stone text-xs tracking-wide">
                    {badge}
                  </span>
                ))}
              </div>

              <Link href="/about"
                className="inline-flex items-center gap-3 text-[#1A1A1A] hover:text-copper font-medium text-sm tracking-widest uppercase transition-colors group">
                <span>Learn More</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── MARKET PULSE ─────────────────────────────────────────────────────
          Dark warm section for visual contrast                             */}
      <section className="py-24" style={{ background: 'linear-gradient(160deg, #1C1007 0%, #2C1810 60%, #3D2B1F 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left: data */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-px bg-copper" />
                <span className="text-copper text-xs tracking-[0.3em] uppercase">Market Insights</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-playfair text-cream leading-tight mb-3">
                Metro Detroit<br /><span className="italic">Market Pulse</span>
              </h2>
              <p className="text-cream/40 text-xs tracking-widest uppercase mb-12">Updated Jun 2026 · Realcomp MLS</p>

              <div className="space-y-8">
                {marketData.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-cream/60 text-sm">{item.label}</span>
                      <span className="text-cream font-playfair font-bold text-sm">
                        <CountUp end={item.end} prefix={item.prefix} suffix={item.suffix} />
                      </span>
                    </div>
                    <div className="h-px bg-cream/10">
                      <div className="h-full bg-copper transition-all" style={{ width: `${item.bar}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: summary card */}
            <div className="border border-cream/10 p-10">
              <div className="text-copper text-xs tracking-[0.3em] uppercase mb-8">Market Summary</div>
              <div className="text-6xl font-playfair text-cream mb-1">Seller&apos;s</div>
              <div className="text-copper text-sm tracking-[0.2em] uppercase mb-8">Market</div>
              <p className="text-cream/50 text-sm leading-relaxed mb-10">
                Metro Detroit home prices continue to climb with limited inventory across all
                counties. Well-priced homes are still commanding multiple offers. A strong
                time to list — and to move decisively as a buyer.
              </p>
              <Link href="/contact"
                className="inline-flex items-center gap-3 text-copper hover:text-copper/70 text-sm tracking-widest uppercase transition-colors group">
                <span>Discuss Your Strategy</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICE AREAS ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-14">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">Coverage</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-playfair text-[#1A1A1A]">
              All of Greater Detroit
            </h2>
            <p className="text-stone mt-3 max-w-2xl">
              From Oakland County&apos;s premier communities to Ann Arbor — comprehensive
              coverage across the entire Metro Detroit region.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceAreas.map((area) => (
              <div key={area.county} className="border-t-2 border-copper pt-6">
                <h3 className="font-playfair text-lg font-bold text-[#1A1A1A] mb-1">{area.county}</h3>
                <p className="text-copper text-xs tracking-[0.2em] uppercase mb-5">{area.highlight}</p>
                <ul className="space-y-2">
                  {area.cities.map((city) => (
                    <li key={city} className="text-stone text-sm flex items-center gap-2.5">
                      <div className="w-1 h-1 rounded-full bg-warm-line flex-shrink-0" />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOUTUBE VIDEOS ────────────────────────────────────────────────── */}
      <section className="py-24 bg-cream-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-12">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-px bg-copper" />
              <span className="text-copper text-xs tracking-[0.3em] uppercase">Featured Videos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-playfair text-[#1A1A1A]">Real Estate Insights</h2>
            <p className="text-stone text-sm mt-3 max-w-xl">
              Market updates, buyer & seller tips, and local insights — straight from Luyao.
            </p>
          </div>

          <div className={`grid gap-6 ${videos.length <= 2 ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {videos.map((v) => (
              <YouTubeEmbed key={v.id} videoId={v.id} title={v.title} />
            ))}
          </div>

          <div className="mt-10">
            <a href="https://www.youtube.com/@Luyaorealestatemi/videos" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-stone hover:text-copper text-sm tracking-widest uppercase transition-colors group">
              <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>More on YouTube</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: 'linear-gradient(to bottom, #2C1810, #1C1007)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Get Started</span>
            <div className="w-14 h-px bg-copper" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-playfair text-cream leading-tight mb-6">
            What&apos;s Your<br /><span className="italic">Home Worth?</span>
          </h2>
          <p className="text-cream/50 text-lg mb-12 max-w-xl mx-auto">
            Free home valuation by an expert who knows every corner of Metro Detroit.
            Know your number before you list.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="px-8 py-4 bg-copper hover:bg-copper/90 text-white font-semibold tracking-widest uppercase transition-colors">
              Free Valuation
            </Link>
            <Link href="/contact"
              className="px-8 py-4 border border-cream/20 hover:border-copper text-cream/70 hover:text-copper font-medium tracking-widest uppercase transition-colors">
              Send a Message
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
