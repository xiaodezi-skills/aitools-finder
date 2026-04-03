import Hero from '@/components/Hero'
import Categories from '@/components/Categories'
import FeaturedTools from '@/components/FeaturedTools'
import Newsletter from '@/components/Newsletter'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Categories />
      <FeaturedTools />
      <Newsletter />
    </main>
  )
}
