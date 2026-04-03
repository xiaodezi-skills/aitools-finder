import { tools } from '@/data/tools'
import { TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function TrendingTools() {
  // Sort by featured and simulate trending
  const trendingTools = tools
    .filter(t => t.featured)
    .slice(0, 5)

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-red-500" />
          <h2 className="text-xl font-bold">Trending This Week</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {trendingTools.map((tool, index) => (
            <Link
              key={tool.id}
              href={`/search?q=${tool.name}`}
              className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-300">{index + 1}</span>
                <div>
                  <h3 className="font-medium text-sm">{tool.name}</h3>
                  <p className="text-xs text-gray-500">{tool.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
