'use client'

import { useState } from 'react'

interface Carpet {
  id: number
  name: string
  origin: string
  weave: string
  materials: string
  image: string
}

const carpets: Carpet[] = [
  {
    id: 1,
    name: 'Royal Indigo',
    origin: 'Kashmir, India',
    weave: 'Hand-knotted, 400 knots/sq inch',
    materials: 'Pure silk, natural indigo dye',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570b338b?q=80&w=2070',
  },
  {
    id: 2,
    name: 'Emerald Garden',
    origin: 'Jaipur, Rajasthan',
    weave: 'Hand-knotted, 350 knots/sq inch',
    materials: 'Wool, silk blend, vegetable dyes',
    image: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?q=80&w=2070',
  },
  {
    id: 3,
    name: 'Sandalwood Dreams',
    origin: 'Agra, Uttar Pradesh',
    weave: 'Hand-knotted, 300 knots/sq inch',
    materials: 'Pure wool, madder root, turmeric',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070',
  },
]

export default function FeaturedCollections() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="collection" className="py-24 md:py-32 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-indigo-deep mb-4">
            Featured Collections
          </h2>
          <p className="font-sans text-lg text-indigo-deep/70 max-w-2xl mx-auto leading-relaxed">
            Each piece tells a story of tradition, artistry, and timeless
            elegance
          </p>
        </div>

        {/* Carpet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {carpets.map((carpet) => (
            <div
              key={carpet.id}
              className="group relative overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredId(carpet.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-indigo-deep">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                  style={{
                    backgroundImage: `url('${carpet.image}')`,
                    transform:
                      hoveredId === carpet.id ? 'scale(1.1)' : 'scale(1)',
                  }}
                >
                  <div
                    className={`absolute inset-0 bg-indigo-deep/30 transition-opacity duration-500 ${
                      hoveredId === carpet.id ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                </div>
              </div>

              {/* Overlay Content */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-indigo-deep via-indigo-deep/50 to-transparent p-6 md:p-8 flex flex-col justify-end transition-opacity duration-500 ${
                  hoveredId === carpet.id ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h3 className="font-serif text-2xl md:text-3xl text-ivory-cream mb-3">
                  {carpet.name}
                </h3>
                <div className="space-y-2 text-ivory-cream/90 font-sans text-sm">
                  <p>
                    <span className="text-gold-muted">Origin:</span> {carpet.origin}
                  </p>
                  <p>
                    <span className="text-gold-muted">Weave:</span> {carpet.weave}
                  </p>
                  <p>
                    <span className="text-gold-muted">Materials:</span>{' '}
                    {carpet.materials}
                  </p>
                </div>
              </div>

              {/* Default Title */}
              <div
                className={`absolute bottom-6 left-6 right-6 transition-opacity duration-500 ${
                  hoveredId === carpet.id ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <h3 className="font-serif text-2xl md:text-3xl text-ivory-cream">
                  {carpet.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

