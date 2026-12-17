export default function CommunityVoiceSection() {
  return (
    <section id="community-voice" className="bg-sand py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="section-label text-brown">Community Voice</p>

          <h2 className="font-serif text-forest text-4xl lg:text-5xl font-semibold mb-5">
            Development Code
          </h2>

          <p className="font-sans text-forest text-base max-w-xl mx-auto leading-relaxed">
            Review the draft Development Code and accompanying
            Fact Sheet and FAQ to learn more about the proposed
            regulations for Richland Parish.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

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

        </div>
      </div>
    </section>
  )
}
