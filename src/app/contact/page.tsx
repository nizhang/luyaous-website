import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact — Free Home Valuation & Consultation',
  description:
    'Get in touch with Luyao Jiang, Greater Detroit real estate expert. Free home valuations and consultations across Oakland County, Wayne County, Macomb County, and all of Metro Detroit.',
  openGraph: {
    title: 'Contact Luyao Jiang — Free Home Valuation & Consultation',
    description:
      'Reach Luyao Jiang, Greater Detroit real estate expert. Free valuations and buying/selling consultations across all of Metro Detroit.',
    url: 'https://luyaous.com/contact',
    images: ['/opengraph-image.jpg'],
  },
  alternates: { canonical: 'https://luyaous.com/contact' },
}

const steps = [
  { num: '01', label: 'Form received',       detail: 'Instantly delivered to Luyao\'s inbox'      },
  { num: '02', label: 'Response within 24h', detail: 'Usually much faster during business hours'   },
  { num: '03', label: 'Free consultation',   detail: 'No pressure. Just expert guidance.'          },
]

const inquiryTypes = [
  { label: 'Buy a Home'       },
  { label: 'Sell a Home'      },
  { label: 'Rent a Property'  },
  { label: 'General Question' },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-cream">

      {/* ── HERO HEADER ─────────────────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-cream-alt border-b border-warm-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Open to New Clients</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-playfair text-[#1A1A1A] leading-tight">
            Let&apos;s <span className="italic text-copper">Connect</span>
          </h1>
          <p className="text-stone text-lg max-w-xl mt-5">
            Whether you&apos;re buying, selling, or just exploring Greater Detroit —
            reach out and Luyao will respond within 24 hours.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,540px] gap-16 items-start">

            {/* ── Left: Info ── */}
            <div className="space-y-14">

              {/* Inquiry types */}
              <div>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-14 h-px bg-copper" />
                  <span className="text-copper text-xs tracking-[0.3em] uppercase">I Can Help With</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {inquiryTypes.map((item) => (
                    <div key={item.label}
                      className="border border-warm-line px-5 py-4 text-[#1A1A1A] text-sm font-medium tracking-wide hover:border-copper hover:text-copper transition-colors">
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* What happens next */}
              <div>
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-14 h-px bg-copper" />
                  <span className="text-copper text-xs tracking-[0.3em] uppercase">What Happens Next</span>
                </div>
                <div className="space-y-6">
                  {steps.map((s) => (
                    <div key={s.num} className="flex items-start gap-5">
                      <div className="text-copper font-playfair font-bold text-2xl leading-none flex-shrink-0 w-8">
                        {s.num}
                      </div>
                      <div className="pt-1">
                        <p className="text-[#1A1A1A] font-semibold text-sm mb-1">{s.label}</p>
                        <p className="text-stone text-sm">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location note */}
              <div className="border-t border-warm-line pt-10">
                <p className="text-stone text-sm leading-relaxed">
                  <span className="text-[#1A1A1A] font-semibold">Serving all of Greater Detroit</span> —
                  Oakland County, Wayne County, Macomb County, Washtenaw County, and surrounding areas.
                </p>
                <p className="text-stone/60 text-sm mt-2">
                  专业服务整个大底特律地区华人买房卖房
                </p>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div className="lg:sticky lg:top-24">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}
