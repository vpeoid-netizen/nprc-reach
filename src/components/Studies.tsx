import { useMemo, useState } from "react"
import { levelLabel, schoolLine, schools, studies, type StudyLevel } from "../data"

const levels: { id: "all" | StudyLevel; label: string }[] = [
  { id: "all", label: "All levels" },
  { id: "secondary", label: "Secondary" },
  { id: "undergraduate", label: "Undergraduate" },
  { id: "graduate", label: "Graduate" },
]

export function Studies({
  school,
  level,
  onSchool,
  onLevel,
}: {
  school: string
  level: "all" | StudyLevel
  onSchool: (value: string) => void
  onLevel: (value: "all" | StudyLevel) => void
}) {
  const [query, setQuery] = useState("")
  const [expanded, setExpanded] = useState(false)
  const options = schools.filter((item) => item.studies > 0).sort((a, b) => a.name.localeCompare(b.name))

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return studies.filter((item) => {
      if (level !== "all" && item.level !== level) return false
      if (school !== "all" && item.school !== school) return false
      if (!needle) return true
      return `${item.title} ${item.investigators} ${item.school}`.toLowerCase().includes(needle)
    })
  }, [level, query, school])

  const filtered = school !== "all" || level !== "all" || query.trim().length > 0
  const shown = filtered || expanded ? matches : matches.slice(0, 8)

  return (
    <section id="studies" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Work done in the laboratory</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-navy sm:text-5xl">
          Eighty investigations
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Fifty-one secondary-school studies, twenty-six undergraduate studies, and three graduate or
          professional investigations. Each one was carried out with the shared laboratory.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div>
            <label htmlFor="study-search" className="text-sm font-semibold text-navy">
              Search titles, investigators, or schools
            </label>
            <input
              id="study-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-xl border border-line bg-white px-4 text-ink"
              type="search"
              placeholder="Try hydrogel, turmeric, or a school name"
            />
          </div>
          <div>
            <label htmlFor="study-school" className="text-sm font-semibold text-navy">
              Institution
            </label>
            <select
              id="study-school"
              value={school}
              onChange={(event) => onSchool(event.target.value)}
              className="mt-2 min-h-11 w-full cursor-pointer rounded-xl border border-line bg-white px-3"
            >
              <option value="all">All institutions</option>
              {options.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter studies by level">
          {levels.map((item) => {
            const selected = level === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onLevel(item.id)}
                className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold ${
                  selected ? "bg-primary text-white" : "bg-mist text-navy hover:bg-line"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <p className="mt-6 text-sm font-semibold text-muted" aria-live="polite">
          Showing {shown.length} of {matches.length} {matches.length === 1 ? "investigation" : "investigations"}
        </p>

        {shown.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-mist px-5 py-8 text-muted">
            No investigation matches that search. Try another school, level, or keyword.
          </p>
        ) : (
          <ol className="mt-2 divide-y divide-line border-t border-line">
            {shown.map((item) => (
              <li key={item.id} className="py-5">
                <p className="text-sm font-semibold text-primary">
                  {levelLabel(item.level)} · {schoolLine(item)}
                </p>
                <h3 className="mt-1 font-display text-2xl leading-snug font-semibold text-navy">{item.title}</h3>
                <p className="mt-1 text-muted">{item.investigators}</p>
              </li>
            ))}
          </ol>
        )}

        {!filtered && matches.length > shown.length ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-6 inline-flex min-h-11 cursor-pointer items-center rounded-full bg-primary px-5 font-semibold text-white hover:bg-navy-soft"
          >
            Show all {matches.length} investigations
          </button>
        ) : null}
      </div>
    </section>
  )
}
