import raw from "./content.json" with { type: "json" }

export type SchoolLevel = "secondary" | "higher"
export type StudyLevel = "secondary" | "undergraduate" | "graduate"

export type School = {
  id: string
  name: string
  level: SchoolLevel
  province: string | null
  place: string | null
  seal: string | null
  studies: number
}

export type Study = {
  id: string
  title: string
  investigators: string
  school: string
  campus: string | null
  level: StudyLevel
}

export type Testimonial = {
  id: string
  school: string
  speakers: string
  level: StudyLevel
  campus?: string
  file: string
  seal: string | null
}

export const schools = raw.schools as School[]
export const studies = raw.studies as Study[]
export const testimonials = raw.testimonials as Testimonial[]

export const filmCount = new Map<string, number>()
for (const film of testimonials) {
  filmCount.set(film.school, (filmCount.get(film.school) ?? 0) + 1)
}

export function placeLine(school: Pick<School, "place" | "province">) {
  if (school.place && school.province) return `${school.place}, ${school.province}`
  return school.place ?? school.province ?? ""
}

export function levelLabel(level: StudyLevel | SchoolLevel) {
  if (level === "secondary") return "Secondary school"
  if (level === "undergraduate") return "Undergraduate"
  if (level === "graduate") return "Graduate and professional"
  return "College or university"
}

export function schoolLine(study: Study) {
  return study.campus ? `${study.school} · ${study.campus}` : study.school
}

export function initials(name: string) {
  const words = name
    .split(/\s+/)
    .filter((word) => !["of", "and", "the"].includes(word.toLowerCase()))
  return words
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase()
}
