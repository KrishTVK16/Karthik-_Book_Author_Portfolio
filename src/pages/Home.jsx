import { Link } from 'react-router-dom'

const Home = () => {
  const featuredBook = {
    id: 1,
    title: "The Journey Within",
    cover: "https://via.placeholder.com/400x600/F5F1E8/2D5016?text=Book+Cover",
    description: "A captivating tale of self-discovery and adventure that takes readers on an unforgettable journey.",
    genre: "Literary Fiction",
    rating: 4.8,
    reviews: 124
  }

  const testimonials = [
    {
      id: 1,
      text: "A masterpiece of storytelling that kept me turning pages late into the night.",
      author: "Sarah Johnson",
      role: "Book Reviewer"
    },
    {
      id: 2,
      text: "Beautifully written with characters that feel like old friends.",
      author: "Michael Chen",
      role: "Literary Critic"
    },
    {
      id: 3,
      text: "This book changed my perspective on life. Truly inspiring!",
      author: "Emily Davis",
      role: "Reader"
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-beige to-cream py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-shrink-0">
              <img
                src="https://via.placeholder.com/300x300/F5F1E8/2D5016?text=Author+Photo"
                alt="Author"
                className="rounded-full w-64 h-64 object-cover border-4 border-dark-green shadow-lg"
              />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">
                Welcome to My World of Stories
              </h1>
              <p className="font-body text-xl text-charcoal/80 mb-6 max-w-2xl">
                Where words come alive and characters become friends. Join me on a journey through imagination, 
                emotion, and the human experience.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link
                  to="/books"
                  className="bg-dark-green text-cream px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-charcoal transition-colors"
                >
                  Explore Books
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-dark-green text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-dark-green hover:text-cream transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Book */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-center text-dark-green mb-12">Featured Book</h2>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center bg-beige p-8 rounded-lg shadow-md">
              <img
                src={featuredBook.cover}
                alt={featuredBook.title}
                className="w-48 h-72 object-cover rounded shadow-lg"
              />
              <div className="flex-grow">
                <h3 className="font-heading text-3xl text-dark-green mb-3">{featuredBook.title}</h3>
                <p className="text-sm text-charcoal/60 mb-2 uppercase tracking-wide">{featuredBook.genre}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500">★★★★★</span>
                  <span className="text-charcoal/70">{featuredBook.rating} ({featuredBook.reviews} reviews)</span>
                </div>
                <p className="font-body text-charcoal/80 mb-6">{featuredBook.description}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#"
                    className="bg-dark-green text-cream px-6 py-2 rounded font-body text-sm hover:bg-charcoal transition-colors"
                  >
                    Buy on Amazon
                  </a>
                  <a
                    href="#"
                    className="bg-charcoal text-cream px-6 py-2 rounded font-body text-sm hover:bg-dark-green transition-colors"
                  >
                    Buy on Flipkart
                  </a>
                  <Link
                    to={`/books/${featuredBook.id}`}
                    className="border border-dark-green text-dark-green px-6 py-2 rounded font-body text-sm hover:bg-dark-green hover:text-cream transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Author Bio */}
      <section className="py-16 bg-beige">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-4xl text-dark-green mb-6">About the Author</h2>
            <p className="font-body text-lg text-charcoal/80 leading-relaxed mb-6">
              With over a decade of writing experience, I've dedicated my life to crafting stories that resonate 
              with readers from all walks of life. My work explores themes of human connection, personal growth, 
              and the beauty found in everyday moments.
            </p>
            <p className="font-body text-lg text-charcoal/80 leading-relaxed mb-8">
              Each book is a labor of love, carefully woven with characters that feel real and stories that matter. 
              I believe in the power of literature to inspire, heal, and transform.
            </p>
            <Link
              to="/about"
              className="inline-block border-2 border-dark-green text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-dark-green hover:text-cream transition-colors"
            >
              Read Full Biography
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl text-center text-dark-green mb-12">What Readers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-beige p-6 rounded-lg shadow-md border-l-4 border-dark-green"
              >
                <p className="font-body text-charcoal/80 italic mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-heading font-semibold text-dark-green">{testimonial.author}</p>
                  <p className="text-sm text-charcoal/60">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/testimonials"
              className="text-dark-green hover:text-charcoal font-body underline transition-colors"
            >
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-dark-green text-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl mb-4">Stay Connected</h2>
            <p className="font-body text-lg mb-8 text-cream/90">
              Subscribe to my newsletter for writing updates, exclusive content, and behind-the-scenes stories.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-4 py-3 rounded text-charcoal font-body focus:outline-none focus:ring-2 focus:ring-cream"
              />
              <button
                type="submit"
                className="bg-cream text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-cream/70 mt-4">
              <Link to="/newsletter" className="underline hover:text-cream">
                Learn more about our newsletter
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Social Media Links */}
      <section className="py-12 bg-beige">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-6">
            <a
              href="#"
              className="text-dark-green hover:text-charcoal transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="#"
              className="text-dark-green hover:text-charcoal transition-colors"
              aria-label="Twitter"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a
              href="#"
              className="text-dark-green hover:text-charcoal transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
              </svg>
            </a>
            <a
              href="#"
              className="text-dark-green hover:text-charcoal transition-colors"
              aria-label="Goodreads"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.43 23.995c-1.736-.001-3.46-.315-5.082-.94-1.558-.598-2.96-1.48-4.153-2.6-1.19-1.118-2.14-2.443-2.81-3.9C-1.29 14.1-1.62 12.56-1.62 11c0-1.56.33-3.1.98-4.555.67-1.457 1.62-2.782 2.81-3.9C2.35 1.425 3.752.543 5.31-.055c1.622-.625 3.346-.94 5.082-.94 1.736 0 3.46.315 5.082.94 1.558.598 2.96 1.48 4.153 2.6 1.19 1.118 2.14 2.443 2.81 3.9.65 1.455.98 2.995.98 4.555 0 1.56-.33 3.1-.98 4.555-.67 1.457-1.62 2.782-2.81 3.9-1.193 1.12-2.595 2.002-4.153 2.6-1.622.625-3.346.94-5.082.94zm.57-22c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

