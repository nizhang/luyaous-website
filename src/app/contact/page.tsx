// Contact page — Server Component (shell)
// Only ContactForm is a Client Component — everything else renders on the server.

import type { Metadata } from 'next'
import ContactForm from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact — Free Home Valuation & Consultation',
  description:
    'Get in touch with Luyao Jiang, Oakland County real estate expert. Free home valuations, buying and selling consultations for Novi, Troy, and surrounding areas.',
  openGraph: {
    title: 'Contact Luyao Jiang — Free Home Valuation & Consultation',
    description:
      'Reach Oakland County real estate expert Luyao Jiang. Free valuations and buying/selling consultations for Novi, Troy, and surrounding areas.',
    url: 'https://luyaous.com/contact',
  },
  alternates: {
    canonical: 'https://luyaous.com/contact',
  },
}

const steps = [
  { step: '01', label: 'Form received',         detail: 'Instantly delivered to Luyao\'s inbox'  },
  { step: '02', label: 'Response within 24h',   detail: 'Usually much faster during business hours' },
  { step: '03', label: 'Schedule a consult',    detail: 'Free, no-obligation conversation'          },
]

const inquiryTypes = [
  { icon: '🏠', label: 'Buy a Home'        },
  { icon: '📈', label: 'Sell a Home'       },
  { icon: '🔑', label: 'Rent a Property'   },
  { icon: '💬', label: 'General Question'  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950">

      {/* ── HERO HEADER ────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-300 text-xs font-mono tracking-widest uppercase">
              Open to new clients
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            Let&apos;s{' '}
            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Whether you&apos;re buying, selling, or just exploring — reach out and
            Luyao will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ───────────────────────────────────────────────────── */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr,520px] gap-12 items-start">

            {/* ── Left: Info column ── */}
            <div className="space-y-10">

              {/* Inquiry types */}
              <div>
                <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-5">
                  {'// inquiry_types'}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {inquiryTypes.map((item) => (
                    <div
                      key={item.label}
                      className="bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 flex items-center gap-3"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-slate-300 text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What happens next */}
              <div>
                <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-5">
                  {'// what_happens_next'}
                </p>
                <div className="space-y-5">
                  {steps.map((s) => (
                    <div key={s.step} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-blue-400 text-xs font-mono font-bold">{s.step}</span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">{s.label}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{s.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>


            </div>

            {/* ── Right: Contact form ── */}
            <div className="lg:sticky lg:top-24">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}
