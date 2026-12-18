import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-warm-dark text-cream/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 border border-copper/50 flex items-center justify-center flex-shrink-0">
                <span className="text-copper font-bold text-sm font-playfair">LJ</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-cream leading-tight tracking-wide">Luyao Jiang</p>
                <p className="text-xs text-copper/70 tracking-widest uppercase leading-tight">EXP Realty LLC</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-6">
              Premier real estate guidance across Greater Detroit — Oakland County, Wayne County,
              Macomb County, Washtenaw County, and beyond.
            </p>
            <div className="text-xs space-y-1 border-t border-cream/10 pt-5">
              <p>License #6501419911 · Michigan Salesperson</p>
              <p>Brokerage: EXP Realty LLC</p>
              <p>Member: NAR · North Oakland County Board of Realtors</p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-cream text-xs font-semibold tracking-[0.2em] uppercase mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', href: '/', external: false },
                { label: 'Browse Listings', href: 'https://www.zillow.com/profile/luyaoj', external: true },
                { label: 'Services', href: '/services', external: false },
                { label: 'City Guides', href: '/areas', external: false },
                { label: 'About Luyao', href: '/about', external: false },
                { label: 'Contact', href: '/contact', external: false },
                { label: '★ Leave a Google Review', href: 'https://g.page/r/CR5LBkomIZRIEAI/review', external: true },
              ].map((link) =>
                link.external ? (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer"
                      className="hover:text-copper transition-colors">
                      {link.label}
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-copper transition-colors">
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="text-cream text-xs font-semibold tracking-[0.2em] uppercase mb-6">Coverage</h3>
            <ul className="space-y-2 text-sm">
              {[
                'Oakland County — Birmingham, Troy, Novi, Bloomfield Hills',
                'Wayne County — Grosse Pointe, Detroit, Livonia, Canton',
                'Macomb County — Sterling Heights, Shelby Township',
                'Washtenaw County — Ann Arbor, Saline',
              ].map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <div className="w-1 h-1 rounded-full bg-copper/50 flex-shrink-0 mt-1.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-cream/10 text-xs flex flex-col sm:flex-row justify-between gap-3">
          <p>© {new Date().getFullYear()} Luyao Jiang. All rights reserved.</p>
          <p>Equal Housing Opportunity · Information deemed reliable but not guaranteed.</p>
        </div>
      </div>
    </footer>
  )
}
