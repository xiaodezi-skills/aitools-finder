'use client'

export default function SponsoredBanner() {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs bg-white/20 px-2 py-1 rounded mb-2 inline-block">Sponsored</span>
          <h3 className="font-bold text-lg">Promote Your AI Tool</h3>
          <p className="text-sm text-white/80">Reach 10,000+ AI enthusiasts daily</p>
        </div>
        <a 
          href="mailto:contact@aitools-finder.pages.dev?subject=Sponsorship Inquiry"
          className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
        >
          Advertise
        </a>
      </div>
    </div>
  )
}
