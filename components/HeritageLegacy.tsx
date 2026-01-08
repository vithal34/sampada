export default function HeritageLegacy() {
  const timeline = [
    {
      year: '16th Century',
      title: 'Mughal Patronage',
      description:
        'The Mughal emperors brought Persian carpet-making techniques to India, establishing workshops in Agra, Lahore, and Delhi. This fusion of Persian design and Indian artistry created a unique aesthetic that endures today.',
    },
    {
      year: '18th Century',
      title: 'Royal Workshops',
      description:
        'Maharajas across Rajasthan and Kashmir established royal workshops, commissioning carpets for their palaces. These pieces became symbols of status, wealth, and refined taste.',
    },
    {
      year: '19th Century',
      title: 'Artisan Guilds',
      description:
        'Master weavers formed guilds, passing techniques from father to son, mother to daughter. Each family developed its own signature style, creating regional variations that celebrated local culture.',
    },
    {
      year: 'Today',
      title: 'Preserving Tradition',
      description:
        'We continue this legacy, working with the same families, using the same techniques, honoring the same commitment to excellence. Each carpet we create is a bridge between past and future.',
    },
  ]

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-indigo-deep text-ivory-cream">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-4">
            Heritage & Legacy
          </h2>
          <p className="font-sans text-lg text-ivory-cream/80 max-w-2xl mx-auto leading-relaxed">
            A journey through five centuries of Indian carpet-making tradition
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-ivory-cream/20" />

          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-24">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="relative pl-0 md:pl-24 flex flex-col md:flex-row gap-8 md:gap-12"
              >
                {/* Year Badge */}
                <div className="md:absolute left-0 top-0">
                  <div className="inline-block bg-gold-antique/20 border border-gold-antique/30 px-6 py-2">
                    <span className="font-serif text-xl md:text-2xl text-gold-soft">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <h3 className="font-serif text-2xl md:text-3xl text-ivory-cream">
                    {item.title}
                  </h3>
                  <p className="font-sans text-lg text-ivory-cream/80 leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

