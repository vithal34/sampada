import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import Footer from '@/components/Footer'
import productsData from '@/data/products.json'

export default function Home() {
  // Get 3 featured products for preview
  const featuredProducts = productsData.slice(0, 3)

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Curated Collections Preview */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-indigo-deep mb-4">
              Curated Collections
            </h2>
            <p className="font-sans text-lg text-indigo-deep/70 max-w-2xl mx-auto leading-relaxed">
              A selection of our finest handcrafted carpets, each a testament to centuries of Indian weaving tradition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/shop"
              className="inline-block font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-3 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep"
            >
              View All Carpets
            </Link>
          </div>
        </div>
      </section>

      {/* Entry Points */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-sandalwood-pale/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <Link
              href="/craft"
              className="group block text-center space-y-4 hover:opacity-80 transition-opacity"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-indigo-deep">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1505843513577-22bb7d21e455?q=80&w=2070')`,
                  }}
                >
                  <div className="absolute inset-0 bg-indigo-deep/40 group-hover:bg-indigo-deep/20 transition-colors" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-indigo-deep">Craftsmanship</h3>
              <p className="font-sans text-indigo-deep/70">
                Discover the art of hand-knotting, natural dyes, and artisan heritage
              </p>
            </Link>

            <Link
              href="/bespoke"
              className="group block text-center space-y-4 hover:opacity-80 transition-opacity"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-indigo-deep">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070')`,
                  }}
                >
                  <div className="absolute inset-0 bg-indigo-deep/40 group-hover:bg-indigo-deep/20 transition-colors" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-indigo-deep">Bespoke</h3>
              <p className="font-sans text-indigo-deep/70">
                Commission a custom carpet tailored to your vision and space
              </p>
            </Link>

            <Link
              href="/heritage"
              className="group block text-center space-y-4 hover:opacity-80 transition-opacity"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-indigo-deep">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1586075010923-2dd4570b338b?q=80&w=2070')`,
                  }}
                >
                  <div className="absolute inset-0 bg-indigo-deep/40 group-hover:bg-indigo-deep/20 transition-colors" />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-indigo-deep">Heritage</h3>
              <p className="font-sans text-indigo-deep/70">
                Explore five centuries of Indian carpet-making tradition
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
