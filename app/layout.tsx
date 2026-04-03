import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Tools Finder - Discover the Best AI Tools',
  description: 'Find the best AI tools for productivity, creativity, and development. 200+ AI tools curated and categorized.',
  keywords: 'AI tools, artificial intelligence, ChatGPT, Midjourney, productivity tools, AI directory',
  openGraph: {
    title: 'AI Tools Finder',
    description: 'Discover the best AI tools for your needs',
    type: 'website',
    url: 'https://aitools-finder.pages.dev',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tools Finder',
    description: 'Discover the best AI tools for your needs',
  },
  verification: {
    google: 'your-google-verification-code',
    other: {
      'msvalidate.01': 'C7F3F4B0FF5569991F12D21FC5377D33',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Monetag Meta Tag */}
        <meta name="monetag" content="760601fdc8b9967436197aed310a4086" />
      </head>
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
        
        {/* Monetag Ad Script */}
        <Script
          src="https://quge5.com/88/tag.min.js"
          data-zone="225658"
          async
          data-cfasync="false"
          strategy="lazyOnload"
        />
        
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </body>
    </html>
  )
}
