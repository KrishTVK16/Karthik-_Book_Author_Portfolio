const Events = () => {
  const events = [
    {
      id: 1,
      title: "Book Signing at Central Library",
      type: "Book Signing",
      date: "2024-01-15",
      time: "2:00 PM - 4:00 PM",
      location: "Central Library, Main Street, City",
      description: "Join me for an afternoon of book signing and conversation. I'll be signing copies of all my books and chatting with readers about my latest work.",
      registration: "https://example.com/register/1"
    },
    {
      id: 2,
      title: "Author Talk: The Art of Storytelling",
      type: "Author Talk",
      date: "2024-02-10",
      time: "7:00 PM - 8:30 PM",
      location: "Community Center, Downtown",
      description: "An engaging talk about the craft of writing, the inspiration behind my stories, and the journey of becoming a published author. Q&A session included.",
      registration: "https://example.com/register/2"
    },
    {
      id: 3,
      title: "Writing Workshop: Character Development",
      type: "Workshop",
      date: "2024-03-05",
      time: "10:00 AM - 12:00 PM",
      location: "Online via Zoom",
      description: "A hands-on workshop for aspiring writers focusing on creating compelling, three-dimensional characters that readers will remember long after they finish the book.",
      registration: "https://example.com/register/3"
    },
    {
      id: 4,
      title: "Literary Festival Panel Discussion",
      type: "Panel Discussion",
      date: "2024-04-20",
      time: "3:00 PM - 4:30 PM",
      location: "City Convention Center",
      description: "Participating in a panel discussion on 'Contemporary Fiction in the Digital Age' with fellow authors. Book signing to follow.",
      registration: "https://example.com/register/4"
    },
    {
      id: 5,
      title: "Online Webinar: From Idea to Publication",
      type: "Webinar",
      date: "2024-05-12",
      time: "6:00 PM - 7:30 PM",
      location: "Online",
      description: "A comprehensive webinar covering the entire journey from initial idea to published book, including writing, editing, finding an agent, and navigating the publishing world.",
      registration: "https://example.com/register/5"
    },
  ]

  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date())
  const pastEvents = events.filter(event => new Date(event.date) < new Date())

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Events & Appearances</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            Join me at book signings, author talks, workshops, and literary events. I'd love to meet you!
          </p>
        </div>

        {/* Upcoming Events */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8">Upcoming Events</h2>
          {upcomingEvents.length > 0 ? (
            <div className="space-y-6">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-beige rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <span className="inline-block bg-dark-green text-cream px-3 py-1 rounded text-sm font-body uppercase tracking-wide mb-3">
                          {event.type}
                        </span>
                        <h3 className="font-heading text-2xl text-dark-green mb-2">{event.title}</h3>
                        <div className="space-y-1 text-charcoal/70 font-body">
                          <p className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {event.time}
                          </p>
                          <p className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {event.location}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="font-body text-charcoal/80 mb-6 leading-relaxed">{event.description}</p>
                    <a
                      href={event.registration}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-dark-green text-cream px-6 py-3 rounded font-body uppercase tracking-wide hover:bg-charcoal transition-colors"
                    >
                      Register Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-beige p-12 rounded-lg text-center">
              <p className="font-body text-xl text-charcoal/60">No upcoming events scheduled at this time.</p>
              <p className="font-body text-charcoal/60 mt-2">Check back soon or subscribe to my newsletter for updates!</p>
            </div>
          )}
        </section>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <section className="max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl text-dark-green mb-8">Past Events</h2>
            <div className="space-y-6">
              {pastEvents.map((event) => (
                <div
                  key={event.id}
                  className="bg-cream border-l-4 border-dark-green p-6 rounded-lg opacity-75"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <span className="inline-block bg-charcoal/20 text-charcoal px-3 py-1 rounded text-sm font-body uppercase tracking-wide mb-3">
                        {event.type}
                      </span>
                      <h3 className="font-heading text-xl text-dark-green mb-2">{event.title}</h3>
                      <p className="text-sm text-charcoal/60 font-body">
                        {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} • {event.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Speaking Engagement Inquiries */}
        <section className="max-w-4xl mx-auto mt-16 bg-dark-green text-cream p-12 rounded-lg">
          <h2 className="font-display text-3xl mb-4 text-center">Speaking Engagement Inquiries</h2>
          <p className="font-body text-lg mb-8 text-center text-cream/90">
            Interested in having me speak at your event, book club, or literary festival? I'd love to hear from you!
          </p>
          <div className="text-center">
            <a
              href="/contact"
              className="inline-block bg-cream text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
            >
              Contact Me
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Events

