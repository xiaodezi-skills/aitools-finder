'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { tools } from '@/data/tools'
import { Search, Filter, ExternalLink, Star } from 'lucide-react'
import Fuse from 'fuse.js'

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState(tools)
  const [filter, setFilter] = useState('all')

  const fuse = new Fuse(tools, {
    keys: ['name', 'description', 'tags', 'category'],
    threshold: 0.3,
  })

  useEffect(() => {
    if (query) {
      const searchResults = fuse.search(query)
      setResults(searchResults.map(r => r.item))
    } else {
      setResults(tools)
    }
  }, [query])

  const filteredResults = filter === 'all' 
    ? results 
    : results.filter(t => t.pricing.toLowerCase() === filter)

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Search AI Tools</h1>
          
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search tools, categories, or use cases..."
              className="w-full pl-12 pr-4 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4 mt-4">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Pricing</option>
              <option value="free">Free</option>
              <option value="freemium">Freemium</option>
              <option value="paid">Paid</option>
            </select>
            <span className="text-gray-500 text-sm">
              {filteredResults.length} results found
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResults.map((tool) => (
            <div
              key={tool.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                  {tool.name.charAt(0)}
                </div>
                {tool.featured && (
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                )}
              </div>

              <h3 className="font-bold text-lg mb-2">{tool.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{tool.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {tool.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  tool.pricing === 'Free' ? 'bg-green-100 text-green-700' :
                  tool.pricing === 'Freemium' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {tool.pricing}
                </span>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Visit
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredResults.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tools found matching your search.</p>
            <p className="text-gray-400 mt-2">Try different keywords or filters.</p>
          </div>
        )}
      </div>
    </main>
  )
}
