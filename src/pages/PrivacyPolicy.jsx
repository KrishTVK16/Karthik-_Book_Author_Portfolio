const PrivacyPolicy = () => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-8 text-center">Privacy Policy</h1>
          <p className="text-sm text-charcoal/60 mb-12 text-center">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="space-y-8 font-body text-charcoal/80 leading-relaxed">
            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Introduction</h2>
              <p>
                At [Author Name] ("we," "our," or "us"), we respect your privacy and are committed to protecting your personal data. 
                This privacy policy explains how we collect, use, and safeguard your information when you visit our website.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Information We Collect</h2>
              <p className="mb-3">We may collect the following types of information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Personal Information:</strong> Name, email address, and any other information you voluntarily provide when contacting us or subscribing to our newsletter.</li>
                <li><strong>Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent on pages, and referring websites.</li>
                <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience and analyze website traffic.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">How We Use Your Information</h2>
              <p className="mb-3">We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Send you newsletters and updates (with your consent)</li>
                <li>Respond to your inquiries and requests</li>
                <li>Improve our website and user experience</li>
                <li>Analyze website usage and trends</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Data Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-3">
                <li>With service providers who assist us in operating our website and conducting our business</li>
                <li>When required by law or to protect our rights</li>
                <li>With your explicit consent</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Your Rights</h2>
              <p className="mb-3">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Cookies</h2>
              <p>
                Our website uses cookies to enhance your experience. You can choose to disable cookies through your browser settings, 
                though this may affect website functionality.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, 
                alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. 
                We encourage you to review their privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Children's Privacy</h2>
              <p>
                Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page 
                and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Contact Us</h2>
              <p>
                If you have questions about this privacy policy or wish to exercise your rights, please contact us at:
              </p>
              <div className="bg-beige p-6 rounded-lg mt-4">
                <p>
                  <strong>Email:</strong> privacy@authorwebsite.com<br />
                  <strong>Address:</strong> [Your Address]
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy

