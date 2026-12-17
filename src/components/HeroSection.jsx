
import ParishMap from "./ParishMap.jsx"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row pt-[76px]">
      {/* Left panel — text */}
      <div className="relative z-10 flex flex-col justify-center px-10 py-32 lg:py-0 lg:w-5/12 lg:px-16 xl:px-24 bg-ivory">
        {/* <p className="section-label mb-6">Rooted in Richland</p> */}
        {/* Rooted in Richland label hidden; spacer preserves logo position */}
        <div className="h-5 mb-6" aria-hidden="true" />

        <div className="flex justify-start mb-8">
          <img
            src={`${import.meta.env.BASE_URL}images/logos/master-plan.png`}
            alt="Rooted in Richland — Richland Parish Master Plan"
            className="w-full max-w-sm border border-forest/30 p-2"
          />
        </div>

        <h1
          className="font-serif text-forest leading-tight mb-3"
          style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}
        >
          Strong Roots,
          <span className="block text-brown">Smart Growth.</span>
        </h1>

        <p className="font-sans text-forest text-xs tracking-widest uppercase mb-6">
          Planning Today for a Stronger Tomorrow
        </p>

        <p className="font-sans text-forest text-base leading-relaxed mb-10 max-w-md">
          This land has always defined us. Now we're writing the plan that defines its future —
          honoring the agriculture, heritage, and character that make Richland Parish home,
          while intentionally shaping what comes next.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#community-voice" className="btn-primary text-center">
            Review Draft Code
          </a>
          <a href="#learn" className="btn-outline text-center">
            Learn More
          </a>
        </div>

        {/* Public Meeting #1 recap preview */}
        <a
          href="#past-events"
          aria-label="View recap of Public Meeting #1 – Visioning Workshop"
          className="group mt-8 flex items-center gap-4 max-w-md border border-forest rounded-lg bg-ivory p-3 hover:bg-forest transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <div className="flex-1 min-w-0">
            <p className="font-sans text-xs font-semibold text-forest group-hover:text-ivory uppercase tracking-wide mb-2 transition-colors duration-200">
              October 6, 2026
            </p>
            <p className="font-serif text-base font-semibold text-forest group-hover:text-ivory leading-snug group-hover:underline transition-colors duration-200">
              View Recap of PUBLIC MEETING #1 – VISIONING WORKSHOP
              <span aria-hidden="true"> ↗</span>
            </p>
          </div>

          <img
            src={`${import.meta.env.BASE_URL}events/public-meeting-01/${encodeURIComponent("Image - 2026-10-07T133200.772.jpg")}`}
            alt=""
            loading="lazy"
            className="w-28 h-24 object-cover rounded-md flex-shrink-0"
          />
        </a>

        {/* Divider line */}
        <div className="mt-16 pt-8 border-t border-sand flex gap-10">
          <div>
            <p className="font-serif text-2xl text-forest font-semibold">2026</p>
            <p className="font-sans text-xs text-forest tracking-wide uppercase mt-1">
              Planning Year
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl text-forest font-semibold">~20K</p>
            <p className="font-sans text-xs text-forest tracking-wide uppercase mt-1">
              Residents
            </p>
          </div>
          <div>
            <p className="font-serif text-2xl text-forest font-semibold">1 Parish</p>
            <p className="font-sans text-xs text-forest tracking-wide uppercase mt-1">
              One Vision
            </p>
          </div>
        </div>
      </div>

      {/* Right panel — map */}
      <div className="relative lg:w-7/12 h-72 lg:h-auto">
        <ParishMap className="absolute inset-0 w-full h-full" />
        {/* Gradient fade on left edge to blend with text panel */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ivory to-transparent pointer-events-none hidden lg:block" />
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-forest/85 z-10">
        <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-forest/30 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
