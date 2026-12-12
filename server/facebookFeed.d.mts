export type FacebookCard = {
  id: string
  href: string
  when: string
  title: string
  excerpt: string
  image: string | null
  kind: "article" | "photo"
}

export type FacebookFeed = {
  page: string
  fetchedAt: string
  cards: FacebookCard[]
}

export function getFacebookFeed(): Promise<FacebookFeed>
