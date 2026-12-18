'use client'

import { useRef, useState } from 'react'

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
  { value: 'buy',     label: 'Buy a Home'      },
  { value: 'sell',    label: 'Sell a Home'      },
  { value: 'rent',    label: 'Rent a Property'  },
  { value: 'general', label: 'General Question' },
]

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
                            errors.homeAddress = 'Property address is required'
  if (!data.message.trim()) errors.message = 'Message is required'
  else if (data.message.trim().length < 10)
                            errors.message = 'Message must be at least 10 characters'
  return errors
}

// ─── Shared input class ───────────────────────────────────────────────────────

const inputClass =
  'w-full bg-white border-b border-warm-line px-0 py-3.5 text-[#1A1A1A] ' +
  'placeholder:text-stone/40 focus:outline-none focus:border-copper ' +
  'transition-colors text-sm'

const labelClass = 'block text-stone text-xs tracking-[0.2em] uppercase mb-2'

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactForm() {
  const [form,     setForm]     = useState<FormData>(INITIAL_FORM)
  const [errors,   setErrors]   = useState<FormErrors>({})
  const [status,   setStatus]   = useState<Status>('idle')
  const [apiError, setApiError] = useState('')
  // Anti-spam: when the form was shown, and a hidden field only bots fill in
  const startedAt = useRef(Date.now())
  const honeypot  = useRef<HTMLInputElement>(null)

  const needsAddress = NEEDS_ADDRESS.includes(form.inquiryType)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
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
        body:    JSON.stringify({
          ...form,
          website:   honeypot.current?.value ?? '',
          startedAt: startedAt.current,
        }),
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

  // ── Success ────────────────────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <div className="bg-cream-alt border border-warm-line p-12 text-center">
        <div className="w-14 h-14 border border-copper/40 flex items-center justify-center mx-auto mb-6">
          <svg className="w-6 h-6 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="w-8 h-px bg-copper" />
          <span className="text-copper text-xs tracking-[0.2em] uppercase">Message Sent</span>
          <div className="w-8 h-px bg-copper" />
        </div>
        <h3 className="text-2xl font-playfair text-[#1A1A1A] mb-3">Thank You</h3>
        <p className="text-stone text-sm leading-relaxed mb-8">
          Luyao will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="text-copper hover:text-warm-dark text-sm tracking-widest uppercase transition-colors"
        >
          Send Another Message →
        </button>
      </div>
    )
  }

  // ── Form ───────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="bg-white border border-warm-line p-8 sm:p-10 space-y-8">

        {/* Form header */}
        <div className="border-b border-warm-line pb-6">
          <div className="flex items-center gap-4">
            <div className="w-8 h-px bg-copper" />
            <span className="text-copper text-xs tracking-[0.3em] uppercase">Send a Message</span>
          </div>
        </div>

        {/* Honeypot — invisible to humans, bots fill it in */}
        <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
          <label>
            Website
            <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        {/* Name */}
        <div>
          <label className={labelClass}>
            Name <span className="text-copper">*</span>
          </label>
          <input type="text" name="name" value={form.name} onChange={handleChange}
            placeholder="Your full name"
            className={`${inputClass} ${errors.name ? 'border-red-400' : ''}`} />
          {errors.name && <p className="mt-1.5 text-red-500 text-xs">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>
            Email <span className="text-copper">*</span>
          </label>
          <input type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="you@example.com"
            className={`${inputClass} ${errors.email ? 'border-red-400' : ''}`} />
          {errors.email && <p className="mt-1.5 text-red-500 text-xs">{errors.email}</p>}
        </div>

        {/* Phone + WeChat */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className={labelClass}>
              Phone <span className="text-copper">*</span>
            </label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange}
              placeholder="(734) 000-0000"
              className={`${inputClass} ${errors.phone ? 'border-red-400' : ''}`} />
            {errors.phone && <p className="mt-1.5 text-red-500 text-xs">{errors.phone}</p>}
          </div>
          <div>
            <label className={labelClass}>
              WeChat ID <span className="text-stone/40 normal-case text-xs">(optional)</span>
            </label>
            <input type="text" name="wechatId" value={form.wechatId} onChange={handleChange}
              placeholder="Your WeChat ID"
              className={inputClass} />
          </div>
        </div>

        {/* Inquiry type */}
        <div>
          <label className={labelClass}>
            Inquiry Type <span className="text-copper">*</span>
          </label>
          <select name="inquiryType" value={form.inquiryType} onChange={handleChange}
            className={`${inputClass} cursor-pointer ${errors.inquiryType ? 'border-red-400' : ''}`}>
            <option value="" disabled>Select an option...</option>
            {INQUIRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {errors.inquiryType && <p className="mt-1.5 text-red-500 text-xs">{errors.inquiryType}</p>}
        </div>

        {/* Property address — only for sell/rent */}
        {needsAddress && (
          <div>
            <label className={labelClass}>
              Property Address <span className="text-copper">*</span>
            </label>
            <input type="text" name="homeAddress" value={form.homeAddress} onChange={handleChange}
              placeholder="123 Main St, Novi, MI 48374"
              className={`${inputClass} ${errors.homeAddress ? 'border-red-400' : ''}`} />
            {errors.homeAddress && <p className="mt-1.5 text-red-500 text-xs">{errors.homeAddress}</p>}
          </div>
        )}

        {/* Message */}
        <div>
          <label className={labelClass}>
            Message <span className="text-copper">*</span>
          </label>
          <textarea name="message" value={form.message} onChange={handleChange}
            rows={5} placeholder="Tell me about your real estate goals..."
            className={`${inputClass} resize-none ${errors.message ? 'border-red-400' : ''}`} />
          {errors.message && <p className="mt-1.5 text-red-500 text-xs">{errors.message}</p>}
        </div>

        {/* API error */}
        {status === 'error' && (
          <div className="border border-red-200 bg-red-50 px-4 py-3 text-red-600 text-xs">
            {apiError || 'Failed to send. Please try again.'}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-4 bg-warm-dark hover:bg-[#1C1007] disabled:opacity-60 disabled:cursor-not-allowed text-cream text-sm font-medium tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
        >
          {status === 'loading' ? (
            <>
              <svg className="w-4 h-4 animate-spin flex-shrink-0" fill="none" viewBox="0 0 24 24">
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
