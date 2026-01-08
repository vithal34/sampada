'use client'

import { useState } from 'react'
import { use } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import productsData from '@/data/products.json'
import Link from 'next/link'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default function ProductPage({ params }: PageProps) {
  const { slug } = use(params)
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedImage, setSelectedImage] = useState(0)

  const product = productsData.find((p) => p.slug === slug)

  if (!product) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24 px-6 text-center">
          <h1 className="font-serif text-4xl text-indigo-deep mb-4">
            Product Not Found
          </h1>
          <Link
            href="/shop"
            className="font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-3 inline-block transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream"
          >
            Return to Shop
          </Link>
        </div>
        <Footer />
      </main>
    )
  }

  const selectedSizeData = product.sizes.find((s) => s.size === selectedSize)
  const currentPrice = selectedSizeData
    ? selectedSizeData.price
    : product.startingPrice

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price)
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size')
      return
    }
    addToCart({
      id: product.id,
      name: product.name,
      slug: product.slug,
      image: product.image,
      size: selectedSize,
      price: currentPrice,
    })
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24 md:pt-32 pb-24 md:pb-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <div className="flex items-center space-x-2 font-sans text-sm text-indigo-deep/70">
              <Link href="/" className="hover:text-indigo-deep transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/shop"
                className="hover:text-indigo-deep transition-colors"
              >
                Shop
              </Link>
              <span>/</span>
              <span className="text-indigo-deep">{product.name}</span>
            </div>
          </nav>

          {/* Main Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 mb-24">
            {/* Images */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden bg-indigo-deep">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${product.images[selectedImage]}')`,
                  }}
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative aspect-square overflow-hidden bg-indigo-deep border-2 transition-colors ${
                        selectedImage === idx
                          ? 'border-gold-antique'
                          : 'border-transparent'
                      }`}
                    >
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${img}')` }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              <div>
                <h1 className="font-serif text-4xl md:text-5xl text-indigo-deep mb-4">
                  {product.name}
                </h1>
                <p className="font-sans text-lg text-indigo-deep/70 uppercase tracking-wider">
                  {product.origin} • {product.weave}
                </p>
              </div>

              <div>
                <p className="font-serif text-3xl md:text-4xl text-indigo-deep mb-6">
                  {formatPrice(currentPrice)}
                </p>
              </div>

              {/* Size Selector */}
              <div>
                <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-4">
                  Size
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size.size}
                      onClick={() => setSelectedSize(size.size)}
                      className={`px-6 py-4 border-2 text-left transition-all ${
                        selectedSize === size.size
                          ? 'border-gold-antique bg-gold-antique/5'
                          : 'border-indigo-deep/20 hover:border-indigo-deep/40'
                      }`}
                    >
                      <div className="font-sans text-sm text-indigo-deep mb-1">
                        {size.size}
                      </div>
                      <div className="font-sans text-xs text-indigo-deep/70">
                        {formatPrice(size.price)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-4 pt-6 border-t border-indigo-deep/10">
                <div>
                  <span className="font-sans text-sm text-indigo-deep/70">
                    Material:{' '}
                  </span>
                  <span className="font-sans text-sm text-indigo-deep">
                    {product.materials}
                  </span>
                </div>
                <div>
                  <span className="font-sans text-sm text-indigo-deep/70">
                    Knot Density:{' '}
                  </span>
                  <span className="font-sans text-sm text-indigo-deep">
                    {product.knotDensity}
                  </span>
                </div>
                <div>
                  <span className="font-sans text-sm text-indigo-deep/70">
                    Estimated Weaving Time:{' '}
                  </span>
                  <span className="font-sans text-sm text-indigo-deep">
                    {product.weavingTime}
                  </span>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className="w-full font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-4 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 mb-24">
            <div>
              <h2 className="font-serif text-3xl text-indigo-deep mb-6">
                Story of the Carpet
              </h2>
              <div className="space-y-4 font-sans text-lg text-indigo-deep/80 leading-relaxed">
                <p>{product.description}</p>
                <p>{product.story}</p>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-3xl text-indigo-deep mb-6">
                Artisan & Region
              </h2>
              <div className="space-y-4 font-sans text-lg text-indigo-deep/80 leading-relaxed">
                <p>
                  <span className="text-gold-antique">Artisan:</span>{' '}
                  {product.artisan}
                </p>
                <p>
                  <span className="text-gold-antique">Origin:</span>{' '}
                  {product.origin}
                </p>
              </div>
            </div>
          </div>

          {/* Care Instructions */}
          <div className="pt-12 border-t border-indigo-deep/10">
            <h2 className="font-serif text-3xl text-indigo-deep mb-6">
              Care Instructions
            </h2>
            <p className="font-sans text-lg text-indigo-deep/80 leading-relaxed max-w-3xl">
              {product.careInstructions}
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

