const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "A masterpiece of storytelling that kept me turning pages late into the night. The characters are so well-developed, I felt like I knew them personally.",
      author: "Sarah Johnson",
      role: "Book Reviewer",
      rating: 5,
      source: "Goodreads"
    },
    {
      id: 2,
      text: "Beautifully written with characters that feel like old friends. This book will stay with me for a long time.",
      author: "Michael Chen",
      role: "Literary Critic",
      rating: 5,
      source: "The Literary Review"
    },
    {
      id: 3,
      text: "This book changed my perspective on life. Truly inspiring! I've recommended it to everyone I know.",
      author: "Emily Davis",
      role: "Reader",
      rating: 5,
      source: "Amazon"
    },
    {
      id: 4,
      text: "The prose is lyrical, the plot is engaging, and the themes are thought-provoking. A must-read for anyone who loves literary fiction.",
      author: "David Thompson",
      role: "Book Blogger",
      rating: 5,
      source: "BookPage"
    },
    {
      id: 5,
      text: "I couldn't put this book down! The author has a gift for creating emotional connections between readers and characters.",
      author: "Lisa Martinez",
      role: "Reader",
      rating: 5,
      source: "Goodreads"
    },
    {
      id: 6,
      text: "A beautifully crafted story that explores deep themes with grace and sensitivity. The writing is exquisite.",
      author: "Robert Williams",
      role: "Literary Critic",
      rating: 5,
      source: "The Guardian"
    },
    {
      id: 7,
      text: "This is the kind of book that makes you think, feel, and reflect. I've read it twice and found new insights each time.",
      author: "Jennifer Lee",
      role: "Book Club Member",
      rating: 5,
      source: "Amazon"
    },
    {
      id: 8,
      text: "The author's ability to capture human emotion is remarkable. This book moved me to tears and filled me with hope.",
      author: "James Anderson",
      role: "Reader",
      rating: 5,
      source: "Goodreads"
    },
  ]

  const influencerQuotes = [
    {
      id: 1,
      text: "One of the most compelling voices in contemporary literature. This author has a unique ability to weave together complex narratives with emotional depth.",
      author: "Literary Review Magazine",
      logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=LR"
    },
    {
      id: 2,
      text: "A rising star in the literary world. Their work demonstrates a mastery of character development and narrative structure.",
      author: "The New York Times Book Review",
      logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=NYT"
    },
    {
      id: 3,
      text: "This author writes with such authenticity and heart that readers can't help but be drawn into their stories.",
      author: "BookPage",
      logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=BP"
    },
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Testimonials & Reviews</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            See what readers, critics, and fellow authors are saying about my work.
          </p>
        </div>

        {/* Goodreads Rating Embed */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="bg-beige p-8 rounded-lg text-center">
            <h2 className="font-heading text-2xl text-dark-green mb-4">Goodreads Ratings</h2>
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="text-5xl font-display text-dark-green">4.8</div>
              <div>
                <div className="text-yellow-500 text-2xl mb-1">★★★★★</div>
                <p className="text-sm text-charcoal/60">Based on 1,234 ratings</p>
              </div>
            </div>
            <a
              href="#"
              className="text-dark-green hover:text-charcoal font-body underline transition-colors"
            >
              View on Goodreads →
            </a>
          </div>
        </section>

        {/* Reader Reviews */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Reader Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-cream border-l-4 border-dark-green p-6 rounded-lg"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-yellow-500">
                    {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
                  </div>
                  <span className="text-xs text-charcoal/60">({testimonial.source})</span>
                </div>
                <p className="font-body text-charcoal/80 italic mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-heading font-semibold text-dark-green">{testimonial.author}</p>
                  <p className="text-sm text-charcoal/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Influencer / Critic Quotes */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Critical Acclaim</h2>
          <div className="space-y-6">
            {influencerQuotes.map((quote) => (
              <div
                key={quote.id}
                className="bg-beige p-8 rounded-lg"
              >
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <img
                    src={quote.logo}
                    alt={quote.author}
                    className="w-32 h-12 object-contain opacity-70"
                  />
                  <div className="flex-grow">
                    <p className="font-body text-lg text-charcoal/80 italic mb-4">"{quote.text}"</p>
                    <p className="font-heading text-dark-green">— {quote.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Review Links */}
        <section className="max-w-4xl mx-auto bg-dark-green text-cream p-12 rounded-lg text-center">
          <h2 className="font-display text-3xl mb-4">Read More Reviews</h2>
          <p className="font-body text-lg mb-8 text-cream/90">
            Check out what readers are saying on these platforms:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="bg-cream text-dark-green px-6 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
            >
              Goodreads
            </a>
            <a
              href="#"
              className="bg-cream text-dark-green px-6 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
            >
              Amazon
            </a>
            <a
              href="#"
              className="bg-cream text-dark-green px-6 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
            >
              BookBub
            </a>
            <a
              href="#"
              className="bg-cream text-dark-green px-6 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
            >
              Barnes & Noble
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Testimonials

