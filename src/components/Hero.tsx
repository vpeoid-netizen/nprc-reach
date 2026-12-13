import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"

const stats = [
  { value: 1939, label: "Clients served since 2025" },
  { value: 80, label: "Investigations supported" },
  { value: 18, label: "Educational institutions" },
  { value: 17, label: "Outside Partido State University" },
]

function RisingFigure({ value, reduce }: { value: number; reduce: boolean }) {
  const [current, setCurrent] = useState(reduce ? value : 0)
  const [settled, setSettled] = useState(reduce)

  useEffect(() => {
    if (reduce) {
      setCurrent(value)
      setSettled(true)
      return
    }

    let frame = 0
    const duration = 1800
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setCurrent(Math.round(eased * value))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        setSettled(true)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduce, value])

  const formatted = value.toLocaleString("en-US")

  return (
    <span className="inline-flex items-baseline whitespace-nowrap" aria-label={`${formatted}+`}>
      <span aria-hidden="true" className="tabular-nums">
        {current.toLocaleString("en-US")}
      </span>
      <motion.span
        aria-hidden="true"
        className="ml-0.5 inline-block"
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={
          reduce
            ? { opacity: 1, y: 0 }
            : settled
              ? { opacity: [1, 0.45, 1], y: [0, -10, 0] }
              : { opacity: 0, y: 14 }
        }
        transition={
          settled && !reduce
            ? { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        }
      >
        +
      </motion.span>
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" className="relative isolate overflow-hidden text-white">
      <img
        src="/hero-laboratory.jpg"
        alt="Students and a laboratory associate gathered around equipment during an orientation"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_32%]"
      />
      <div className="absolute inset-0 -z-10 bg-navy/58" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/55 to-navy/20" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-24">
        <div>
          <motion.p {...rise(0)} className="text-sm font-semibold tracking-[0.16em] text-blue-100 uppercase">
            Partido State University
          </motion.p>
          <motion.ul {...rise(0.04)} className="mt-5 flex items-center gap-4">
            <li>
              <img
                src="/seals/parsu-seal.png"
                alt="Partido State University"
                className="h-16 w-16 object-contain [filter:drop-shadow(0_0_1px_white)_drop-shadow(0_2px_8px_rgb(8_36_63_/_0.9))] sm:h-20 sm:w-20"
              />
            </li>
            <li>
              <img
                src="/seals/nprc.png"
                alt="Natural Products Research Center"
                className="h-16 w-16 object-contain [filter:drop-shadow(0_0_1px_white)_drop-shadow(0_2px_8px_rgb(8_36_63_/_0.9))] sm:h-20 sm:w-20"
              />
            </li>
            <li>
              <img
                src="/seals/laboratory.png"
                alt="Bioassay and Potential Drug Screening Research Laboratory"
                className="h-16 w-16 object-contain [filter:drop-shadow(0_0_1px_white)_drop-shadow(0_2px_8px_rgb(8_36_63_/_0.9))] sm:h-20 sm:w-20"
              />
            </li>
          </motion.ul>
          <motion.h1
            {...rise(0.05)}
            className="mt-4 font-display text-6xl leading-none font-semibold tracking-tight sm:text-7xl"
          >
            REACH
          </motion.h1>
          <motion.p {...rise(0.1)} className="mt-4 max-w-xl font-display text-2xl leading-snug text-blue-50 sm:text-3xl">
            Research Equity, Accessibility, and Collaborative Hub
          </motion.p>
          <motion.p {...rise(0.16)} className="mt-5 max-w-xl font-display text-xl text-blue-100 italic">
            Democratizing natural products research through shared laboratory access
          </motion.p>
          <motion.p {...rise(0.22)} className="mt-6 max-w-2xl text-lg text-blue-50/95">
            Scientific talent is not confined to institutions with advanced laboratories. REACH opens the
            Bioassay and Potential Drug Screening Research Laboratory to secondary schools, colleges,
            universities, and graduate researchers whose home institutions do not have the same facilities.
          </motion.p>
          <motion.div {...rise(0.28)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#schools"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-navy hover:bg-blue-50"
            >
              Schools using the laboratory
            </a>
            <a
              href="#voices"
              className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 font-semibold text-white hover:bg-white/10"
            >
              Hear from the researchers
            </a>
          </motion.div>
        </div>

        <motion.dl
          {...rise(0.18)}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/20 bg-white/20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-navy/88 px-4 py-6 sm:px-5 sm:py-7">
              <dt className="font-display text-5xl leading-none font-semibold sm:text-6xl">
                <RisingFigure value={stat.value} reduce={Boolean(reduce)} />
              </dt>
              <dd className="mt-3 text-base leading-snug text-blue-100">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
