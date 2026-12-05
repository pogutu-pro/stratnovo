import { useState, useEffect } from "react"
import stratnovoLogoNav from "../assets/stratnovo-logo-nav.png"

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Academy", href: "#academy" },
]

const mobileLinks = [
  { label: "Products", href: "#products" },
  { label: "Digital Marketing", href: "#services" },
  { label: "ValidBridge Academy", href: "#academy" },
  { label: "Properties", href: "#products" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <nav
        className="absolute left-1/2 top-0 z-50 w-[calc(100%_-_32px)] max-w-[1280px] -translate-x-1/2 transition-all duration-300 md:top-0 md:w-[calc(100%_-_15vw)]"
        style={{
          backgroundColor: "transparent",
        }}
      >
        <div className="mx-auto w-full px-2 min-[360px]:px-5 sm:px-8 lg:px-10">
          <div className="flex h-16 items-center justify-between md:h-18">
            <a
              href="#"
              className="flex items-center gap-2.5 no-underline group"
            >
              <img
                src={stratnovoLogoNav}
                alt="Stratnovo"
                className="h-8 md:h-9 w-auto block transition-transform duration-200 group-hover:scale-105"
              />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#171716",
                  lineHeight: 1,
                }}
              >
                Stratnovo
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden min-[900px]:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm font-medium transition-colors duration-150 hover:opacity-60"
                  style={{ color: "#171716" }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-10 items-center justify-center rounded-md bg-orange-primary px-2.5 py-2.5 font-sans text-xs font-semibold text-charcoal no-underline shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ee4d16] hover:shadow-[0_6px_16px_rgba(255,90,31,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 min-[900px]:min-h-11 min-[900px]:px-4 min-[900px]:text-sm"
                style={{
                  whiteSpace: "nowrap",
                }}
              >
                Contact Us
              </a>
              {/* Mobile hamburger */}
              <button
                className="min-[900px]:hidden flex flex-col justify-center items-center gap-1.5 w-11 h-11 relative"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <span
                  className="w-6 h-px transition-all duration-300"
                  style={{
                    backgroundColor: "#171716",
                    transform: menuOpen
                      ? "translateY(5px) rotate(45deg)"
                      : "none",
                  }}
                />
                <span
                  className="w-6 h-px transition-all duration-300"
                  style={{
                    backgroundColor: "#171716",
                    opacity: menuOpen ? 0 : 1,
                  }}
                />
                <span
                  className="w-6 h-px transition-all duration-300"
                  style={{
                    backgroundColor: "#171716",
                    transform: menuOpen
                      ? "translateY(-5px) rotate(-45deg)"
                      : "none",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div
        className="fixed inset-0 z-40 min-[900px]:hidden flex flex-col transition-all duration-400"
        style={{
          backgroundColor: "#F7F5EF",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "none" : "translateY(-8px)",
        }}
      >
        <div className="flex flex-col justify-center h-full px-6 pt-20 pb-10">
          <nav className="flex flex-col gap-1">
            {mobileLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-4xl py-3 border-b flex items-center justify-between group transition-all duration-150"
                style={{
                  color: "#171716",
                  borderColor: "#D9D4C9",
                  transitionDelay: menuOpen ? `${i * 30}ms` : "0ms",
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? "none" : "translateX(-12px)",
                }}
              >
                {link.label}
                <span className="text-base font-sans opacity-40 transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-10">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block font-sans text-sm font-medium px-6 py-3 border"
              style={{ borderColor: "#171716", color: "#171716" }}
            >
              Start a conversation
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
