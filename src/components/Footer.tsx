// Footer is a Server Component — static content, no interactivity needed.

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">LJ</span>
              </div>
              <span className="font-bold text-white text-lg">Luyao Jiang</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Serving Novi, Troy, and Oakland County with expert real estate
              guidance. Your home journey starts here.
            </p>
            {/* Required Michigan real estate disclosures */}
            <div className="mt-5 text-xs text-slate-500 space-y-1 border-t border-slate-800 pt-4">
              <p>License #6501419911 · Michigan Salesperson</p>
              <p>Brokerage: EXP Realty LLC</p>
              <p>Member: NAR · North Oakland County Board of Realtors</p>
            </div>
          </div>

          {/* Quick links column */}
          <div>
            <h3 className="text-white font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="https://www.zillow.com/profile/luyaoj" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Browse Listings
                </a>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Luyao
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-white font-semibold mb-5">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-0.5 flex-shrink-0">📍</span>
                <span>
                  39555 Orchard Hill Pl, Ste 600<br />
                  Novi, MI 48375
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-0.5 flex-shrink-0">🏢</span>
                <span>EXP Realty LLC</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-3">
          <p>© {new Date().getFullYear()} Luyao Jiang. All rights reserved.</p>
          <p>Equal Housing Opportunity · Information deemed reliable but not guaranteed.</p>
        </div>
      </div>
    </footer>
  )
}
