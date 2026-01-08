export default function TheCraft() {
  const craftPoints = [
    {
      title: 'Hand-Knotting',
      description:
        'Each knot is tied by hand, a technique passed down through generations. Our master weavers create 300-500 knots per square inch, resulting in carpets of extraordinary density and durability.',
    },
    {
      title: 'Natural Dyes',
      description:
        'We use only vegetable and mineral dyes—indigo, madder root, pomegranate, turmeric. These age beautifully, developing a patina that synthetic dyes cannot replicate.',
    },
    {
      title: 'Artisan Heritage',
      description:
        'Our weavers come from families with centuries of carpet-making tradition. Each piece carries the knowledge, skill, and cultural memory of generations.',
    },
  ]

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-sandalwood-pale/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-indigo-deep mb-4">
            The Craft
          </h2>
          <p className="font-sans text-lg text-indigo-deep/70 max-w-2xl mx-auto leading-relaxed">
            Where tradition meets artistry, and time-honored techniques create
            heirlooms for generations
          </p>
        </div>

        {/* Storytelling Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-indigo-deep">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1505843513577-22bb7d21e455?q=80&w=2070')`,
              }}
            >
              <div className="absolute inset-0 bg-indigo-deep/20" />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="font-sans text-lg md:text-xl text-indigo-deep/80 leading-relaxed">
              In the quiet ateliers of Kashmir, Jaipur, and Agra, master
              craftspeople work with methods unchanged for centuries. Each
              carpet begins as a vision, translated into a detailed design
              called a talim—a coded pattern that guides every knot.
            </p>
            <p className="font-sans text-lg md:text-xl text-indigo-deep/80 leading-relaxed">
              The process is meditative, deliberate. A single carpet can take
              months, even years, to complete. But the result is not merely a
              floor covering—it is a work of art, a cultural artifact, a piece
              of living history.
            </p>
          </div>
        </div>

        {/* Craft Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {craftPoints.map((point, index) => (
            <div
              key={index}
              className="bg-ivory-cream p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <h3 className="font-serif text-2xl md:text-3xl text-indigo-deep mb-4">
                {point.title}
              </h3>
              <p className="font-sans text-indigo-deep/70 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

