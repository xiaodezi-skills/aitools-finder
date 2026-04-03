import Link from 'next/link'
import { Sparkles, Twitter, Github } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary-400" />
              <span className="font-bold text-xl">AI Tools Finder</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-sm">
              Discover the best AI tools for productivity, creativity, and development. 
              Curated and updated weekly.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/search" className="hover:text-white transition">Search</Link></li>
              <li><Link href="/tools" className="hover:text-white transition">All Tools</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/category/chat" className="hover:text-white transition">AI Chat</Link></li>
              <li><Link href="/category/image" className="hover:text-white transition">AI Image</Link></li>
              <li><Link href="/category/coding" className="hover:text-white transition">AI Coding</Link></li>
              <li><Link href="/category/writing" className="hover:text-white transition">AI Writing</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>© 2026 AI Tools Finder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
