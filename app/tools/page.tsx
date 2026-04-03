import { tools } from '@/data/tools'
import ToolCard from '@/components/ToolCard'
import { Filter } from 'lucide-react'
import Link from 'next/link'

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">All AI Tools</h1>
          <p className="text-gray-600">Browse all {tools.length} AI tools in our directory</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          <Link 
            href="/search" 
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
          >
            <Filter className="w-4 h-4" />
            Filter & Search
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </main>
  )
}
