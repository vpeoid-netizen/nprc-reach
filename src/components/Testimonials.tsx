import { useState } from "react"
import { levelLabel, testimonials, type StudyLevel, type Testimonial } from "../data"

const filters: { id: "all" | StudyLevel; label: string }[] = [
  { id: "all", label: "All videos" },
  { id: "secondary", label: "Secondary" },
  { id: "undergraduate", label: "Undergraduate" },
  { id: "graduate", label: "Graduate" },
]

function GalleryCard({
  item,
  playing,
  onPlay,
}: {
  item: Testimonial
  playing: boolean
  onPlay: (id: string) => void
}) {
  const poster = `/posters/${item.id}.jpg`
  const place = [item.school, item.campus, levelLabel(item.level)].filter(Boolean).join(" · ")

  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line">
      {playing ? (
        <video
          className="aspect-video w-full bg-navy object-contain"
          controls
          autoPlay
          playsInline
          preload="none"
          poster={poster}
          src={`/media/${item.file}`}
        >
          <p>
            {item.speakers} of {item.school}. Your browser could not play this recording.
          </p>
        </video>
      ) : (
        <button
          type="button"
          onClick={() => onPlay(item.id)}
          className="group relative block w-full cursor-pointer"
          aria-label={`Play video from ${item.speakers}, ${item.school}`}
        >
          <img src={poster} alt="" className="aspect-video w-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center bg-navy/15 transition group-hover:bg-navy/25">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-md">
              <svg viewBox="0 0 24 24" className="h-6 w-6 translate-x-0.5" aria-hidden="true">
                <path fill="currentColor" d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </span>
          </span>
        </button>
      )}
      <figcaption className="flex items-start gap-3 px-4 py-4">
        {item.seal ? (
          <img src={item.seal} alt="" className="h-11 w-11 shrink-0 object-contain" />
        ) : (
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white"
          >
            {item.school.slice(0, 1)}
          </span>
        )}
        <span>
          <span className="block font-semibold text-navy">{item.speakers}</span>
          <span className="mt-0.5 block text-sm leading-snug text-muted">{place}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all")
  const [playingId, setPlayingId] = useState<string | null>(null)
  const visible = testimonials.filter((item) => filter === "all" || item.level === filter)

  return (
    <section id="voices" className="scroll-mt-20 border-y border-line bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">In their own words</p>
        <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-navy sm:text-5xl">
          The people the laboratory is for
        </h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          These videos were recorded by students and researchers who used the shared laboratory. Choose one
          to hear a school, a campus, or a research group describe the work.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter videos by level">
          {filters.map((item) => {
            const selected = filter === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setFilter(item.id)
                  setPlayingId(null)
                }}
                className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold ${
                  selected ? "bg-primary text-white" : "bg-white text-navy ring-1 ring-line hover:bg-white"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {visible.length > 0 ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <li key={item.id}>
                <GalleryCard item={item} playing={playingId === item.id} onPlay={setPlayingId} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-muted">No videos in this group.</p>
        )}
      </div>
    </section>
  )
}
