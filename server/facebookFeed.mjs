import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer-core"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const cacheFile = path.join(root, ".cache", "facebook.json")
const pageUrl = "https://www.facebook.com/ParSUNPRC"
const freshForMs = 90_000

let pending = null

function chromePath() {
  const candidates = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ]
  return candidates.find((candidate) => fs.existsSync(candidate)) ?? null
}

function readCache() {
  try {
    return JSON.parse(fs.readFileSync(cacheFile, "utf8"))
  } catch {
    return null
  }
}

function writeCache(feed) {
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true })
  fs.writeFileSync(cacheFile, JSON.stringify(feed))
}

function plain(text) {
  const blocks = [
    [0x1d400, 0x1d419, "A"],
    [0x1d41a, 0x1d433, "a"],
    [0x1d434, 0x1d44d, "A"],
    [0x1d44e, 0x1d467, "a"],
    [0x1d468, 0x1d481, "A"],
    [0x1d482, 0x1d49b, "a"],
    [0x1d5a0, 0x1d5b9, "A"],
    [0x1d5ba, 0x1d5d3, "a"],
    [0x1d5d4, 0x1d5ed, "A"],
    [0x1d5ee, 0x1d607, "a"],
    [0x1d608, 0x1d621, "A"],
    [0x1d622, 0x1d63b, "a"],
    [0x1d63c, 0x1d655, "A"],
    [0x1d656, 0x1d66f, "a"],
    [0x1d7ce, 0x1d7d7, "0"],
    [0x1d7ec, 0x1d7f5, "0"],
  ]
  return [...text]
    .map((char) => {
      const code = char.codePointAt(0) ?? 0
      for (const [start, end, base] of blocks) {
        if (code >= start && code <= end) {
          return String.fromCharCode(base.charCodeAt(0) + (code - start))
        }
      }
      return char
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim()
}

function imageKey(src) {
  const match = src.match(/\/(\d+_\d+_\d+)_n\.jpg/)
  return match ? match[1] : src.slice(0, 100)
}

async function dismiss(page) {
  const buttons = await page.$$('[aria-label="Close"]')
  for (const button of buttons) {
    await button.click().catch(() => {})
  }
  await new Promise((resolve) => setTimeout(resolve, 400))
}

async function scrollPage(page) {
  await page.evaluate(async () => {
    const scroller = [...document.querySelectorAll("div")].find(
      (node) => node.scrollHeight > node.clientHeight + 250 && node.clientHeight < 1400,
    )
    const target = scroller ?? document.scrollingElement
    for (let step = 0; step < 5; step += 1) {
      if (target) target.scrollTop = target.scrollHeight
      window.scrollTo(0, document.body.scrollHeight)
      await new Promise((resolve) => setTimeout(resolve, 700))
    }
  })
}

async function readPosts(page) {
  return page.evaluate(() => {
    const links = [...document.querySelectorAll("a")].filter(
      (anchor) => /\/posts\/pfbid/.test(anchor.href) && (anchor.innerText || "").trim().length < 80,
    )
    const seen = new Set()
    const posts = []
    for (const anchor of links) {
      const href = anchor.href.split("?")[0]
      if (seen.has(href)) continue
      seen.add(href)
      let node = anchor
      let best = null
      for (let depth = 0; depth < 18 && node.parentElement; depth += 1) {
        node = node.parentElement
        const text = (node.innerText || "").trim()
        if (text.length > 70 && text.length < 2400) best = node
        if (text.length >= 2400) break
      }
      if (!best) continue
      const image = [...best.querySelectorAll("img")].find(
        (img) => (img.src || "").includes("scontent") && (img.naturalWidth || 0) > 120,
      )
      posts.push({
        href,
        when: (anchor.innerText || "").replace(/\s+/g, " ").trim(),
        text: best.innerText,
        image: image ? image.src : "",
      })
    }
    return posts
  })
}

async function readPhotos(page) {
  return page.evaluate(() => {
    const photos = []
    const seen = new Set()
    for (const anchor of document.querySelectorAll("a")) {
      const label = anchor.getAttribute("aria-label") || ""
      if (!/photo\.php|photo\/\?fbid/.test(anchor.href) && !label.startsWith("View photo")) continue
      const image = anchor.querySelector("img")
      const src = image?.src || ""
      if (!src.includes("scontent")) continue
      const id = (anchor.href.match(/fbid=(\d+)/) || [])[1] || src
      if (seen.has(id)) continue
      seen.add(id)
      if (/cover photo/i.test(label) || /cover photo/i.test(image?.alt || "")) continue
      photos.push({
        href: anchor.href.split("&__cft__")[0].split("&__tn__")[0],
        alt: image?.alt || label,
        image: src,
      })
    }
    return photos
  })
}

function toCards(posts, photos) {
  const cards = []
  const used = new Set()
  for (const post of posts) {
    if (cards.length >= 10) break
    const lines = []
    for (const line of post.text.split("\n").map((item) => plain(item))) {
      if (/^(all reactions|like|comment|share|view more comments)\b/i.test(line)) break
      if (line.length < 8) continue
      if (/parsu natural products research center/i.test(line)) continue
      if (/^[\d\s:+-]+$/.test(line)) continue
      if (/^(?:\d+\s*[dhw]|yesterday|just now)$/i.test(line)) continue
      if (/ago$/i.test(line) && line.length < 28) continue
      if (/^(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(line) && line.length < 70) continue
      lines.push(line)
    }
    const clip = (value, max) => {
      const cut = /see more|…/i.test(value) || value.length > max
      let clean = value.replace(/…?\s*see more$/i, "").replace(/…+$/, "").replace(/\s*\+\d+$/, "").trim()
      if (clean.length > max) clean = clean.slice(0, max)
      if (cut) clean = clean.replace(/\s+\S+$/, "").trim()
      return cut && clean ? `${clean}…` : clean
    }
    const title = clip(lines[0] || "Update from the center", 140)
    const excerpt = clip(lines.slice(1).join(" "), 280)
    if (post.image) used.add(imageKey(post.image))
    cards.push({
      id: post.href,
      href: post.href,
      when: plain(post.when),
      title,
      excerpt,
      image: post.image || null,
      kind: "article",
    })
  }

  for (const photo of photos) {
    if (cards.length >= 10) break
    const key = imageKey(photo.image)
    if (used.has(key)) continue
    used.add(key)
    cards.push({
      id: photo.href,
      href: photo.href,
      when: "",
      title: "Photograph from the center",
      excerpt: "",
      image: photo.image,
      kind: "photo",
    })
  }
  return cards.slice(0, 10)
}

async function collect() {
  const executablePath = chromePath()
  if (!executablePath) throw new Error("Google Chrome is not installed")
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  })
  try {
    const page = await browser.newPage()
    await page.setUserAgent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    )
    await page.setViewport({ width: 1280, height: 900 })
    await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 45000 })
    await page.waitForSelector("body", { timeout: 15000 })
    await new Promise((resolve) => setTimeout(resolve, 2500))
    await dismiss(page)
    await scrollPage(page)
    const posts = await readPosts(page)
    await page.goto(`${pageUrl}/photos`, { waitUntil: "domcontentloaded", timeout: 45000 })
    await new Promise((resolve) => setTimeout(resolve, 2000))
    await dismiss(page)
    await scrollPage(page)
    const photos = await readPhotos(page)
    const cards = toCards(posts, photos)
    if (cards.length === 0) throw new Error("Facebook returned no public posts")
    return {
      page: pageUrl,
      fetchedAt: new Date().toISOString(),
      cards,
    }
  } finally {
    await browser.close()
  }
}

export async function getFacebookFeed() {
  const cached = readCache()
  const fresh = cached && Date.now() - Date.parse(cached.fetchedAt) < freshForMs
  if (fresh) return cached
  if (!pending) {
    pending = collect()
      .then((feed) => {
        writeCache(feed)
        return feed
      })
      .finally(() => {
        pending = null
      })
  }
  if (cached?.cards?.length) {
    pending.catch(() => {})
    return cached
  }
  return pending
}

const calledDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (calledDirectly) {
  getFacebookFeed()
    .then((feed) => {
      console.log(JSON.stringify({ fetchedAt: feed.fetchedAt, count: feed.cards.length, cards: feed.cards.map((card) => ({ kind: card.kind, when: card.when, title: card.title, href: card.href })) }, null, 2))
    })
    .catch((error) => {
      console.error(error)
      process.exit(1)
    })
}
