'use client'

import { useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-yellow-300" />
          <span className="text-primary-100 font-medium">200+ AI Tools Curated</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Find the Perfect{' '}
          <span className="text-yellow-300">AI Tool</span>{' '}
          for Your Needs
        </h1>
        
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Discover 200+ AI tools for productivity, creativity, coding, and more. 
          Hand-picked and categorized for easy discovery.
        </p>

        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search AI tools (e.g., 'image generator', 'writing assistant')..."
              className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 bg-white shadow-lg focus:outline-none focus:ring-4 focus:ring-primary-300"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 transition"
            >
              Search
            </button>
          </div>
        </form>

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          <span className="text-primary-200">Popular:</span>
          {['ChatGPT', 'Midjourney', 'Copilot', 'Claude'].map((tag) => (
            <button
              key={tag}
              onClick={() => router.push(`/search?q=${tag}`)}
              className="px-3 py-1 bg-primary-500/30 rounded-full hover:bg-primary-500/50 transition"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
