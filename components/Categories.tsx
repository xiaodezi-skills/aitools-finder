import { 
  MessageSquare, 
  Image, 
  Video, 
  Music, 
  Code, 
  PenTool, 
  Zap, 
  TrendingUp, 
  Search,
  BarChart3
} from 'lucide-react'
import Link from 'next/link'

const categories = [
  { id: 'chat', name: 'AI Chat', icon: MessageSquare, count: 25, color: 'bg-blue-500' },
  { id: 'image', name: 'AI Image', icon: Image, count: 30, color: 'bg-purple-500' },
  { id: 'video', name: 'AI Video', icon: Video, count: 20, color: 'bg-red-500' },
  { id: 'audio', name: 'AI Audio', icon: Music, count: 18, color: 'bg-green-500' },
  { id: 'coding', name: 'AI Coding', icon: Code, count: 22, color: 'bg-gray-700' },
  { id: 'writing', name: 'AI Writing', icon: PenTool, count: 20, color: 'bg-orange-500' },
  { id: 'productivity', name: 'Productivity', icon: Zap, count: 25, color: 'bg-yellow-500' },
  { id: 'marketing', name: 'Marketing', icon: TrendingUp, count: 15, color: 'bg-pink-500' },
  { id: 'research', name: 'Research', icon: Search, count: 15, color: 'bg-indigo-500' },
  { id: 'business', name: 'Business', icon: BarChart3, count: 20, color: 'bg-teal-500' },
]

export default function Categories() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Browse by Category</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Explore AI tools organized by use case. Find exactly what you need.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.id}`}
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition border border-gray-100"
            >
              <div className={`${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
              <p className="text-sm text-gray-500">{category.count} tools</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
