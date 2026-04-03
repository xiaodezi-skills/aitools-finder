import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import FeaturedTools from '@/components/FeaturedTools'
import Newsletter from '@/components/Newsletter'
import AdBanner from '@/components/AdBanner'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div className="max-w-6xl mx-auto px-4">
        <AdBanner position="content" />
      </div>
      <Categories />
      <FeaturedTools />
      <div className="max-w-6xl mx-auto px-4">
        <AdBanner position="content" />
      </div>
      <Newsletter />
    </main>
  )
}
