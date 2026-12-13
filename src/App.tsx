import { useState } from "react"
import { About } from "./components/About"
import { Awards } from "./components/Awards"
import { FacebookFeed } from "./components/FacebookFeed"
import { Film } from "./components/Film"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Schools } from "./components/Schools"
import { Studies } from "./components/Studies"
import { Testimonials } from "./components/Testimonials"
import type { StudyLevel } from "./data"

export default function App() {
  const [school, setSchool] = useState("all")
  const [level, setLevel] = useState<"all" | StudyLevel>("all")

  function showSchool(name: string) {
    setSchool(name)
    setLevel("all")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("studies")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <>
      <a
        href="#schools"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to the schools
      </a>
      <Header />
      <main>
        <Hero />
        <Schools onShowStudies={showSchool} />
        <Testimonials />
        <Studies school={school} level={level} onSchool={setSchool} onLevel={setLevel} />
        <Awards />
        <Film />
        <FacebookFeed />
        <About />
      </main>
      <Footer />
    </>
  )
}
