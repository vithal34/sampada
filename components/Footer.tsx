import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-indigo-deep text-ivory-cream/70 py-12 md:py-16 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          <div>
            <h3 className="font-serif text-2xl text-ivory-cream mb-4">
              Heritage
            </h3>
            <p className="font-sans text-sm text-ivory-cream/60 leading-relaxed">
              Hand-woven Indian heritage carpets. Preserving centuries of
              craftsmanship for generations to come.
            </p>
          </div>
          <div>
            <h4 className="font-sans text-sm uppercase tracking-wider text-ivory-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-gold-soft transition-colors"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/craft"
                  className="hover:text-gold-soft transition-colors"
                >
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link
                  href="/heritage"
                  className="hover:text-gold-soft transition-colors"
                >
                  Heritage
                </Link>
              </li>
              <li>
                <Link
                  href="/bespoke"
                  className="hover:text-gold-soft transition-colors"
                >
                  Bespoke
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-sans text-sm uppercase tracking-wider text-ivory-cream mb-4">
              Connect
            </h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <a
                  href="mailto:info@heritagecarpets.com"
                  className="hover:text-gold-soft transition-colors"
                >
                  info@heritagecarpets.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+911412345678"
                  className="hover:text-gold-soft transition-colors"
                >
                  +91 141 234 5678
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-ivory-cream/10 pt-8 text-center">
          <p className="font-sans text-xs text-ivory-cream/50">
            © {new Date().getFullYear()} Heritage Carpets. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

