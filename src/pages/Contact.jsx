import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      inquiryType: 'general'
    })
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Get in Touch</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            I'd love to hear from you! Whether you have a question, want to collaborate, or just want to say hello.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-2xl text-dark-green mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="inquiryType" className="block font-body text-sm font-semibold text-charcoal mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded border border-charcoal/20 bg-cream font-body focus:outline-none focus:ring-2 focus:ring-dark-green"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="speaking">Speaking Engagement</option>
                    <option value="collaboration">Collaboration Request</option>
                    <option value="media">Media Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="name" className="block font-body text-sm font-semibold text-charcoal mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded border border-charcoal/20 bg-cream font-body focus:outline-none focus:ring-2 focus:ring-dark-green"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-body text-sm font-semibold text-charcoal mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded border border-charcoal/20 bg-cream font-body focus:outline-none focus:ring-2 focus:ring-dark-green"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block font-body text-sm font-semibold text-charcoal mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded border border-charcoal/20 bg-cream font-body focus:outline-none focus:ring-2 focus:ring-dark-green"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-body text-sm font-semibold text-charcoal mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 rounded border border-charcoal/20 bg-cream font-body focus:outline-none focus:ring-2 focus:ring-dark-green resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-dark-green text-cream px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-charcoal transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="font-heading text-2xl text-dark-green mb-6">Contact Information</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="font-heading text-lg text-dark-green mb-3">General Inquiries</h3>
                  <p className="font-body text-charcoal/80">
                    <strong>Email:</strong> hello@authorwebsite.com<br />
                    <strong>Phone:</strong> (555) 123-4567
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-lg text-dark-green mb-3">Agent / Publisher</h3>
                  <p className="font-body text-charcoal/80">
                    <strong>Literary Agency:</strong> [Agency Name]<br />
                    <strong>Agent:</strong> [Agent Name]<br />
                    <strong>Email:</strong> agent@literaryagency.com<br />
                    <strong>Phone:</strong> (555) 987-6543
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-lg text-dark-green mb-3">Speaking Engagements</h3>
                  <p className="font-body text-charcoal/80">
                    For book signings, author talks, workshops, and other speaking opportunities, please use the contact form and select "Speaking Engagement" as the inquiry type.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-lg text-dark-green mb-3">Collaboration Requests</h3>
                  <p className="font-body text-charcoal/80">
                    Interested in collaborating on a project? I'm always open to creative partnerships. Please use the contact form and select "Collaboration Request" as the inquiry type.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-lg text-dark-green mb-3">Media Inquiries</h3>
                  <p className="font-body text-charcoal/80">
                    For interview requests, review copies, or press materials, please visit the <a href="/media" className="text-dark-green hover:text-charcoal underline">Media & Press Kit</a> page or use the contact form and select "Media Inquiry" as the inquiry type.
                  </p>
                </div>

                <div className="bg-beige p-6 rounded-lg">
                  <p className="font-body text-sm text-charcoal/70">
                    <strong>Note:</strong> While I read every message, I may not be able to respond to all inquiries immediately. For urgent matters, please contact my agent directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact

