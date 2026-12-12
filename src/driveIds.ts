/** Google Drive file ids for the laboratory video and the testimonial recordings. */
export const driveIds = {
  main: "1ieTRUeWJOX0rgKKPH2R0dIcE2vy0Pgzk",
  valerie: "1vZjT5ITOjqvjgZlxS844lKnYjII7PA1K",
  "pshs-ante": "13lhTelpkp_ioVpiY-YyPU4oH-xCQTacm",
  "san-rafael-group": "1cmH_mNcBvHTQnozlB0rK3LhfbJWe5fPm",
  yuri: "1r4JQSG8jC4jE5uxbxrof02UC6da3RS4r",
  basud: "1kbrfnlRTZBZhHXCCtuJmehUb3WIkt-NJ",
  beria: "1zyo-VCVD_pN7TYp-m82e_eZDNLuJNs5B",
  "daraga-group": "1auSGUkjzYE8RNMYtXXnGQfqpH9nbC4ge",
  "sipocot-1": "1sjaH6WjhgsupWpe_otZ9qB53Rbe9YIGq",
  "sipocot-2": "1zZ17ZKYeaMSGYWMiUFcjtwb8M9eEpZae",
  atole: "1tPpZHrde7WEfQPddIaBoNjG9tr4Yj1pX",
  "de-vergara": "1KHhUozQ8VlHESpfN5-IPUKQ9Blqwovdp",
  plopenio: "1hJAncCOfVmzrG-5CTsc8tRwkzIR5qwv5",
  gacer: "1MmiI0IqSjeglZkilhvWBpszsjVG6pjOA",
  torres: "10wl7HOtSy42txTNpV07hRvGlB6ZjYt6h",
  palmes: "1n9ceZjf48GnDJkIBd-zCkxjZ3un9Q09m",
  barbosa: "1B46UJjq8Vnk2ARpDDc9NwsZdXXG5UOYF",
} as const

export type DriveVideoId = keyof typeof driveIds

export function drivePreviewUrl(file: string) {
  const id = driveIds[file as DriveVideoId]
  return `https://drive.google.com/file/d/${id}/preview`
}
