const Media = () => {
  const bioVersions = {
    short: `[Author Name] is an award-winning author known for crafting deeply moving stories that explore themes of self-discovery, human connection, and personal growth. With [X] published novels, [they] have touched the lives of readers worldwide.`,
    long: `[Author Name] is an award-winning author whose work has been celebrated for its emotional depth, beautiful prose, and unforgettable characters. Born and raised in [location], [they] discovered a passion for storytelling at an early age, inspired by the rich oral traditions of [their] family and community.

After earning a degree in English Literature from [University], [they] spent several years working as a journalist, honing [their] craft and learning to capture the essence of human experience in words. It was during this time that [they] began writing [their] first novel, a process that would launch [their] career as a fiction writer.

[Their] debut novel, published in [year], received critical acclaim and established [them] as a voice to watch in contemporary literature. Since then, [they] have published [X] novels, each exploring different aspects of the human condition while maintaining [their] signature style of lyrical prose and deeply empathetic character development.

[Their] work has been featured in major publications including The New York Times, The Guardian, and Literary Review, and [they] have received numerous awards including the Literary Excellence Award and the Readers' Choice Award for Best Fiction.

When not writing, [they] can be found exploring nature, reading voraciously, or spending time with [their] family. [They] believe in the power of literature to inspire, heal, and transform, and [they] are committed to creating stories that matter.`
  }

  const pressReleases = [
    {
      id: 1,
      title: "Award-Winning Author Announces New Novel",
      date: "2023-11-01",
      file: "press-release-1.pdf"
    },
    {
      id: 2,
      title: "Book Tour Dates Announced for Fall 2023",
      date: "2023-09-15",
      file: "press-release-2.pdf"
    },
    {
      id: 3,
      title: "Author Wins Literary Excellence Award",
      date: "2023-06-20",
      file: "press-release-3.pdf"
    },
  ]

  const interviewHighlights = [
    {
      id: 1,
      title: "The Writing Process: An Interview with [Author Name]",
      publication: "Literary Review",
      date: "2023-10-15",
      excerpt: "In this in-depth interview, [Author Name] discusses [their] writing process, sources of inspiration, and the themes that run through [their] work..."
    },
    {
      id: 2,
      title: "Finding Your Voice: A Conversation with [Author Name]",
      publication: "Writer's Digest",
      date: "2023-09-20",
      excerpt: "[Author Name] shares insights on character development, the importance of reading widely, and advice for aspiring writers..."
    },
    {
      id: 3,
      title: "The Journey Within: Author Q&A",
      publication: "BookPage",
      date: "2023-08-10",
      excerpt: "The author discusses [their] latest novel, the inspiration behind it, and what [they] hope readers will take away from the story..."
    },
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-4">Media & Press Kit</h1>
          <p className="font-body text-xl text-charcoal/80 max-w-2xl mx-auto">
            Resources for media professionals, journalists, and book reviewers.
          </p>
        </div>

        {/* Author Bios */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Author Biography</h2>
          <div className="space-y-8">
            <div className="bg-beige p-8 rounded-lg">
              <h3 className="font-heading text-xl text-dark-green mb-4">Short Bio (50 words)</h3>
              <p className="font-body text-charcoal/80 leading-relaxed">{bioVersions.short}</p>
              <button
                onClick={() => navigator.clipboard.writeText(bioVersions.short)}
                className="mt-4 text-dark-green hover:text-charcoal font-body text-sm underline transition-colors"
              >
                Copy to Clipboard
              </button>
            </div>
            <div className="bg-cream p-8 rounded-lg">
              <h3 className="font-heading text-xl text-dark-green mb-4">Long Bio (200 words)</h3>
              <p className="font-body text-charcoal/80 leading-relaxed">{bioVersions.long}</p>
              <button
                onClick={() => navigator.clipboard.writeText(bioVersions.long)}
                className="mt-4 text-dark-green hover:text-charcoal font-body text-sm underline transition-colors"
              >
                Copy to Clipboard
              </button>
            </div>
          </div>
        </section>

        {/* High-Resolution Photos */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Author Photos</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((num) => (
              <div key={num} className="bg-beige rounded-lg overflow-hidden">
                <img
                  src={`https://via.placeholder.com/400x500/F5F1E8/2D5016?text=Author+Photo+${num}`}
                  alt={`Author photo ${num}`}
                  className="w-full h-auto"
                />
                <div className="p-4 text-center">
                  <a
                    href="#"
                    className="text-dark-green hover:text-charcoal font-body text-sm underline transition-colors"
                  >
                    Download High-Res
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Book Covers */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Book Covers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="bg-beige rounded-lg overflow-hidden">
                <img
                  src={`https://via.placeholder.com/300x450/F5F1E8/2D5016?text=Book+${num}`}
                  alt={`Book cover ${num}`}
                  className="w-full h-auto"
                />
                <div className="p-4 text-center">
                  <a
                    href="#"
                    className="text-dark-green hover:text-charcoal font-body text-sm underline transition-colors"
                  >
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Press Releases */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Press Releases</h2>
          <div className="space-y-4">
            {pressReleases.map((release) => (
              <div
                key={release.id}
                className="bg-beige p-6 rounded-lg flex items-center justify-between hover:bg-cream transition-colors"
              >
                <div>
                  <h3 className="font-heading text-xl text-dark-green mb-2">{release.title}</h3>
                  <p className="text-sm text-charcoal/60">
                    {new Date(release.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
                <a
                  href="#"
                  className="bg-dark-green text-cream px-6 py-2 rounded font-body text-sm hover:bg-charcoal transition-colors"
                >
                  Download PDF
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Interview Highlights */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Interview Highlights</h2>
          <div className="space-y-6">
            {interviewHighlights.map((interview) => (
              <div
                key={interview.id}
                className="bg-cream border-l-4 border-dark-green p-6 rounded-lg"
              >
                <h3 className="font-heading text-xl text-dark-green mb-2">{interview.title}</h3>
                <p className="text-sm text-charcoal/60 mb-3">
                  {interview.publication} • {new Date(interview.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <p className="font-body text-charcoal/80 mb-4">{interview.excerpt}</p>
                <a
                  href="#"
                  className="text-dark-green hover:text-charcoal font-body text-sm underline transition-colors"
                >
                  Read Full Interview →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Download Press Kit */}
        <section className="max-w-4xl mx-auto bg-dark-green text-cream p-12 rounded-lg text-center">
          <h2 className="font-display text-3xl mb-4">Download Complete Press Kit</h2>
          <p className="font-body text-lg mb-8 text-cream/90">
            Get everything you need in one convenient package: author bios, high-resolution photos, book covers, press releases, and more.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="bg-cream text-dark-green px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-beige transition-colors"
            >
              Download ZIP
            </a>
            <a
              href="#"
              className="border-2 border-cream text-cream px-8 py-3 rounded font-body uppercase tracking-wide hover:bg-cream hover:text-dark-green transition-colors"
            >
              Download PDF
            </a>
          </div>
        </section>

        {/* Contact for Media */}
        <section className="max-w-4xl mx-auto mt-16 text-center">
          <h2 className="font-heading text-2xl text-dark-green mb-4">Media Inquiries</h2>
          <p className="font-body text-charcoal/80 mb-6">
            For interview requests, review copies, or additional media materials, please contact:
          </p>
          <div className="bg-beige p-6 rounded-lg inline-block">
            <p className="font-body text-charcoal/80">
              <strong>Email:</strong> media@authorwebsite.com<br />
              <strong>Phone:</strong> (555) 123-4567
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Media

