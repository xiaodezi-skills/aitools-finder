import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Tools Finder - Discover the Best AI Tools',
  description: 'Find the best AI tools for productivity, creativity, and development. 200+ AI tools curated and categorized.',
  keywords: 'AI tools, artificial intelligence, ChatGPT, Midjourney, productivity tools, AI directory',
  openGraph: {
    title: 'AI Tools Finder',
    description: 'Discover the best AI tools for your needs',
    type: 'website',
    url: 'https://aitoolsfinder.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tools Finder',
    description: 'Discover the best AI tools for your needs',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
