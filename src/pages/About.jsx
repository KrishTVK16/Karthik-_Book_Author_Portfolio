const About = () => {
  const awards = [
    { id: 1, title: "Literary Excellence Award", year: "2023", organization: "National Book Foundation" },
    { id: 2, title: "Best Fiction Novel", year: "2022", organization: "Readers' Choice Awards" },
    { id: 3, title: "Outstanding Debut Author", year: "2020", organization: "Book Critics Circle" },
  ]

  const mediaLogos = [
    { id: 1, name: "The New York Times", logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=NYT" },
    { id: 2, name: "The Guardian", logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=Guardian" },
    { id: 3, name: "Literary Review", logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=LR" },
    { id: 4, name: "BookPage", logo: "https://via.placeholder.com/150x50/F5F1E8/2D5016?text=BP" },
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-6">About the Author</h1>
          <div className="w-24 h-1 bg-dark-green mx-auto mb-8"></div>
        </div>

        {/* Full Biography */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img
              src="https://via.placeholder.com/300x400/F5F1E8/2D5016?text=Author+Photo"
              alt="Author"
              className="w-full md:w-80 h-auto rounded-lg shadow-lg"
            />
            <div className="flex-grow">
              <h2 className="font-heading text-3xl text-dark-green mb-6">Full Biography</h2>
              <div className="space-y-4 font-body text-lg text-charcoal/80 leading-relaxed">
                <p>
                  Born and raised in a small town where stories were passed down through generations, 
                  I discovered my passion for writing at an early age. My grandmother's tales of adventure 
                  and my father's collection of classic literature sparked something within me that would 
                  shape my entire future.
                </p>
                <p>
                  After earning my degree in English Literature, I spent several years working as a 
                  journalist, honing my craft and learning to capture the essence of human experience 
                  in words. It was during this time that I began writing my first novel, a process that 
                  would take me on a journey of self-discovery and creative exploration.
                </p>
                <p>
                  My writing is deeply influenced by the works of literary giants who came before me, 
                  but I strive to bring a fresh perspective to timeless themes. I believe that every 
                  story has the power to connect us, to help us understand ourselves and others better, 
                  and to remind us of our shared humanity.
                </p>
                <p>
                  When I'm not writing, you'll find me exploring nature, reading voraciously, or 
                  spending time with my family. These experiences fuel my creativity and inspire the 
                  stories I tell.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Writing Journey */}
        <section className="max-w-4xl mx-auto mb-16 bg-beige p-8 rounded-lg">
          <h2 className="font-heading text-3xl text-dark-green mb-6">My Writing Journey</h2>
          <div className="space-y-6 font-body text-lg text-charcoal/80 leading-relaxed">
            <div>
              <h3 className="font-heading text-xl text-dark-green mb-2">The Beginning</h3>
              <p>
                My journey as a writer began in childhood, with scribbled stories in notebooks and 
                dreams of seeing my name on a book cover. Those early attempts, though imperfect, 
                taught me the joy of creation and the power of imagination.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl text-dark-green mb-2">Finding My Voice</h3>
              <p>
                Through years of practice, rejection, and perseverance, I gradually found my unique 
                voice. Each manuscript, each revision, each piece of feedback helped me grow not just 
                as a writer, but as a person.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl text-dark-green mb-2">Inspiration</h3>
              <p>
                I draw inspiration from everyday moments, from conversations overheard in coffee shops, 
                from the way light falls through a window, from the stories people share. Life itself 
                is my greatest muse, and I'm constantly observing, learning, and translating those 
                observations into stories.
              </p>
            </div>
          </div>
        </section>

        {/* Awards & Recognitions */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">Awards & Recognitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {awards.map((award) => (
              <div
                key={award.id}
                className="bg-cream border-2 border-dark-green/20 p-6 rounded-lg text-center hover:border-dark-green transition-colors"
              >
                <h3 className="font-heading text-xl text-dark-green mb-2">{award.title}</h3>
                <p className="font-body text-charcoal/70 mb-1">{award.organization}</p>
                <p className="font-body text-sm text-charcoal/60">{award.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Media Mentions */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="font-heading text-3xl text-dark-green mb-8 text-center">As Featured In</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {mediaLogos.map((media) => (
              <div
                key={media.id}
                className="flex items-center justify-center p-4 bg-beige rounded-lg hover:bg-cream transition-colors"
              >
                <img
                  src={media.logo}
                  alt={media.name}
                  className="max-w-full h-12 object-contain opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Personal Note */}
        <section className="max-w-4xl mx-auto bg-dark-green text-cream p-12 rounded-lg">
          <h2 className="font-display text-3xl mb-6 text-center">A Personal Note</h2>
          <div className="space-y-4 font-body text-lg leading-relaxed text-cream/95">
            <p>
              To my readers,
            </p>
            <p>
              Thank you for joining me on this journey. Every book I write is a piece of my heart, 
              and knowing that my words have found a home in your lives means everything to me.
            </p>
            <p>
              Writing is a solitary act, but reading is a shared experience. When you pick up one of 
              my books, we're connected across time and space, sharing in the same emotions, the same 
              discoveries, the same moments of wonder.
            </p>
            <p>
              I hope my stories bring you joy, comfort, and perhaps a new perspective. I hope they 
              make you laugh, cry, and think. Most of all, I hope they remind you of the beauty and 
              complexity of being human.
            </p>
            <p className="mt-6">
              With gratitude and warmth,
            </p>
            <p className="font-heading text-xl">
              [Your Name]
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About

