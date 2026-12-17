import { useState, useEffect } from "react"

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Timeline", href: "#timeline" },
  { label: "Development Code", href: "#community-voice" },
  // { label: "Community Feedback", href: "#community-feedback" },
  // { label: "Documents", href: "#documents" },
  { label: "Get Involved", href: "#stay-engaged" },
  { label: "Events", href: "#events" },
]

function TranslateWidget() {
  useEffect(() => {
    const existingScript = document.getElementById("google-translate-script")
    if (existingScript) return
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: "en", layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE },
        "google_translate_element"
      )
    }
    const script = document.createElement("script")
    script.id = "google-translate-script"
    script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <div
      id="google_translate_element"
      className="translate-widget"
    />
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-md" : ""}`}
      style={{ backgroundColor: "#1D3521" }}
    >
      <div className="w-full px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 flex-shrink-0">
          <div className="h-[50px] flex items-center flex-shrink-0">
            <img
              src={`${import.meta.env.BASE_URL}images/logos/primary.png`}
              alt="Rooted in Richland"
              className="h-16 w-16 rounded-full object-cover mb-3"
            />
          </div>
          <span className="font-sans text-eucalyptus text-xs tracking-wide leading-snug hidden sm:block">
            Master Plan &amp;<br />Development Code Update
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-ivory hover:text-ivory tracking-wide transition-colors duration-150 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: translate + CTA */}
        <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
          <TranslateWidget />
          <a href="#community-voice" className="btn-header text-xs whitespace-nowrap">
            Review Draft Code
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-px bg-ivory transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-ivory transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-ivory transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-eucalyptus/20 px-6 py-4 flex flex-col gap-4" style={{ backgroundColor: "#1D3521" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-ivory hover:text-ivory tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#community-voice" className="btn-header text-center text-xs mt-2" onClick={() => setMenuOpen(false)}>
            Review Draft Code
          </a>
          <div className="pt-2 border-t border-eucalyptus/20">
            <TranslateWidget />
          </div>
        </div>
      )}
    </header>
  )
}
