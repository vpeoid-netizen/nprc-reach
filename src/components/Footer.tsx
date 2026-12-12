export function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-semibold text-navy">REACH</p>
          <p className="mt-1 max-w-md text-sm text-muted">
            Research Equity, Accessibility, and Collaborative Hub. Democratizing natural products research
            through shared laboratory access.
          </p>
        </div>
        <div className="max-w-sm text-sm text-muted">
          <p>
            Partido State University · Natural Products Research Center · Bioassay and Potential Drug
            Screening Research Laboratory. Launched 2023. Camarines Sur.
          </p>
          <a
            href="https://www.facebook.com/ParSUNPRC"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
          >
            Natural Products Research Center on Facebook
          </a>
        </div>
      </div>
    </footer>
  )
}
