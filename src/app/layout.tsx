import type { Metadata } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair-display',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://luyaous.com'),
  title: {
    default: 'Luyao Jiang | EXP Realty — Novi & Troy Michigan Real Estate',
    template: '%s | Luyao Jiang · EXP Realty',
  },
  description:
    'Top 5% Metro Detroit real estate agent serving Novi, Troy, Northville, Royal Oak and Oakland County. Expert home buying and selling by Luyao Jiang, EXP Realty.',
  keywords: [
    // English — location + role
    'Novi MI real estate agent',
    'Troy MI homes for sale',
    'Oakland County realtor',
    'Luyao Jiang realtor',
    'EXP Realty Michigan',
    'Metro Detroit homes for sale',
    'Northville MI real estate',
    'West Bloomfield homes',
    'Birmingham MI realtor',
    'buy home Oakland County',
    'sell home Oakland County',
    'Michigan real estate agent',
    // Chinese-community search terms (English)
    'Novi Chinese realtor',
    'Oakland County Chinese realtor',
    'Michigan Chinese realtor',
    'Troy Chinese realtor',
    'Metro Detroit Chinese real estate agent',
    'Chinese speaking realtor Michigan',
    // Chinese-language keywords
    '姜路遥 房产经纪人',
    'Novi 华人房产经纪',
    '密歇根华人房产经纪人',
    '奥克兰县买房卖房',
    '底特律华人地产',
  ],
  authors: [{ name: 'Luyao Jiang', url: 'https://luyaous.com/about' }],
  creator: 'Luyao Jiang',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://luyaous.com',
    siteName: 'Luyao Jiang Real Estate',
    title: 'Luyao Jiang | EXP Realty — Novi & Troy Michigan Real Estate',
    description:
      'Top 5% Metro Detroit real estate agent serving Novi, Troy, Northville, Royal Oak and Oakland County.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luyao Jiang | EXP Realty — Michigan Real Estate',
    description:
      'Top 5% Metro Detroit real estate agent. Serving Novi, Troy, and Oakland County.',
  },
  alternates: {
    canonical: 'https://luyaous.com',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
