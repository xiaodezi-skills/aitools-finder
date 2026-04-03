import { tools } from '@/data/tools'
import ToolCard from './ToolCard'
import Link from 'next/link'

export default function FeaturedTools() {
  const featuredTools = tools.slice(0, 8)

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Tools</h2>
            <p className="text-gray-600">Most popular AI tools this week</p>
          </div>
          <Link 
            href="/tools" 
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}
