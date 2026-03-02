import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

// Geist Mono powers all the code/terminal/data aesthetic elements
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Luyao Jiang | EXP Realty — Novi & Troy Michigan Real Estate',
  description:
    'Top 5% Metro Detroit real estate agent serving Novi, Troy, Northville, Royal Oak and Oakland County. Expert home buying and selling by Luyao Jiang, EXP Realty.',
  keywords: [
    'Novi MI real estate',
    'Troy MI homes for sale',
    'Oakland County realtor',
    'Luyao Jiang realtor',
    'EXP Realty Michigan',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
