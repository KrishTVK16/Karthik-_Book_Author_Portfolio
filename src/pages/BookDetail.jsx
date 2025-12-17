import { useParams, Link } from 'react-router-dom'

const BookDetail = () => {
  const { id } = useParams()

  // In a real app, this would fetch from an API
  const book = {
    id: 1,
    title: "The Journey Within",
    cover: "https://via.placeholder.com/400x600/F5F1E8/2D5016?text=Book+Cover",
    description: "A captivating tale of self-discovery and adventure that takes readers on an unforgettable journey through the human spirit.",
    genre: "Literary Fiction",
    rating: 4.8,
    reviews: 124,
    year: "2023",
    pages: 384,
    isbn: "978-0-123456-78-9",
    synopsis: `In "The Journey Within," we follow the story of Sarah, a successful corporate lawyer who finds herself at a crossroads in life. After years of chasing success and validation, she realizes that she's lost touch with who she truly is. When her grandmother passes away, leaving behind a mysterious journal and a map to a place she's never heard of, Sarah embarks on a journey that will change everything.

This deeply moving novel explores themes of self-discovery, the importance of family legacy, and the courage it takes to follow your heart. As Sarah travels through remote villages and ancient landscapes, she uncovers not just her grandmother's secrets, but her own hidden strengths and desires.

With beautiful prose and unforgettable characters, "The Journey Within" is a story about finding yourself when you feel most lost, about the power of connection across generations, and about the journey we all must take to become who we're meant to be.`,
    authorNotes: `This book was born from my own journey of self-discovery. After years of feeling disconnected from my true passions, I found myself questioning everything I thought I knew about success and happiness. Writing this story became a way for me to explore those questions and, in the process, find some answers.

The character of Sarah is inspired by so many people I've met who are successful by society's standards but feel empty inside. I wanted to write a story that would resonate with anyone who's ever felt lost, who's ever wondered if there's more to life than what they're currently experiencing.

I hope this book inspires you to take your own journey, whatever that may look like. Remember, the most important journey is the one you take within yourself.`,
    relatedBooks: [
      { id: 2, title: "Echoes of Tomorrow", cover: "https://via.placeholder.com/200x300/F5F1E8/2D5016?text=Book+2" },
      { id: 3, title: "Whispers in the Wind", cover: "https://via.placeholder.com/200x300/F5F1E8/2D5016?text=Book+3" },
    ],
    readerReviews: [
      {
        id: 1,
        author: "Jane Smith",
        rating: 5,
        text: "This book touched my soul. I found myself in Sarah's journey and came away feeling inspired to make changes in my own life.",
        date: "2023-10-15"
      },
      {
        id: 2,
        author: "Robert Johnson",
        rating: 5,
        text: "Beautifully written with characters that feel real and relatable. The descriptions are so vivid, I felt like I was traveling alongside Sarah.",
        date: "2023-10-10"
      },
      {
        id: 3,
        author: "Maria Garcia",
        rating: 4,
        text: "A thoughtful exploration of what it means to find yourself. The pacing is perfect, and the ending is both satisfying and thought-provoking.",
        date: "2023-10-05"
      },
    ]
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Book Header */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full md:w-80 h-auto rounded-lg shadow-xl"
              />
            </div>
            <div className="flex-grow">
              <p className="text-sm text-charcoal/60 uppercase tracking-wide mb-2">{book.genre}</p>
              <h1 className="font-display text-4xl md:text-5xl text-dark-green mb-4">{book.title}</h1>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500 text-xl">★★★★★</span>
                  <span className="text-charcoal/70">{book.rating} ({book.reviews} reviews)</span>
                </div>
              </div>
              <div className="space-y-2 mb-6 text-charcoal/70">
                <p><span className="font-semibold">Published:</span> {book.year}</p>
                <p><span className="font-semibold">Pages:</span> {book.pages}</p>
                <p><span className="font-semibold">ISBN:</span> {book.isbn}</p>
              </div>
              <p className="font-body text-lg text-charcoal/80 mb-8">{book.description}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#"
                  className="bg-dark-green text-cream px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-charcoal transition-colors"
                >
                  Buy on Amazon
                </a>
                <a
                  href="#"
                  className="bg-charcoal text-cream px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-dark-green transition-colors"
                >
                  Buy on Kindle
                </a>
                <a
                  href="#"
                  className="border-2 border-dark-green text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-dark-green hover:text-cream transition-colors"
                >
                  Buy on Audible
                </a>
                <a
                  href="#"
                  className="border-2 border-dark-green text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-dark-green hover:text-cream transition-colors"
                >
                  Download Sample
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full Synopsis */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-6">Synopsis</h2>
          <div className="font-body text-lg text-charcoal/80 leading-relaxed whitespace-pre-line">
            {book.synopsis}
          </div>
        </section>

        {/* Author Notes */}
        <section className="max-w-4xl mx-auto mb-16 bg-beige p-8 rounded-lg">
          <h2 className="font-heading text-3xl text-dark-green mb-6">Author's Note</h2>
          <div className="font-body text-lg text-charcoal/80 leading-relaxed whitespace-pre-line">
            {book.authorNotes}
          </div>
        </section>

        {/* Reader Reviews */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8">Reader Reviews</h2>
          <div className="space-y-6">
            {book.readerReviews.map((review) => (
              <div
                key={review.id}
                className="bg-cream border-l-4 border-dark-green p-6 rounded-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-heading font-semibold text-dark-green">{review.author}</p>
                    <p className="text-sm text-charcoal/60">{review.date}</p>
                  </div>
                  <div className="text-yellow-500">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
                <p className="font-body text-charcoal/80">{review.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href="#"
              className="text-dark-green hover:text-charcoal font-body underline transition-colors"
            >
              Read More Reviews on Goodreads
            </a>
          </div>
        </section>

        {/* Related Books */}
        <section className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {book.relatedBooks.map((relatedBook) => (
              <Link
                key={relatedBook.id}
                to={`/books/${relatedBook.id}`}
                className="group"
              >
                <img
                  src={relatedBook.cover}
                  alt={relatedBook.title}
                  className="w-full h-auto rounded-lg shadow-md group-hover:shadow-xl transition-shadow mb-3"
                />
                <p className="font-heading text-center text-dark-green group-hover:text-charcoal transition-colors">
                  {relatedBook.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default BookDetail

