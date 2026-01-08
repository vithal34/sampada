'use client'

import { useState, useMemo } from 'react'
import Navigation from '@/components/Navigation'
import ProductCard from '@/components/ProductCard'
import ProductFilters from '@/components/ProductFilters'
import Footer from '@/components/Footer'
import productsData from '@/data/products.json'

interface Filters {
  region: string[]
  weaveType: string[]
  material: string[]
  sortBy: string
}

export default function ShopPage() {
  const [filters, setFilters] = useState<Filters>({
    region: [],
    weaveType: [],
    material: [],
    sortBy: 'curated',
  })

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...productsData]

    // Apply filters
    if (filters.region.length > 0) {
      filtered = filtered.filter((p) => filters.region.includes(p.region))
    }
    if (filters.weaveType.length > 0) {
      filtered = filtered.filter((p) =>
        filters.weaveType.includes(p.weaveType)
      )
    }
    if (filters.material.length > 0) {
      filtered = filtered.filter((p) => filters.material.includes(p.material))
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'newest':
        // For now, just reverse (in real app, use date field)
        filtered = filtered.reverse()
        break
      case 'price-low':
        filtered.sort((a, b) => a.startingPrice - b.startingPrice)
        break
      case 'price-high':
        filtered.sort((a, b) => b.startingPrice - a.startingPrice)
        break
      case 'curated':
      default:
        // Keep original order
        break
    }

    return filtered
  }, [filters])

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24 md:pt-32 pb-24 md:pb-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16 md:mb-24">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-indigo-deep mb-4">
              Shop Carpets
            </h1>
            <p className="font-sans text-lg text-indigo-deep/70 max-w-2xl leading-relaxed">
              Each piece is handcrafted to order, representing months of
              patient work by master artisans
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <ProductFilters filters={filters} onFiltersChange={setFilters} />
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <p className="font-sans text-sm text-indigo-deep/70">
                  {filteredAndSortedProducts.length} carpet
                  {filteredAndSortedProducts.length !== 1 ? 's' : ''}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

