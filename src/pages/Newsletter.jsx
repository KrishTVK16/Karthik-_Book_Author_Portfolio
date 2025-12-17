import { useState } from 'react'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription here
    console.log('Newsletter subscription:', email)
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 5000)
  }

  const benefits = [
    {
      id: 1,
      title: "Exclusive Content",
      description: "Get access to behind-the-scenes stories, writing updates, and exclusive content not available anywhere else."
    },
    {
      id: 2,
      title: "Free Chapter Downloads",
      description: "Subscribers receive free sample chapters from upcoming books and exclusive short stories."
    },
    {
      id: 3,
      title: "Early Access",
      description: "Be the first to know about new book releases, cover reveals, and special announcements."
    },
    {
      id: 4,
      title: "Writing Tips & Insights",
      description: "Learn about the craft of writing, get writing tips, and insights into my creative process."
    },
    {
      id: 5,
      title: "Reader Community",
      description: "Join a community of fellow readers, participate in discussions, and connect with other book lovers."
    },
    {
      id: 6,
      title: "Special Offers",
      description: "Receive exclusive discounts on books, signed copies, and special merchandise."
    },
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Newsletter</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            Stay connected and never miss an update. Join my newsletter community today!
          </p>
        </div>

        {/* Subscription Form */}
        <section className="max-w-2xl mx-auto mb-16">
          <div className="bg-dark-green text-cream p-12 rounded-lg">
            <h2 className="font-display text-3xl mb-4 text-center">Subscribe Now</h2>
            <p className="font-body text-lg mb-8 text-center text-cream/90">
              Get the latest updates, exclusive content, and free chapters delivered to your inbox.
            </p>
            {subscribed ? (
              <div className="bg-cream text-dark-green p-6 rounded-lg text-center">
                <p className="font-body text-lg font-semibold">Thank you for subscribing!</p>
                <p className="font-body text-sm mt-2">Check your email to confirm your subscription.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-4 py-3 rounded text-charcoal font-body focus:outline-none focus:ring-2 focus:ring-cream"
                />
                <button
                  type="submit"
                  className="w-full bg-cream text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
                >
                  Subscribe
                </button>
                <p className="text-sm text-cream/70 text-center">
                  By subscribing, you agree to receive emails from me. You can unsubscribe at any time.
                </p>
              </form>
            )}
          </div>
        </section>

        {/* Benefits */}
        <section className="max-w-6xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">What You'll Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.id}
                className="bg-beige p-6 rounded-lg hover:bg-cream transition-colors"
              >
                <h3 className="font-heading text-xl text-dark-green mb-3">{benefit.title}</h3>
                <p className="font-body text-charcoal/80">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Free Chapter / Ebook Giveaway */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="bg-beige p-12 rounded-lg text-center">
            <h2 className="font-display text-3xl text-dark-green mb-4">Free Chapter Download</h2>
            <p className="font-body text-lg text-charcoal/80 mb-8">
              New subscribers receive a free sample chapter from my latest book. Download it instantly after subscribing!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <img
                src="https://via.placeholder.com/200x300/F5F1E8/2D5016?text=Free+Chapter"
                alt="Free chapter"
                className="w-32 h-48 object-cover rounded shadow-lg"
              />
              <div className="text-left">
                <h3 className="font-heading text-xl text-dark-green mb-2">Sample Chapter: "The Journey Within"</h3>
                <p className="font-body text-charcoal/80 mb-4">
                  Get a taste of my latest novel with this exclusive sample chapter. Experience the story that readers are calling "life-changing."
                </p>
                <a
                  href="#"
                  className="inline-block bg-dark-green text-cream px-6 py-3 rounded font-body uppercase tracking-wide hover:bg-charcoal transition-colors"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Reader Community Updates */}
        <section className="max-w-4xl mx-auto bg-cream p-12 rounded-lg">
          <h2 className="font-heading text-3xl text-dark-green mb-6 text-center">Join Our Reader Community</h2>
          <div className="space-y-4 font-body text-lg text-charcoal/80">
            <p>
              When you subscribe to my newsletter, you're not just getting updates—you're joining a community of passionate readers who love great stories.
            </p>
            <p>
              Our newsletter community is a place where we share:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Book recommendations and reading lists</li>
              <li>Discussion questions for book clubs</li>
              <li>Exclusive Q&A sessions with me</li>
              <li>Reader spotlights and community stories</li>
              <li>Writing updates and behind-the-scenes content</li>
            </ul>
            <p className="mt-4">
              I love hearing from readers, so don't hesitate to reply to any newsletter email with your thoughts, questions, or just to say hello!
            </p>
          </div>
        </section>

        {/* Privacy Note */}
        <section className="max-w-4xl mx-auto mt-12 text-center">
          <p className="font-body text-sm text-charcoal/60">
            Your privacy is important to me. I'll never share your email address with third parties. 
            You can unsubscribe at any time. <a href="/privacy" className="text-dark-green hover:text-charcoal underline">Read our Privacy Policy</a>.
          </p>
        </section>
      </div>
    </div>
  )
}

export default Newsletter

