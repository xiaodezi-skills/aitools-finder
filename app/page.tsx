import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import TrendingTools from '@/components/TrendingTools'
import FeaturedTools from '@/components/FeaturedTools'
import SponsoredBanner from '@/components/SponsoredBanner'
import SubmitTool from '@/components/SubmitTool'
import Newsletter from '@/components/Newsletter'
import AdBanner from '@/components/AdBanner'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TrendingTools />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <SponsoredBanner />
      </div>
      <Categories />
      <FeaturedTools />
      <div className="max-w-6xl mx-auto px-4">
        <AdBanner position="content" />
      </div>
      <SubmitTool />
      <Newsletter />
    </main>
  )
}
