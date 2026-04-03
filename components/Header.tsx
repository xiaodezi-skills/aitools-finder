'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary-600" />
            <span className="font-bold text-xl">AI Tools Finder</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-primary-600 transition">
              Home
            </Link>
            <Link href="/search" className="text-gray-600 hover:text-primary-600 transition">
              Search
            </Link>
            <Link href="/tools" className="text-gray-600 hover:text-primary-600 transition">
              All Tools
            </Link>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-gray-600 hover:text-primary-600 transition">
                Home
              </Link>
              <Link href="/search" className="text-gray-600 hover:text-primary-600 transition">
                Search
              </Link>
              <Link href="/tools" className="text-gray-600 hover:text-primary-600 transition">
                All Tools
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
