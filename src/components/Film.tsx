import { useState } from "react"
import { DriveFrame, PlayButton } from "./DrivePlayer"

export function Film() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="laboratory" className="scroll-mt-20 bg-navy text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-blue-100 uppercase">The facility</p>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Inside the shared laboratory</h2>
          <p className="mt-4 text-lg text-blue-50">
            The Bioassay and Potential Drug Screening Research Laboratory sits within the Natural Products
            Research Center. It was established so testing no longer required a trip outside the province,
            and then opened to schools beyond Partido State University.
          </p>
        </div>
        {playing ? (
          <DriveFrame
            file="main"
            title="Video of the shared laboratory"
            className="aspect-video w-full rounded-2xl bg-black"
          />
        ) : (
          <PlayButton
            poster="/posters/main.jpg"
            onPlay={() => setPlaying(true)}
            label="Play the laboratory video"
            className="overflow-hidden rounded-2xl"
          />
        )}
      </div>
    </section>
  )
}
