'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotal, clearCart } =
    useCart()
  const [isClearing, setIsClearing] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price)
  }

  const subtotal = getTotal()
  const gst = subtotal * 0.18 // 18% GST
  const total = subtotal + gst

  if (items.length === 0) {
    return (
      <main className="min-h-screen">
        <Navigation />
        <div className="pt-32 pb-24 px-6 md:px-12 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl text-indigo-deep mb-6">
              Your Cart is Empty
            </h1>
            <p className="font-sans text-lg text-indigo-deep/70 mb-8">
              Discover our collection of handcrafted heritage carpets
            </p>
            <Link
              href="/shop"
              className="inline-block font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-3 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24 md:pt-32 pb-24 md:pb-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl text-indigo-deep mb-12">
            Cart
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-8">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex flex-col md:flex-row gap-6 pb-8 border-b border-indigo-deep/10"
                >
                  <div className="relative w-full md:w-48 aspect-square overflow-hidden bg-indigo-deep flex-shrink-0">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${item.image}')` }}
                    />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h2 className="font-serif text-2xl text-indigo-deep mb-2">
                        {item.name}
                      </h2>
                      <p className="font-sans text-sm text-indigo-deep/70 uppercase tracking-wider">
                        Size: {item.size}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <label className="font-sans text-sm text-indigo-deep/70">
                          Quantity:
                        </label>
                        <div className="flex items-center border border-indigo-deep/20">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="px-3 py-1 font-sans text-indigo-deep hover:bg-indigo-deep/5 transition-colors"
                          >
                            −
                          </button>
                          <span className="px-4 py-1 font-sans text-indigo-deep border-x border-indigo-deep/20">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="px-3 py-1 font-sans text-indigo-deep hover:bg-indigo-deep/5 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div>
                        <p className="font-serif text-xl text-indigo-deep">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="font-sans text-sm text-indigo-deep/70 hover:text-indigo-deep transition-colors underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-ivory-warm p-8 space-y-6 sticky top-24">
                <h2 className="font-serif text-2xl text-indigo-deep mb-6">
                  Order Summary
                </h2>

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

                <div className="space-y-4 pb-6 border-b border-indigo-deep/10">
                  <p className="font-sans text-xs text-indigo-deep/60 leading-relaxed">
                    Each piece is handcrafted to order. Production begins upon
                    confirmation of your order.
                  </p>
                  <p className="font-sans text-xs text-indigo-deep/60 leading-relaxed">
                    Secure checkout with white-glove delivery included.
                  </p>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full text-center font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-4 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/shop"
                  className="block text-center font-sans text-sm text-indigo-deep/70 hover:text-indigo-deep transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

