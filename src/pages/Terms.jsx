const Terms = () => {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-5xl md:text-6xl text-dark-green mb-8 text-center">Terms & Conditions</h1>
          <p className="text-sm text-charcoal/60 mb-12 text-center">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="space-y-8 font-body text-charcoal/80 leading-relaxed">
            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Agreement to Terms</h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to these terms, please do not use this website.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Use License</h2>
              <p className="mb-3">Permission is granted to temporarily access the materials on this website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Intellectual Property</h2>
              <p>
                All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of 
                [Author Name] or its content suppliers and is protected by copyright, trademark, and other intellectual property laws. 
                You may not reproduce, distribute, modify, or create derivative works from any content without express written permission.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">User Content</h2>
              <p>
                If you submit comments, reviews, or other content to this website, you grant us a non-exclusive, royalty-free, perpetual, 
                and worldwide license to use, reproduce, modify, and distribute such content. You represent that you have the right to grant this license.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Disclaimer</h2>
              <p>
                The materials on this website are provided on an 'as is' basis. [Author Name] makes no warranties, expressed or implied, 
                and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of 
                merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Limitations</h2>
              <p>
                In no event shall [Author Name] or its suppliers be liable for any damages (including, without limitation, damages for loss 
                of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website, 
                even if [Author Name] or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Accuracy of Materials</h2>
              <p>
                The materials appearing on this website could include technical, typographical, or photographic errors. [Author Name] does 
                not warrant that any of the materials on its website are accurate, complete, or current. We may make changes to the materials 
                contained on the website at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Links</h2>
              <p>
                [Author Name] has not reviewed all of the sites linked to this website and is not responsible for the contents of any such 
                linked site. The inclusion of any link does not imply endorsement by [Author Name]. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Modifications</h2>
              <p>
                [Author Name] may revise these terms of service for its website at any time without notice. By using this website you are 
                agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of [Your Jurisdiction] and you 
                irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-2xl text-dark-green mb-4">Contact Information</h2>
              <p>
                If you have any questions about these Terms & Conditions, please contact us at:
              </p>
              <div className="bg-beige p-6 rounded-lg mt-4">
                <p>
                  <strong>Email:</strong> legal@authorwebsite.com<br />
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

export default Terms

