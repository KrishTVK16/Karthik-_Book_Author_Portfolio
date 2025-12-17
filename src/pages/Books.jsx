import { Link } from 'react-router-dom'
import { useState } from 'react'

const Books = () => {
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'

  const books = [
    {
      id: 1,
      title: "The Journey Within",
      cover: "https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+1",
      description: "A captivating tale of self-discovery and adventure that takes readers on an unforgettable journey through the human spirit.",
      genre: "Literary Fiction",
      rating: 4.8,
      reviews: 124,
      year: "2023"
    },
    {
      id: 2,
      title: "Echoes of Tomorrow",
      cover: "https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+2",
      description: "A thought-provoking exploration of time, memory, and the choices that shape our future.",
      genre: "Science Fiction",
      rating: 4.6,
      reviews: 89,
      year: "2022"
    },
    {
      id: 3,
      title: "Whispers in the Wind",
      cover: "https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+3",
      description: "A heartwarming story of love, loss, and the enduring power of hope in the face of adversity.",
      genre: "Contemporary Fiction",
      rating: 4.9,
      reviews: 156,
      year: "2021"
    },
    {
      id: 4,
      title: "The Last Light",
      cover: "https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+4",
      description: "An epic adventure set in a world where darkness threatens to consume everything, and one hero must find the courage to bring back the light.",
      genre: "Fantasy",
      rating: 4.7,
      reviews: 203,
      year: "2020"
    },
    {
      id: 5,
      title: "Secrets of the Heart",
      cover: "https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+5",
      description: "A mystery that unravels family secrets spanning generations, revealing truths that change everything.",
      genre: "Mystery",
      rating: 4.5,
      reviews: 98,
      year: "2019"
    },
    {
      id: 6,
      title: "Dawn of Dreams",
      cover: "https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+6",
      description: "A coming-of-age story about following your dreams, no matter how impossible they may seem.",
      genre: "Young Adult",
      rating: 4.8,
      reviews: 167,
      year: "2018"
    },
  ]

  const genres = ["All", "Literary Fiction", "Science Fiction", "Contemporary Fiction", "Fantasy", "Mystery", "Young Adult"]
  const [selectedGenre, setSelectedGenre] = useState("All")

  const filteredBooks = selectedGenre === "All" 
    ? books 
    : books.filter(book => book.genre === selectedGenre)

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">My Books</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            Explore my collection of stories, each one a journey into different worlds, emotions, and experiences.
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          {/* Genre Filter */}
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded font-body text-sm uppercase tracking-wide transition-colors ${
                  selectedGenre === genre
                    ? 'bg-dark-green text-cream'
                    : 'bg-beige text-charcoal hover:bg-cream'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'grid' ? 'bg-dark-green text-cream' : 'bg-beige text-charcoal hover:bg-cream'
              }`}
              aria-label="Grid view"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-dark-green text-cream' : 'bg-beige text-charcoal hover:bg-cream'
              }`}
              aria-label="List view"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Books Display */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-beige rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <Link to={`/books/${book.id}`}>
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-80 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="p-6">
                  <p className="text-sm text-charcoal/60 uppercase tracking-wide mb-2">{book.genre}</p>
                  <Link to={`/books/${book.id}`}>
                    <h3 className="font-heading text-2xl text-dark-green mb-2 hover:text-charcoal transition-colors">
                      {book.title}
                    </h3>
                  </Link>
                  <p className="font-body text-charcoal/80 mb-4 line-clamp-3">{book.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-500">★★★★★</span>
                      <span className="text-sm text-charcoal/70">{book.rating} ({book.reviews})</span>
                    </div>
                    <span className="text-sm text-charcoal/60">{book.year}</span>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="flex-1 bg-dark-green text-cream text-center px-4 py-2 rounded font-body text-sm hover:bg-charcoal transition-colors"
                    >
                      Buy Now
                    </a>
                    <Link
                      to={`/books/${book.id}`}
                      className="flex-1 border border-dark-green text-dark-green text-center px-4 py-2 rounded font-body text-sm hover:bg-dark-green hover:text-cream transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className="bg-beige rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  <Link to={`/books/${book.id}`} className="flex-shrink-0">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-32 h-48 object-cover rounded hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="flex-grow">
                    <p className="text-sm text-charcoal/60 uppercase tracking-wide mb-2">{book.genre} • {book.year}</p>
                    <Link to={`/books/${book.id}`}>
                      <h3 className="font-heading text-3xl text-dark-green mb-3 hover:text-charcoal transition-colors">
                        {book.title}
                      </h3>
                    </Link>
                    <p className="font-body text-charcoal/80 mb-4">{book.description}</p>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-yellow-500">★★★★★</span>
                        <span className="text-sm text-charcoal/70">{book.rating} ({book.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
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
                        Buy on Kindle
                      </a>
                      <Link
                        to={`/books/${book.id}`}
                        className="border border-dark-green text-dark-green px-6 py-2 rounded font-body text-sm hover:bg-dark-green hover:text-cream transition-colors"
                      >
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-xl text-charcoal/60">No books found in this genre.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Books

