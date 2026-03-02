'use client'

// ContactForm — Client Component
//
// State machine (think of it like a finite state machine in embedded firmware):
//
//   ┌──────┐  submit   ┌─────────┐  200 OK  ┌─────────┐
//   │ IDLE │ ────────► │ LOADING │ ────────► │ SUCCESS │
//   └──────┘           └─────────┘           └─────────┘
//      ▲                    │ error                │ "send another"
//      └────────────────────▼──────────────────────┘
//                        ERROR

import { useState } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Status = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  name:        string
  email:       string
  phone:       string
  wechatId:    string
  inquiryType: string
  homeAddress: string
  message:     string
}

interface FormErrors {
  name?:        string
  email?:       string
  phone?:       string
  inquiryType?: string
  homeAddress?: string
  message?:     string
}

const INITIAL_FORM: FormData = {
  name:        '',
  email:       '',
  phone:       '',
  wechatId:    '',
  inquiryType: '',
  homeAddress: '',
  message:     '',
}

const INQUIRY_OPTIONS = [
  { value: 'buy',     label: 'Buy a Home'       },
  { value: 'sell',    label: 'Sell a Home'       },
  { value: 'rent',    label: 'Rent a Property'   },
  { value: 'general', label: 'General Question'  },
]

// Inquiry types that require a home address
const NEEDS_ADDRESS = ['sell', 'rent']

// ─── Validation ───────────────────────────────────────────────────────────────

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim())    errors.name = 'Name is required'
  if (!data.email.trim())   errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
                            errors.email = 'Enter a valid email address'
  if (!data.phone.trim())   errors.phone = 'Phone number is required'
  if (!data.inquiryType)    errors.inquiryType = 'Please select an inquiry type'
  if (NEEDS_ADDRESS.includes(data.inquiryType) && !data.homeAddress.trim())
                            errors.homeAddress = 'Home address is required for this inquiry'
  if (!data.message.trim()) errors.message = 'Message is required'
  else if (data.message.trim().length < 10)
                            errors.message = 'Message must be at least 10 characters'
  return errors
}

// ─── Shared input className ───────────────────────────────────────────────────

const inputClass =
  'w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-white ' +
  'placeholder:text-slate-500 focus:outline-none focus:border-blue-500 ' +
  'focus:ring-1 focus:ring-blue-500 transition-colors text-sm'

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactForm() {
  const [form,     setForm]     = useState<FormData>(INITIAL_FORM)
  const [errors,   setErrors]   = useState<FormErrors>({})
  const [status,   setStatus]   = useState<Status>('idle')
  const [apiError, setApiError] = useState('')

  const needsAddress = NEEDS_ADDRESS.includes(form.inquiryType)

  // Update a single field — like writing to a register
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear error on change (immediate feedback)
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Client-side validation gate
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    setApiError('')

    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error ?? 'Unknown error')

      setStatus('success')
      setForm(INITIAL_FORM)

    } catch (err) {
      setStatus('error')
      setApiError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  // ── Success state ──────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <div className="bg-slate-800/50 border border-white/10 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <div className="text-green-400 text-xs font-mono tracking-widest uppercase mb-3">
          {'// message_sent'}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Message Received!</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          Thanks for reaching out. Luyao will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-blue-400 hover:text-blue-300 text-sm font-mono transition-colors"
        >
          → send another message
        </button>
      </div>
    )
  }

  // ── Form state (idle / loading / error) ────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="bg-slate-800/50 border border-white/10 rounded-2xl p-8 space-y-6">

        {/* Terminal chrome */}
        <div className="flex items-center gap-3 pb-4 border-b border-white/[0.07]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
          <span className="text-slate-500 text-xs font-mono">contact.send_message()</span>
        </div>

        {/* Name */}
        <div>
          <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
            name <span className="text-blue-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${inputClass} ${errors.name ? 'border-red-500/60' : ''}`}
          />
          {errors.name && (
            <p className="mt-1.5 text-red-400 text-xs font-mono">{`// ${errors.name}`}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
            email <span className="text-blue-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={`${inputClass} ${errors.email ? 'border-red-500/60' : ''}`}
          />
          {errors.email && (
            <p className="mt-1.5 text-red-400 text-xs font-mono">{`// ${errors.email}`}</p>
          )}
        </div>

        {/* Phone + WeChat — side by side on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Phone */}
          <div>
            <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
              phone <span className="text-blue-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="(734) 000-0000"
              className={`${inputClass} ${errors.phone ? 'border-red-500/60' : ''}`}
            />
            {errors.phone && (
              <p className="mt-1.5 text-red-400 text-xs font-mono">{`// ${errors.phone}`}</p>
            )}
          </div>

          {/* WeChat ID */}
          <div>
            <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
              wechat_id <span className="text-slate-600 normal-case font-sans">(optional)</span>
            </label>
            <input
              type="text"
              name="wechatId"
              value={form.wechatId}
              onChange={handleChange}
              placeholder="Your WeChat ID"
              className={inputClass}
            />
          </div>

        </div>

        {/* Inquiry type */}
        <div>
          <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
            inquiry_type <span className="text-blue-500">*</span>
          </label>
          <select
            name="inquiryType"
            value={form.inquiryType}
            onChange={handleChange}
            className={`${inputClass} ${errors.inquiryType ? 'border-red-500/60' : ''} cursor-pointer`}
          >
            <option value="" disabled>Select an option...</option>
            {INQUIRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {errors.inquiryType && (
            <p className="mt-1.5 text-red-400 text-xs font-mono">{`// ${errors.inquiryType}`}</p>
          )}
        </div>

        {/* Home address — only shown for sell / rent */}
        {needsAddress && (
          <div>
            <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
              property_address <span className="text-blue-500">*</span>
            </label>
            <input
              type="text"
              name="homeAddress"
              value={form.homeAddress}
              onChange={handleChange}
              placeholder="123 Main St, Novi, MI 48374"
              className={`${inputClass} ${errors.homeAddress ? 'border-red-500/60' : ''}`}
            />
            {errors.homeAddress && (
              <p className="mt-1.5 text-red-400 text-xs font-mono">{`// ${errors.homeAddress}`}</p>
            )}
          </div>
        )}

        {/* Message */}
        <div>
          <label className="block text-slate-400 text-xs font-mono uppercase tracking-widest mb-2">
            message <span className="text-blue-500">*</span>
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            placeholder="Tell me about your real estate goals..."
            className={`${inputClass} resize-none ${errors.message ? 'border-red-500/60' : ''}`}
          />
          {errors.message && (
            <p className="mt-1.5 text-red-400 text-xs font-mono">{`// ${errors.message}`}</p>
          )}
        </div>

        {/* API error */}
        {status === 'error' && (
          <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
            <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <p className="text-red-400 text-xs font-mono">{apiError || 'Failed to send. Please try again.'}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {status === 'loading' ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </>
          ) : (
            'Send Message →'
          )}
        </button>

      </div>
    </form>
  )
}
