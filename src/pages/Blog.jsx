import { Link } from 'react-router-dom'
import { useState } from 'react'

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "The Inspiration Behind 'The Journey Within'",
      excerpt: "Every story has a beginning, and mine started with a conversation in a coffee shop that changed everything...",
      category: "Writing Updates",
      date: "2023-11-15",
      image: "https://via.placeholder.com/600x400/F5F1E8/2D5016?text=Blog+Post+1",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Behind the Scenes: A Day in My Writing Life",
      excerpt: "People often ask me what a typical day looks like for a writer. The truth? There's no such thing as typical...",
      category: "Behind-the-Scenes",
      date: "2023-11-10",
      image: "https://via.placeholder.com/600x400/F5F1E8/2D5016?text=Blog+Post+2",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "5 Writing Tips I Wish I'd Known Earlier",
      excerpt: "After years of writing, I've learned a few things the hard way. Here are the tips that would have saved me countless hours...",
      category: "Writing Tips",
      date: "2023-11-05",
      image: "https://via.placeholder.com/600x400/F5F1E8/2D5016?text=Blog+Post+3",
      readTime: "8 min read"
    },
    {
      id: 4,
      title: "Announcing My Upcoming Book Tour",
      excerpt: "I'm thrilled to announce that I'll be traveling across the country to meet readers and share my latest work...",
      category: "Announcements",
      date: "2023-10-28",
      image: "https://via.placeholder.com/600x400/F5F1E8/2D5016?text=Blog+Post+4",
      readTime: "3 min read"
    },
    {
      id: 5,
      title: "The Power of Reading: Why Books Matter",
      excerpt: "In our fast-paced digital world, books remain one of the most powerful tools for connection and understanding...",
      category: "Thoughts",
      date: "2023-10-20",
      image: "https://via.placeholder.com/600x400/F5F1E8/2D5016?text=Blog+Post+5",
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "Character Development: Bringing Fictional People to Life",
      excerpt: "One of the most rewarding aspects of writing is watching characters evolve from vague ideas into fully realized people...",
      category: "Writing Tips",
      date: "2023-10-15",
      image: "https://via.placeholder.com/600x400/F5F1E8/2D5016?text=Blog+Post+6",
      readTime: "10 min read"
    },
  ]

  const categories = ["All", "Writing Updates", "Behind-the-Scenes", "Writing Tips", "Announcements", "Thoughts"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredPosts = selectedCategory === "All"
    ? posts
    : posts.filter(post => post.category === selectedCategory)

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Blog & Journal</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            Writing updates, behind-the-scenes stories, writing tips, and thoughts on the craft of storytelling.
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

        {/* Blog Posts */}
        <div className="max-w-4xl mx-auto space-y-12">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-beige rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-dark-green font-semibold uppercase tracking-wide">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-4 text-sm text-charcoal/60">
                    <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <h2 className="font-heading text-3xl text-dark-green mb-4 hover:text-charcoal transition-colors">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="font-body text-lg text-charcoal/80 mb-6 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-block text-dark-green hover:text-charcoal font-body font-semibold uppercase tracking-wide transition-colors"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="font-body text-xl text-charcoal/60">No posts found in this category.</p>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="max-w-4xl mx-auto mt-16 bg-dark-green text-cream p-12 rounded-lg text-center">
          <h2 className="font-display text-3xl mb-4">Never Miss a Post</h2>
          <p className="font-body text-lg mb-8 text-cream/90">
            Subscribe to my newsletter to get the latest blog posts, writing updates, and exclusive content delivered to your inbox.
          </p>
          <Link
            to="/newsletter"
            className="inline-block bg-cream text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
          >
            Subscribe Now
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Blog

