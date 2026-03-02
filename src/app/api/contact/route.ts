// API Route: POST /api/contact
//
// C analogy: this is a server-side ISR (interrupt service routine).
// It runs ONLY on the server — never exposed to the browser.
// The browser calls this endpoint; this calls Resend; Resend delivers the email.
//
// Data flow:
//   Browser → POST /api/contact → Resend API → sales@luyaous.com

import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? 'sales@luyaous.com'

const inquiryLabels: Record<string, string> = {
  buy:     'Buy a Home',
  sell:    'Sell a Home',
  rent:    'Rent a Property',
  general: 'General Question',
}

// Inquiry types that require a home address
const NEEDS_ADDRESS = ['sell', 'rent']

// Basic server-side validation (never trust the client alone)
function validate(
  name: string, email: string, phone: string,
  inquiryType: string, homeAddress: string, message: string
) {
  if (!name?.trim())        return 'Name is required'
  if (!email?.trim())       return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email address'
  if (!phone?.trim())       return 'Phone number is required'
  if (!inquiryType)         return 'Inquiry type is required'
  if (!inquiryLabels[inquiryType]) return 'Invalid inquiry type'
  if (NEEDS_ADDRESS.includes(inquiryType) && !homeAddress?.trim())
                            return 'Home address is required for this inquiry type'
  if (!message?.trim())     return 'Message is required'
  if (message.trim().length < 10)  return 'Message too short'
  return null
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, wechatId, inquiryType, homeAddress, message } = await request.json()

    const validationError = validate(name, email, phone, inquiryType, homeAddress, message)
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 })
    }

    await resend.emails.send({
      from: 'Luyao Jiang <noreply@luyaous.com>',
      to:   [CONTACT_EMAIL],
      replyTo: email,   // hitting Reply in Gmail goes directly to the lead
      subject: `[${inquiryLabels[inquiryType]}] New inquiry from ${name}`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">

          <div style="background: #1e3a8a; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h2 style="color: white; margin: 0; font-size: 20px;">New Contact Form Submission</h2>
            <p style="color: #93c5fd; margin: 4px 0 0; font-size: 14px;">luyaous.com</p>
          </div>

          <div style="background: #f8fafc; padding: 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; width: 140px; vertical-align: top;">Name</td>
                <td style="padding: 10px 0; font-weight: 600; font-size: 15px;">${name}</td>
              </tr>
              <tr style="border-top: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Email</td>
                <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #1d4ed8;">${email}</a></td>
              </tr>
              <tr style="border-top: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Phone</td>
                <td style="padding: 10px 0;"><a href="tel:${phone}" style="color: #1d4ed8;">${phone}</a></td>
              </tr>
              ${wechatId?.trim() ? `
              <tr style="border-top: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">WeChat ID</td>
                <td style="padding: 10px 0; font-weight: 500;">${wechatId.trim()}</td>
              </tr>
              ` : ''}
              <tr style="border-top: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Inquiry</td>
                <td style="padding: 10px 0;">
                  <span style="background: #dbeafe; color: #1e40af; padding: 3px 10px; border-radius: 20px; font-size: 13px; font-weight: 600;">
                    ${inquiryLabels[inquiryType]}
                  </span>
                </td>
              </tr>
              ${homeAddress?.trim() ? `
              <tr style="border-top: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; color: #64748b; font-size: 13px; vertical-align: top;">Property Address</td>
                <td style="padding: 10px 0; font-weight: 500;">${homeAddress.trim()}</td>
              </tr>
              ` : ''}
            </table>

            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px;">
              <p style="color: #64748b; font-size: 12px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
              <p style="color: #334155; line-height: 1.7; margin: 0; white-space: pre-wrap;">${message.trim()}</p>
            </div>

            <p style="margin: 24px 0 0; font-size: 13px; color: #94a3b8;">
              💡 Hit <strong>Reply</strong> to respond directly to ${name} at ${email}
            </p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('[/api/contact] Error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}
