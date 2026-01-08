'use client'

import { useEffect, useState } from 'react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-indigo-deep"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586075010923-2dd4570b338b?q=80&w=2070')`,
          transform: loaded ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform 20s ease-out',
        }}
      >
        <div className="absolute inset-0 bg-indigo-deep/40" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 md:px-12 transition-all duration-[2000ms] ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-ivory-cream mb-6 md:mb-8 tracking-tight leading-tight">
          Woven by Hand.
          <br />
          Preserved by Time.
        </h1>
        <p className="font-sans text-lg md:text-xl text-ivory-cream/90 max-w-2xl mx-auto leading-relaxed">
          Centuries-old Indian weaving traditions, brought to life through
          masterful craftsmanship and natural artistry
        </p>
        <div className="mt-12 md:mt-16">
          <a
            href="#collection"
            className="inline-block font-sans text-sm tracking-wider uppercase text-ivory-cream border border-ivory-cream/50 px-8 py-3 transition-all duration-300 hover:bg-ivory-cream/10 hover:border-ivory-cream"
          >
            Explore Collection
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 bg-ivory-cream/30" />
      </div>
    </section>
  )
}

