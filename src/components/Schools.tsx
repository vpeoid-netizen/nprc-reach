import { useState } from "react"
import { filmCount, levelLabel, placeLine, schools, type SchoolLevel } from "../data"

const sealed = schools.filter((school) => school.seal)
const filters: { id: "all" | SchoolLevel; label: string }[] = [
  { id: "all", label: "All seals" },
  { id: "secondary", label: "Secondary schools" },
  { id: "higher", label: "Colleges and universities" },
]

export function Schools({ onShowStudies }: { onShowStudies: (school: string) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all")
  const visible = sealed.filter((school) => filter === "all" || school.level === filter)
  const roster = [...schools].sort((a, b) => b.studies - a.studies || a.name.localeCompare(b.name))

  return (
    <section id="schools" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Who uses the laboratory</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-navy sm:text-5xl">
          Schools and universities already in the laboratory
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          The laboratory is a working shared facility. These are the institutions whose learners and
          researchers have come through it, across Camarines Sur, Camarines Norte, Albay, and Sorsogon.
        </p>

        <div className="logo-cloud-mask relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="logo-cloud-track flex w-max items-center">
            {[...sealed, ...sealed].map((school, index) => (
              <div
                key={`${school.id}-${index}`}
                className="flex w-40 shrink-0 flex-col items-center px-3"
                aria-hidden={index >= sealed.length ? true : undefined}
              >
                <img
                  src={school.seal ?? ""}
                  alt={index >= sealed.length ? "" : `${school.name} seal`}
                  className="h-24 w-24 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter seals by level">
          {filters.map((item) => {
            const selected = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item.id)}
                className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold ${
                  selected ? "bg-primary text-white" : "bg-mist text-navy hover:bg-line"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((school) => {
            const films = filmCount.get(school.name) ?? 0
            const where = placeLine(school)
            return (
              <li key={school.id} className="rounded-2xl border border-line bg-mist/60 p-5">
                <img
                  src={school.seal ?? ""}
                  alt=""
                  className="mx-auto h-36 w-36 object-contain"
                />
                <h3 className="mt-4 text-center font-display text-2xl leading-tight font-semibold text-navy">
                  {school.name}
                </h3>
                <p className="mt-1 text-center text-sm text-muted">
                  {levelLabel(school.level)}
                  {where ? ` · ${where}` : ""}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {school.studies > 0 ? (
                    <button
                      type="button"
                      onClick={() => onShowStudies(school.name)}
                      className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-white px-4 text-sm font-semibold text-primary ring-1 ring-line hover:ring-primary"
                    >
                      {school.studies} {school.studies === 1 ? "investigation" : "investigations"}
                    </button>
                  ) : (
                    <span className="inline-flex min-h-11 items-center text-sm text-muted">Served by the laboratory</span>
                  )}
                  {films > 0 ? (
                    <a
                      href="#voices"
                      className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-primary hover:underline"
                    >
                      {films} {films === 1 ? "video" : "videos"}
                    </a>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-16">
          <h3 className="font-display text-3xl font-semibold text-navy">The full roster</h3>
          <p className="mt-2 max-w-3xl text-muted">
            Eighty investigations are on record across 18 institutions, 17 of them outside Partido State
            University. The list also includes universities whose seals are on file with the laboratory.
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {roster.map((school) => {
              const films = filmCount.get(school.name) ?? 0
              const where = placeLine(school)
              return (
                <li key={school.id} className="grid gap-3 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div className="flex items-center gap-4">
                    {school.seal ? (
                      <img src={school.seal} alt="" className="h-12 w-12 shrink-0 object-contain" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white"
                      >
                        {school.name
                          .split(/\s+/)
                          .filter((word) => !["of", "and", "the"].includes(word.toLowerCase()))
                          .slice(0, 2)
                          .map((word) => word[0])
                          .join("")
                          .toUpperCase()}
                      </span>
                    )}
                    <div>
                      <p className="font-semibold text-navy">{school.name}</p>
                      <p className="text-sm text-muted">
                        {levelLabel(school.level)}
                        {where ? ` · ${where}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {school.studies > 0 ? (
                      <button
                        type="button"
                        onClick={() => onShowStudies(school.name)}
                        className="inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 text-sm font-semibold text-primary hover:bg-mist"
                      >
                        {school.studies} {school.studies === 1 ? "study" : "studies"}
                      </button>
                    ) : (
                      <span className="inline-flex min-h-11 items-center px-3 text-sm text-muted">On the roster</span>
                    )}
                    {films > 0 ? (
                      <a href="#voices" className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-primary hover:bg-mist">
                        Watch
                      </a>
                    ) : null}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
