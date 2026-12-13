const stages = [
  { n: "01", title: "Recognize the barrier", text: "In 2021, phytochemical work on traditional medicinal plants could not be done on campus. Comparable testing meant leaving the province." },
  { n: "02", title: "Build the platform", text: "A PHP 4.5 million CHED-IDIG grant established the specialized laboratory. The center was institutionalized in 2023." },
  { n: "03", title: "Open the door", text: "Access crosses school boundaries: secondary students, undergraduates, and graduate or professional researchers." },
  { n: "04", title: "Coordinate the share", text: "In-house appointment and inventory systems keep scheduling and consumables in order as more institutions arrive." },
  { n: "05", title: "Listen to users", text: "Beneficiary videos and feedback keep the laboratory accountable to the people who actually use it." },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">The program</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-navy sm:text-5xl">
          A regional laboratory, used as a shared resource
        </h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <p className="text-lg text-muted">
            REACH began with a practical obstacle. Engr. Kier P. Gasga, now founding director of the Natural
            Products Research Center and head of the laboratory, could not investigate medicinal plants used
            by traditional healers because Partido State University did not yet have the equipment and
            reagents. Students and faculty had to look outside the region.
          </p>
          <p className="text-lg text-muted">
            The response was not a one-time outreach visit. The University’s Board of Regents institutionalized
            the center through Resolution No. 83, series of 2023, and the laboratory stayed open to other
            schools. The measure of the work is the researchers and investigations supported, not how many
            institutions own a duplicate facility.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {stages.map((stage) => (
            <li key={stage.n} className="rounded-2xl bg-mist p-5">
              <p className="font-display text-3xl font-semibold text-primary">{stage.n}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight font-semibold text-navy">{stage.title}</h3>
              <p className="mt-2 text-sm text-muted">{stage.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-line p-6">
            <h3 className="font-display text-2xl font-semibold text-navy">Students</h3>
            <p className="mt-2 text-muted">
              Seventy-seven student investigations — 51 in secondary school and 26 at undergraduate level —
              let learners do laboratory science before and during university.
            </p>
          </article>
          <article className="rounded-2xl border border-line p-6">
            <h3 className="font-display text-2xl font-semibold text-navy">Faculty and advisers</h3>
            <p className="mt-2 text-muted">
              Advisers supervise projects, including three graduate or professional studies from universities
              outside Partido State University, without matching equipment at every home campus.
            </p>
          </article>
          <article className="rounded-2xl border border-line p-6">
            <h3 className="font-display text-2xl font-semibold text-navy">The public university</h3>
            <p className="mt-2 text-muted">
              A specialized facility now serves past its own gates. Since 2025 it has received 1,939 clients. The
              service continues under the institutionalized center.
            </p>
          </article>
        </div>

        <div className="mt-14 grid gap-8 rounded-3xl bg-navy px-6 py-8 text-white sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h3 className="font-display text-3xl font-semibold">Where the work continues</h3>
            <p className="mt-3 text-blue-50">
              Through 2027 and 2028 the center aims to hold or grow the 2025 service level, reach at least
              three more resource-constrained schools, and keep a record of turnaround time and what clients
              still spend to get here. The operating pattern is meant to be one other regional public
              universities can adapt.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            <li className="rounded-2xl bg-white/10 p-3 text-center">
              <img src="/seals/parsu-seal.png" alt="Partido State University seal" className="mx-auto h-20 w-20 object-contain" />
              <p className="mt-2 text-xs leading-snug text-blue-100">Partido State University</p>
            </li>
            <li className="rounded-2xl bg-white/10 p-3 text-center">
              <img src="/seals/nprc.png" alt="Natural Products Research Center mark" className="mx-auto h-20 w-20 object-contain" />
              <p className="mt-2 text-xs leading-snug text-blue-100">Natural Products Research Center</p>
            </li>
            <li className="rounded-2xl bg-white/10 p-3 text-center">
              <img src="/seals/laboratory.png" alt="Bioassay and Potential Drug Screening Research Laboratory seal" className="mx-auto h-20 w-20 object-contain" />
              <p className="mt-2 text-xs leading-snug text-blue-100">Bioassay and Potential Drug Screening Research Laboratory</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
