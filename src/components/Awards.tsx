import { awards } from "../awards"

export function Awards() {
  return (
    <section id="awards" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Recognitions</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-navy sm:text-5xl">
          Awards earned through the laboratory
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Students and laboratory associates who carried out studies through REACH have been recognized for
          that work.
        </p>

        <ul className="mt-10 grid gap-8 lg:grid-cols-2">
          {awards.map((award) => (
            <li key={award.id} className="overflow-hidden rounded-3xl border border-line bg-mist">
              <img src={award.image} alt="" className="aspect-square w-full object-cover" />
              <div className="px-5 py-5 sm:px-6">
                <h3 className="font-display text-2xl leading-tight font-semibold text-navy">{award.people}</h3>
                <p className="mt-1 text-sm font-semibold text-primary">{award.affiliation}</p>
                <p className="mt-3 text-navy">{award.work}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {award.honors.map((honor) => (
                    <li key={honor}>{honor}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
