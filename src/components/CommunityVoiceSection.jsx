export default function CommunityVoiceSection() {
  return (
    <section id="community-voice" className="bg-sand py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="section-label text-brown">
            Unified Development Code
          </p>

          <h2 className="font-serif text-forest text-4xl lg:text-5xl font-semibold mb-5">
            Richland Parish Draft Interim Unified Development Code
          </h2>

          <p className="font-sans text-forest text-base max-w-3xl mx-auto leading-relaxed">
            Please submit questions and comments by mail, in-person drop
            off, email or phone.{" "}
            <strong>
              Social media comments will be logged but will not be notated
              as a formal comment or edit for the UDC.
            </strong>
          </p>

          <div className="font-sans text-forest text-base max-w-xl mx-auto mt-8 space-y-4 leading-relaxed">
            <div>
              <p className="font-semibold underline">Mail/Drop Off:</p>
              <p>Richland Parish Police Jury</p>
              <p>35 Lynn Gayle Robertson Rd</p>
              <p>Rayville, LA 71269</p>
            </div>

            <div>
              <p className="font-semibold underline">Email:</p>
              <a
                href="mailto:Contact@RootedinRichland.com"
                className="underline"
              >
                Contact@RootedinRichland.com
              </a>
            </div>

            <div>
              <p className="font-semibold underline">Phone:</p>
              <a href="tel:3185324609" className="underline">
                318-532-4609
              </a>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-ivory border border-forest/30 rounded-lg p-8 flex flex-col">
            <h3 className="font-serif text-forest text-2xl font-semibold mb-4">
              Draft Interim Development Code
            </h3>

            <p className="font-sans text-charcoal leading-relaxed mb-6 flex-grow">
              Review the proposed Interim Development Code
              for Richland Parish.
            </p>

            <a
              href={`${import.meta.env.BASE_URL}documents/DRAFT%20Richland%20Parish%20INTERIM%20Development%20Code%20122026%201.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center rounded-md"
            >
              View Draft Code (PDF)
            </a>
          </div>

          <div className="bg-ivory border border-forest/30 rounded-lg p-8 flex flex-col">
            <h3 className="font-serif text-forest text-2xl font-semibold mb-4">
              UDC Fact Sheet and FAQ
            </h3>

            <p className="font-sans text-charcoal leading-relaxed mb-6 flex-grow">
              Learn more about the Development Code through
              an overview and frequently asked questions.
            </p>

            <a
              href={`${import.meta.env.BASE_URL}documents/UDC%20Fact%20Sheet%20and%20FAQ.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center rounded-md"
            >
              View Fact Sheet and FAQ (PDF)
            </a>
          </div>

          <div className="bg-ivory border border-forest/30 rounded-lg p-8 flex flex-col">
            <h3 className="font-serif text-forest text-2xl font-semibold mb-4">
              Draft Existing Development Districts
            </h3>

            <p className="font-sans text-charcoal leading-relaxed mb-6 flex-grow">
              View the draft development districts map for
              Richland Parish. Open the full-resolution map
              in a new tab to zoom in on individual parcels.
            </p>

            <a
              href={`${import.meta.env.BASE_URL}documents/DevelopmentDistricts_122026.jpg`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center rounded-md"
            >
              View Full Map
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
