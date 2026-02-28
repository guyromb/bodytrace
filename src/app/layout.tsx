import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BodyTrace - Visual Body Measurement Tracker',
  description: 'Visual body measurement tracker that correlates progress photos with circumference trends to reveal non-linear fat loss patterns the scale misses. Trusted by fitness enthusiasts tracking body recomposition.',
  keywords: 'body measurement tracker, progress photos, circumference tracking, body recomposition, fitness tracker, weight loss visualization, waist to hip ratio',
  authors: [{ name: 'BodyTrace' }],
  themeColor: '#0891B2',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${nunito.className} antialiased bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  )
}