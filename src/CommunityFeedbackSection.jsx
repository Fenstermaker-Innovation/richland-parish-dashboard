import { useState } from "react"
import CommunityFeedbackMap from "./components/CommunityFeedbackMap.jsx"

export default function CommunityFeedbackSection() {
  const [activeSurvey, setActiveSurvey] = useState(null)

  const surveys = {
    A: {
      title: "Community Priorities Survey",
      url: "https://arcg.is/05HCSD0"
    },
    B: {
      title: "Interactive Mapping Survey",
      url: "https://arcg.is/1OvKn03"
    }
  }

  const toggleSurvey = (survey) => {
    setActiveSurvey(current => current === survey ? null : survey)
  }

  return (
    <section
      id="community-feedback"
      className="bg-sand py-20 lg:py-28"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Section introduction */}
        <div className="text-center mb-12">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brown mb-4">
            Help Shape the Future of Richland Parish
          </p>

          <h2 className="font-serif text-4xl lg:text-5xl text-forest font-semibold mb-6">
            Community Feedback
          </h2>

          <p className="font-sans text-base text-charcoal leading-relaxed max-w-3xl mx-auto">
            Your feedback will help identify community priorities for
            development, growth, infrastructure, and community services
            for the next 20 years.
          </p>
        </div>

        {/* Survey selection cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* Part A */}
          <div className="bg-ivory border border-forest rounded-lg p-6 lg:p-8 flex flex-col">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brown mb-3">
              Part A
            </p>

            <h3 className="font-serif text-2xl text-forest font-semibold mb-4">
              Community Priorities Survey
            </h3>

            <p className="font-sans text-charcoal leading-relaxed mb-6 flex-grow">
              Share your priorities for development, growth,
              infrastructure, and community services in Richland Parish.
            </p>

            <button
              type="button"
              onClick={() => toggleSurvey("A")}
              aria-expanded={activeSurvey === "A"}
              className="btn-primary rounded-md text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              {activeSurvey === "A" ? "Close Survey" : "Take the Survey"}
            </button>
          </div>

          {/* Part B */}
          <div className="bg-ivory border border-forest rounded-lg p-6 lg:p-8 flex flex-col">
            <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brown mb-3">
              Part B
            </p>

            <h3 className="font-serif text-2xl text-forest font-semibold mb-4">
              Interactive Mapping Survey
            </h3>

            <p className="font-sans text-charcoal leading-relaxed mb-6 flex-grow">
              Identify locations with existing concerns or future
              opportunities. You may submit multiple locations.
            </p>

            <button
              type="button"
              onClick={() => toggleSurvey("B")}
              aria-expanded={activeSurvey === "B"}
              className="btn-primary rounded-md text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              {activeSurvey === "B" ? "Close Survey" : "Submit a Location"}
            </button>
          </div>
        </div>

        {/* Expanded survey */}
        {activeSurvey && (
          <div className="mb-12">
            <h3 className="font-serif text-2xl text-forest font-semibold mb-4">
              {surveys[activeSurvey].title}
            </h3>

            <div className="border border-forest/30 rounded-lg overflow-hidden bg-white shadow-sm">
              <iframe
                key={activeSurvey}
                src={surveys[activeSurvey].url}
                title={surveys[activeSurvey].title}
                className="w-full h-[850px] lg:h-[1000px]"
                loading="lazy"
                allow="geolocation"
              />
            </div>

            <p className="font-sans text-sm text-charcoal text-center mt-6">
              Having trouble viewing the survey?{" "}
              <a
                href={surveys[activeSurvey].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-forest font-semibold underline underline-offset-4 hover:text-brown"
              >
                Open the survey in a new tab
              </a>.
            </p>
          </div>
        )}

        {/* Interactive community map */}
        <div className="mt-16 pt-12 border-t border-forest/30">

          <div className="text-center mb-8">
            <h3 className="font-serif text-3xl lg:text-4xl text-forest font-semibold mb-4">
              Richland Parish Community Map
            </h3>

            <p className="font-sans text-charcoal leading-relaxed max-w-3xl mx-auto">
              Explore existing concerns and future opportunities
              identified by members of the community. Select a location
              on the map to learn more.
            </p>
          </div>

          <div className="border border-forest rounded-lg overflow-hidden bg-white shadow-sm">
            <CommunityFeedbackMap />
          </div>

        </div>
      </div>
    </section>
  )
}
