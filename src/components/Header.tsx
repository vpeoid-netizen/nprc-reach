import { useState } from "react"

const links = [
  { href: "#schools", label: "Schools" },
  { href: "#voices", label: "Voices" },
  { href: "#studies", label: "Studies" },
  { href: "#awards", label: "Awards" },
  { href: "#laboratory", label: "Laboratory" },
  { href: "#updates", label: "Updates" },
  { href: "#about", label: "About" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex min-h-11 items-center gap-3">
          <img
            src="/seals/nprc.png"
            alt="Natural Products Research Center"
            className="h-10 w-10 object-contain"
          />
          <span className="leading-tight">
            <span className="block font-display text-2xl font-semibold tracking-tight text-navy">
              REACH
            </span>
            <span className="hidden text-[11px] leading-tight font-medium tracking-wide text-muted sm:block">
              Research Equity, Accessibility, and Collaborative Hub
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-navy hover:bg-mist"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#voices"
          className="hidden min-h-11 items-center rounded-full bg-primary px-4 text-sm font-semibold text-white hover:bg-navy-soft lg:inline-flex"
        >
          Hear from researchers
        </a>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <MenuIcon open={open} />
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-4 py-3 lg:hidden" aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex min-h-11 items-center rounded-lg px-2 font-semibold text-navy hover:bg-mist"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      {open ? (
        <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" />
      ) : (
        <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" />
      )}
    </svg>
  )
}
