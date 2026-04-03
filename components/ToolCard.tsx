import { Tool } from '@/data/tools'
import { ExternalLink, Star, DollarSign } from 'lucide-react'

interface ToolCardProps {
  tool: Tool
}

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition group">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
          {tool.name.charAt(0)}
        </div>
        {tool.featured && (
          <Star className="w-5 h-5 text-yellow-500 fill-current" />
        )}
      </div>

      <h3 className="font-bold text-lg mb-2 group-hover:text-primary-600 transition">
        {tool.name}
      </h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {tool.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {tool.tags.slice(0, 3).map(tag => (
          <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className={`text-xs px-2 py-1 rounded-full ${
          tool.pricing === 'Free' ? 'bg-green-100 text-green-700' :
          tool.pricing === 'Freemium' ? 'bg-blue-100 text-blue-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {tool.pricing}
        </span>
      </div>

      <div className="flex gap-2">
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1 text-primary-600 hover:text-primary-700 text-sm font-medium py-2 border border-primary-200 rounded-lg hover:bg-primary-50 transition"
        >
          Visit
          <ExternalLink className="w-3 h-3" />
        </a>
        
        {tool.affiliateUrl && (
          <a
            href={tool.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-700 transition"
            title={tool.commission ? `Earn ${tool.commission}` : 'Affiliate link'}
          >
            <DollarSign className="w-3 h-3" />
            <span className="hidden sm:inline">Get</span>
          </a>
        )}
      </div>
      
      {tool.commission && (
        <p className="text-xs text-green-600 mt-2 text-center">
          Earn {tool.commission}
        </p>
      )}
    </div>
  )
}
