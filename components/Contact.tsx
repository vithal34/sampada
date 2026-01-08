export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-ivory-warm"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-indigo-deep mb-4">
            Contact
          </h2>
          <p className="font-sans text-lg text-indigo-deep/70 leading-relaxed">
            We invite you to experience our collection in person. Schedule a
            private viewing or consultation at our atelier.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-12">
          <div>
            <h3 className="font-serif text-2xl text-indigo-deep mb-4">
              Atelier
            </h3>
            <div className="space-y-3 font-sans text-indigo-deep/80">
              <p>123 Heritage Lane</p>
              <p>Jaipur, Rajasthan 302001</p>
              <p>India</p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-2xl text-indigo-deep mb-4">
              Inquiries
            </h3>
            <div className="space-y-3 font-sans text-indigo-deep/80">
              <p>
                <a
                  href="mailto:info@heritagecarpets.com"
                  className="hover:text-gold-antique transition-colors"
                >
                  info@heritagecarpets.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+911412345678"
                  className="hover:text-gold-antique transition-colors"
                >
                  +91 141 234 5678
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="message"
              className="block font-sans text-sm uppercase tracking-wider text-indigo-deep/70 mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              className="w-full px-4 py-3 bg-ivory-cream border border-indigo-deep/20 focus:outline-none focus:border-indigo-deep/50 transition-colors font-sans text-indigo-deep resize-none"
            />
          </div>
          <div>
            <button
              type="submit"
              className="font-sans text-sm tracking-wider uppercase text-indigo-deep border border-indigo-deep/30 px-8 py-3 transition-all duration-300 hover:bg-indigo-deep hover:text-ivory-cream hover:border-indigo-deep"
            >
              Send Inquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

