import { useState } from "react"
import { DriveFrame, PlayButton } from "./DrivePlayer"

const photographs = [
  { src: "/laboratory/01.jpg", caption: "Students hold up a sample tube in the laboratory." },
  { src: "/laboratory/02.jpg", caption: "A student measures a sample against a ruler." },
  { src: "/laboratory/03.jpg", caption: "Students work together at the fume hood." },
  { src: "/laboratory/04.jpg", caption: "A gloved hand lowers material into a test tube." },
  { src: "/laboratory/05.jpg", caption: "A student pipettes into a rack of tubes." },
  { src: "/laboratory/06.jpg", caption: "Students weigh samples on analytical balances." },
  { src: "/laboratory/07.jpg", caption: "Students watch work inside a biosafety cabinet." },
  { src: "/laboratory/08.jpg", caption: "Students prepare plant material at the sink." },
  { src: "/laboratory/09.jpg", caption: "Students strain a plant extract through cloth." },
  { src: "/laboratory/10.jpg", caption: "Students handle samples in the laboratory." },
  { src: "/laboratory/11.jpg", caption: "Two students work over a sample in the laboratory." },
  { src: "/laboratory/12.jpg", caption: "Students gather at the fume hood." },
  { src: "/laboratory/13.jpg", caption: "A student reads results on a spectrophotometer." },
  { src: "/laboratory/14.jpg", caption: "A student runs a distillation." },
  { src: "/laboratory/15.jpg", caption: "A student draws off a separated extract." },
  { src: "/laboratory/16.jpg", caption: "A student records a reading from the balance." },
  { src: "/laboratory/17.jpg", caption: "A student works with tubes of ethanolic galyang extract." },
  { src: "/laboratory/18.jpg", caption: "Students prepare samples in the laboratory." },
  { src: "/laboratory/19.jpg", caption: "Students examine a culture plate beside stacked dishes." },
  { src: "/laboratory/20.jpg", caption: "Students record notes at the fume hood." },
]

export function Film() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="laboratory" className="scroll-mt-20">
      <div className="bg-navy text-white">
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
      </div>
      <div className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">In the laboratory</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold text-navy sm:text-5xl">
            Students conducting studies
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            These photographs show students at work in the shared laboratory, from preparation and extraction
            to weighing and reading results.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photographs.map((photo) => (
              <li key={photo.src} className="overflow-hidden rounded-2xl border border-line bg-white">
                <img src={photo.src} alt={photo.caption} className="aspect-[3/2] w-full object-cover" />
                <p className="px-4 py-3 text-sm leading-snug text-navy">{photo.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
