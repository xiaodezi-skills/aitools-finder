'use client'

import { useState, useMemo } from 'react'
import { tools } from '@/data/tools'
import ToolCard from '@/components/ToolCard'
import { Search, Filter } from 'lucide-react'
import Fuse from 'fuse.js'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const fuse = useMemo(() => new Fuse(tools, {
    keys: ['name', 'description', 'tags', 'category'],
    threshold: 0.3,
  }), [])

  const results = useMemo(() => {
    let filtered = tools
    
    if (query) {
      const searchResults = fuse.search(query)
      filtered = searchResults.map(r => r.item)
    }
    
    if (filter !== 'all') {
      filtered = filtered.filter(t => t.pricing.toLowerCase() === filter)
    }
    
    return filtered
  }, [query, filter, fuse])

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
              {results.length} results found
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {results.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tools found matching your search.</p>
            <p className="text-gray-400 mt-2">Try different keywords or filters.</p>
          </div>
        )}
      </div>
    </main>
  )
}
