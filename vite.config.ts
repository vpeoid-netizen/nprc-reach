import fs from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))
const driveRoot = path.resolve(root, '..')
const mediaMap = JSON.parse(
  fs.readFileSync(path.join(root, 'media-map.json'), 'utf8'),
) as Record<string, string>

function resolveMedia(id: string) {
  const transcoded = path.join(root, 'public', 'films', `${id}.mp4`)
  if (id !== 'main' && fs.existsSync(transcoded)) return transcoded
  const relative = mediaMap[id]
  if (!relative) return null
  return path.join(driveRoot, relative)
}

function contentType(file: string) {
  const ext = path.extname(file).toLowerCase()
  if (ext === '.mov') return 'video/quicktime'
  if (ext === '.mp4') return 'video/mp4'
  return 'application/octet-stream'
}

function pipe(file: string, req: IncomingMessage, res: ServerResponse) {
  if (!fs.existsSync(file)) {
    res.statusCode = 404
    res.end('Recording not found')
    return
  }
  const stat = fs.statSync(file)
  const type = contentType(file)
  const range = req.headers.range
  if (!range) {
    res.writeHead(200, {
      'Accept-Ranges': 'bytes',
      'Content-Length': stat.size,
      'Content-Type': type,
    })
    fs.createReadStream(file).pipe(res)
    return
  }
  const match = /bytes=(\d*)-(\d*)/.exec(range)
  const start = match?.[1] ? Number.parseInt(match[1], 10) : 0
  const end = match?.[2]
    ? Number.parseInt(match[2], 10)
    : Math.min(start + 8 * 1024 * 1024 - 1, stat.size - 1)
  if (!match || start >= stat.size || end >= stat.size || start > end) {
    res.statusCode = 416
    res.setHeader('Content-Range', `bytes */${stat.size}`)
    res.end()
    return
  }
  res.writeHead(206, {
    'Accept-Ranges': 'bytes',
    'Content-Length': end - start + 1,
    'Content-Range': `bytes ${start}-${end}/${stat.size}`,
    'Content-Type': type,
  })
  fs.createReadStream(file, { start, end }).pipe(res)
}

function readRequestUrl(req: IncomingMessage) {
  return new URL(req.url ?? '/', 'http://localhost')
}

function isFacebookImage(src: string) {
  try {
    const host = new URL(src).hostname
    return host === 'fbcdn.net' || host.endsWith('.fbcdn.net')
  } catch {
    return false
  }
}

async function sendFacebookFeed(res: ServerResponse) {
  const { getFacebookFeed } = await import('./server/facebookFeed.mjs')
  const feed = await getFacebookFeed()
  const body = JSON.stringify(feed)
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache',
    'Content-Length': Buffer.byteLength(body),
  })
  res.end(body)
}

async function sendFacebookImage(req: IncomingMessage, res: ServerResponse) {
  const src = readRequestUrl(req).searchParams.get('src') ?? ''
  if (!isFacebookImage(src)) {
    res.statusCode = 400
    res.end('Image is not from Facebook')
    return
  }
  const response = await fetch(src, {
    headers: { Referer: 'https://www.facebook.com/', 'User-Agent': 'Mozilla/5.0' },
  })
  if (!response.ok) {
    res.statusCode = 502
    res.end('Image could not be loaded')
    return
  }
  const bytes = Buffer.from(await response.arrayBuffer())
  res.writeHead(200, {
    'Content-Type': response.headers.get('content-type') ?? 'image/jpeg',
    'Cache-Control': 'public, max-age=1800',
    'Content-Length': bytes.length,
  })
  res.end(bytes)
}

function facebookPlugin(): Plugin {
  const handler = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const pathName = (req.url ?? '').split('?')[0]
    if (pathName === '/api/facebook') {
      sendFacebookFeed(res).catch(() => {
        if (!res.headersSent) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ cards: [], page: 'https://www.facebook.com/ParSUNPRC' }))
        }
      })
      return
    }
    if (pathName === '/api/facebook-image') {
      sendFacebookImage(req, res).catch(() => {
        if (!res.headersSent) {
          res.statusCode = 502
          res.end('Image could not be loaded')
        }
      })
      return
    }
    next()
  }
  return {
    name: 'reach-facebook',
    configureServer(server) {
      server.middlewares.use(handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler)
    },
  }
}

function mediaPlugin(): Plugin {
  const handler = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const id = decodeURIComponent((req.url ?? '').split('?')[0].replace(/^\//, ''))
    const file = resolveMedia(id)
    if (!file) {
      next()
      return
    }
    pipe(file, req, res)
  }
  return {
    name: 'reach-media',
    configureServer(server) {
      server.middlewares.use('/media', handler)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/media', handler)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), facebookPlugin(), mediaPlugin()],
  server: {
    port: 5173,
    strictPort: true,
  },
})
