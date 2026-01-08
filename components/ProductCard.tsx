'use client'

import Link from 'next/link'
import { useState } from 'react'

interface Product {
  id: string
  name: string
  slug: string
  origin: string
  weave: string
  startingPrice: number
  image: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-indigo-deep mb-4">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
          style={{
            backgroundImage: `url('${product.image}')`,
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
          }}
        >
          <div
            className={`absolute inset-0 bg-indigo-deep/30 transition-opacity duration-500 ${
              hovered ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="font-serif text-2xl md:text-3xl text-indigo-deep group-hover:text-gold-antique transition-colors">
          {product.name}
        </h3>
        <p className="font-sans text-sm text-indigo-deep/70 uppercase tracking-wider">
          {product.origin} • {product.weave}
        </p>
        <p className="font-sans text-lg text-indigo-deep">
          From {formatPrice(product.startingPrice)}
        </p>
      </div>
    </Link>
  )
}

