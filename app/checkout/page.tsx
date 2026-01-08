'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCart()
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    shippingNotes: '',
  })

  const subtotal = getTotal()
  const gst = subtotal * 0.18
  const total = subtotal + gst

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would integrate with Stripe
    alert('Order placed successfully! (This is a demo)')
    clearCart()
    router.push('/')
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24 px-6 text-center">
          <h1 className="font-serif text-4xl text-indigo-deep mb-4">
            Your Cart is Empty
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

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24 md:pt-32 pb-24 md:pb-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl text-indigo-deep mb-12">
            Checkout
          </h1>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-2xl text-indigo-deep mb-6">
                  Shipping Information
                </h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                      />
                    </div>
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
                      Address
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                        Pincode
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.pincode}
                        onChange={(e) =>
                          setFormData({ ...formData, pincode: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                      Country
                    </label>
                    <select
                      value={formData.country}
                      onChange={(e) =>
                        setFormData({ ...formData, country: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2">
                      Delivery Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.shippingNotes}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          shippingNotes: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-ivory-warm p-8 space-y-6 sticky top-24">
                <h2 className="font-serif text-2xl text-indigo-deep mb-6">
                  Order Summary
                </h2>
                <div className="space-y-4 pb-6 border-b border-indigo-deep/10">
                  {items.map((item) => (
                    <div key={`${item.id}-${item.size}`} className="flex justify-between font-sans text-sm text-indigo-deep/70">
                      <span>
                        {item.name} ({item.size}) × {item.quantity}
                      </span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-4 pb-6 border-b border-indigo-deep/10">
                  <div className="flex justify-between font-sans text-sm text-indigo-deep/70">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-sans text-sm text-indigo-deep/70">
                    <span>GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                  </div>
                </div>
                <div className="flex justify-between font-serif text-2xl text-indigo-deep mb-6">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <p className="font-sans text-xs text-indigo-deep/60 leading-relaxed pb-6 border-b border-indigo-deep/10">
                  Each piece is individually prepared for you. Production begins
                  upon order confirmation.
                </p>
                <button
                  type="submit"
                  className="w-full font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-4 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep"
                >
                  Complete Order
                </button>
                <Link
                  href="/cart"
                  className="block text-center font-sans text-sm text-indigo-deep/70 hover:text-indigo-deep transition-colors"
                >
                  Return to Cart
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </main>
  )
}

