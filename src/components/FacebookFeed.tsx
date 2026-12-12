import { useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"

export const facebookPage = "https://www.facebook.com/ParSUNPRC"

type Card = {
  id: string
  href: string
  when: string
  title: string
  excerpt: string
  image: string | null
  kind: "article" | "photo"
}

const intervalMs = 10_000

export function FacebookFeed() {
  const reduce = useReducedMotion()
  const [cards, setCards] = useState<Card[]>([])
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  useEffect(() => {
    let cancel = false
    async function load() {
      try {
        const response = await fetch("/api/facebook")
        if (!response.ok) throw new Error("The Facebook feed did not load")
        const data = (await response.json()) as { cards?: Card[] }
        const next = (data.cards ?? []).slice(0, 10)
        if (cancel) return
        setCards(next)
        setIndex((current) => (next.length === 0 ? 0 : current % next.length))
        setStatus(next.length > 0 ? "ready" : "error")
      } catch {
        if (!cancel) setStatus((current) => (current === "ready" ? current : "error"))
      }
    }
    void load()
    const poll = window.setInterval(() => void load(), 60_000)
    return () => {
      cancel = true
      window.clearInterval(poll)
    }
  }, [])

  useEffect(() => {
    if (reduce || paused || cards.length < 2) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % cards.length)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [cards.length, paused, reduce])

  const active = cards[index]

  function step(direction: number) {
    setIndex((current) => (current + direction + cards.length) % cards.length)
  }

  return (
    <section id="updates" className="scroll-mt-20 border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">Facebook</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy sm:text-5xl">
              Photos and articles from the center
            </h2>
            <p className="mt-4 text-lg text-muted">
              Ten cards from the public page of the Natural Products Research Center. A new card comes forward
              every 10 seconds, and the set refreshes when the page has a new post.
            </p>
          </div>
          <a
            href={facebookPage}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-white hover:bg-navy-soft"
          >
            <FacebookIcon />
            Visit the Facebook page
          </a>
        </div>

        {status === "loading" ? (
          <p className="mt-10 rounded-2xl bg-mist px-5 py-10 text-muted" role="status">
            Loading the latest posts…
          </p>
        ) : null}

        {status === "error" ? (
          <p className="mt-10 rounded-2xl bg-mist px-5 py-10 text-muted" role="status">
            The latest posts could not be loaded just now. The Facebook page is still open at the link above.
          </p>
        ) : null}

        {active ? (
          <div
            className="mt-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
            }}
          >
            <div className="overflow-hidden rounded-3xl border border-line bg-mist">
              <div
                className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {cards.map((card, cardIndex) => (
                  <article
                    key={card.id}
                    className="grid w-full shrink-0 lg:grid-cols-[1.15fr_0.85fr]"
                    aria-hidden={cardIndex === index ? undefined : true}
                  >
                    <a href={card.href} target="_blank" rel="noreferrer" className="block bg-navy">
                      {card.image ? (
                        <img
                          src={`/api/facebook-image?src=${encodeURIComponent(card.image)}`}
                          alt=""
                          className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[26rem]"
                        />
                      ) : (
                        <div className="flex aspect-[4/3] items-center justify-center px-8 text-center font-display text-3xl text-white lg:min-h-[26rem]">
                          {card.title}
                        </div>
                      )}
                    </a>
                    <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
                      <div>
                        <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                          {card.kind === "article" ? "Article" : "Photograph"}
                          {card.when ? ` · ${card.when}` : ""}
                        </p>
                        <h3 className="mt-3 font-display text-3xl leading-tight font-semibold text-navy">
                          {card.title}
                        </h3>
                        {card.excerpt ? <p className="mt-4 text-muted">{card.excerpt}</p> : null}
                      </div>
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline"
                      >
                        Open on Facebook
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
              {!reduce && !paused ? (
                <div key={index} className="feed-progress h-full bg-primary" />
              ) : (
                <div className="h-full w-full bg-primary/40" />
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line text-navy hover:bg-mist"
                >
                  <span className="sr-only">Previous post</span>
                  <Arrow direction="left" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-line text-navy hover:bg-mist"
                >
                  <span className="sr-only">Next post</span>
                  <Arrow direction="right" />
                </button>
                <button
                  type="button"
                  aria-pressed={paused || Boolean(reduce)}
                  onClick={() => setPaused((value) => !value)}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line px-4 text-sm font-semibold text-navy hover:bg-mist"
                >
                  {paused || reduce ? "Play" : "Pause"}
                </button>
              </div>
              <p className="text-sm font-semibold text-muted" aria-live="polite">
                {index + 1} of {cards.length}
              </p>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Facebook posts">
              {cards.map((card, cardIndex) => {
                const selected = cardIndex === index
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setIndex(cardIndex)}
                    className={`h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border ${
                      selected ? "border-primary ring-2 ring-primary" : "border-line"
                    }`}
                  >
                    {card.image ? (
                      <img
                        src={`/api/facebook-image?src=${encodeURIComponent(card.image)}`}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="sr-only">{card.title}</span>
                    )}
                    <span className="sr-only">{card.title}</span>
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1H17V3h-2.1C12.2 3 11 4.4 11 6.6v1.9H9v2.7h2V21h3.5v-9.8h2.3l.4-2.7h-2.7z" />
    </svg>
  )
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d={direction === "left" ? "M11 4L6 9l5 5" : "M7 4l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}
