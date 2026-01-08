'use client'

import { useState } from 'react'

export default function BespokeCarpets() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    size: '',
    style: '',
    colorPalette: '',
    timeline: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to an API
    alert('Thank you for your inquiry. We will contact you shortly.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      size: '',
      style: '',
      colorPalette: '',
      timeline: '',
      message: '',
    })
  }

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 bg-texture opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-indigo-deep mb-6">
                Bespoke Carpets
              </h2>
              <p className="font-sans text-lg md:text-xl text-indigo-deep/80 leading-relaxed mb-6">
                For those who seek something truly singular, we offer custom
                commissions. Work directly with our master craftspeople to
                create a carpet that reflects your vision, your space, your
                legacy.
              </p>
              <p className="font-sans text-lg md:text-xl text-indigo-deep/80 leading-relaxed">
                Each bespoke piece is a collaboration—a dialogue between your
                aesthetic and our centuries-old craft. From initial concept to
                final knot, we guide you through every step of the journey.
              </p>
            </div>

            <div className="pt-6 border-t border-indigo-deep/10">
              <h3 className="font-serif text-2xl text-indigo-deep mb-4">
                The Process
              </h3>
              <ul className="space-y-4 font-sans text-indigo-deep/70">
                <li className="flex items-start">
                  <span className="text-gold-antique mr-3">01</span>
                  <span>Initial consultation and design development</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold-antique mr-3">02</span>
                  <span>Material selection and color palette refinement</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold-antique mr-3">03</span>
                  <span>Master weaver assignment and production timeline</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold-antique mr-3">04</span>
                  <span>Progress updates and final delivery</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <h3 className="font-serif text-2xl text-indigo-deep mb-6">
                Commission Inquiry
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                  />
                </div>
                <div>
                  <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                    Desired Size
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 10' x 12'"
                    value={formData.size}
                    onChange={(e) =>
                      setFormData({ ...formData, size: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                  />
                </div>
                <div>
                  <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                    Style / Motif Preference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Traditional Persian, Modern geometric"
                    value={formData.style}
                    onChange={(e) =>
                      setFormData({ ...formData, style: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                  />
                </div>
                <div>
                  <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                    Color Palette
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Deep blues and golds"
                    value={formData.colorPalette}
                    onChange={(e) =>
                      setFormData({ ...formData, colorPalette: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                  />
                </div>
                <div>
                  <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                    Timeline
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 12-18 months"
                    value={formData.timeline}
                    onChange={(e) =>
                      setFormData({ ...formData, timeline: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                  />
                </div>
                <div>
                  <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-3 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-indigo-deep">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070')`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-deep/20 to-indigo-deep/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

