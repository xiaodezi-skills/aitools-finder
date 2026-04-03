import { tools, categories } from '@/data/tools'
import ToolCard from '@/components/ToolCard'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface Props {
  params: { id: string }
}

export function generateStaticParams() {
  return categories.map(cat => ({ id: cat.id }))
}

export default function CategoryPage({ params }: Props) {
  const category = categories.find(c => c.id === params.id)
  
  if (!category) {
    notFound()
  }

  const categoryTools = tools.filter(t => t.category === params.id)

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600">Home</Link>
            <span>/</span>
            <span className="text-gray-900">{category.name}</span>
          </div>
          
          <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
          <p className="text-gray-600">{category.description}</p>
          <p className="text-gray-500 text-sm mt-2">{categoryTools.length} tools</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </main>
  )
}
