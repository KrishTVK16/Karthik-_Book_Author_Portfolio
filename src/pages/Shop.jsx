import { Link } from 'react-router-dom'
import { useState } from 'react'

const Shop = () => {
  const products = [
    {
      id: 1,
      title: "Signed Copy - The Journey Within",
      type: "Signed Book",
      price: "$24.99",
      image: "https://via.placeholder.com/300x400/F5F1E8/2D5016?text=Signed+Book",
      description: "Get a personally signed copy of 'The Journey Within' with a custom message from the author."
    },
    {
      id: 2,
      title: "E-book Bundle - Complete Collection",
      type: "E-book",
      price: "$39.99",
      image: "https://via.placeholder.com/300x400/F5F1E8/2D5016?text=E-book+Bundle",
      description: "All six novels in digital format. Perfect for reading on any device."
    },
    {
      id: 3,
      title: "Audiobook - The Journey Within",
      type: "Audiobook",
      price: "$19.99",
      image: "https://via.placeholder.com/300x400/F5F1E8/2D5016?text=Audiobook",
      description: "Narrated by award-winning voice actor. Perfect for listening on the go."
    },
    {
      id: 4,
      title: "Author Merchandise - Tote Bag",
      type: "Merchandise",
      price: "$18.99",
      image: "https://via.placeholder.com/300x400/F5F1E8/2D5016?text=Tote+Bag",
      description: "Stylish canvas tote bag featuring book cover artwork. Perfect for book lovers!"
    },
    {
      id: 5,
      title: "Writing Course - Crafting Compelling Characters",
      type: "Course",
      price: "$79.99",
      image: "https://via.placeholder.com/300x400/F5F1E8/2D5016?text=Writing+Course",
      description: "Learn the art of character development in this comprehensive online writing course."
    },
    {
      id: 6,
      title: "Signed Book Bundle - All Novels",
      type: "Signed Book",
      price: "$129.99",
      image: "https://via.placeholder.com/300x400/F5F1E8/2D5016?text=Book+Bundle",
      description: "Complete collection of all six novels, each personally signed by the author."
    },
  ]

  const categories = ["All", "Signed Book", "E-book", "Audiobook", "Merchandise", "Course"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(product => product.type === selectedCategory)

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Shop</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            Signed copies, e-books, audiobooks, merchandise, and writing courses. Find something special for yourself or as a gift.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded font-body text-sm uppercase tracking-wide transition-colors ${
                selectedCategory === category
                  ? 'bg-dark-green text-cream'
                  : 'bg-beige text-charcoal hover:bg-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-beige rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <span className="text-xs text-charcoal/60 uppercase tracking-wide mb-2 block">{product.type}</span>
                <h3 className="font-heading text-xl text-dark-green mb-2">{product.title}</h3>
                <p className="font-body text-charcoal/80 mb-4 text-sm">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl text-dark-green">{product.price}</span>
                  <button className="bg-dark-green text-cream px-6 py-2 rounded font-body text-sm uppercase tracking-wide hover:bg-charcoal transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-xl text-charcoal/60">No products found in this category.</p>
          </div>
        )}

        {/* Additional Info */}
        <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-cream p-8 rounded-lg">
            <h3 className="font-heading text-xl text-dark-green mb-4">Shipping Information</h3>
            <p className="font-body text-charcoal/80">
              Signed books and merchandise ship within 5-7 business days. E-books and audiobooks are delivered instantly via email. International shipping available.
            </p>
          </div>
          <div className="bg-cream p-8 rounded-lg">
            <h3 className="font-heading text-xl text-dark-green mb-4">Gift Options</h3>
            <p className="font-body text-charcoal/80">
              Perfect for book lovers! We offer gift wrapping and can include a personalized message with signed copies. Gift cards also available.
            </p>
          </div>
        </div>

        {/* Note */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="font-body text-sm text-charcoal/60">
            For questions about orders or custom requests, please <Link to="/contact" className="text-dark-green hover:text-charcoal underline">contact us</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Shop

