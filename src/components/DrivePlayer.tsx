import { drivePreviewUrl } from "../driveIds"

export function DriveFrame({ file, title, className }: { file: string; title: string; className?: string }) {
  return (
    <iframe
      className={className ?? "aspect-video w-full bg-navy"}
      src={drivePreviewUrl(file)}
      title={title}
      allow="autoplay; fullscreen; encrypted-media"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
    />
  )
}

export function PlayButton({ label, poster, onPlay, className }: {
  label: string
  poster: string
  onPlay: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className={`group relative block w-full cursor-pointer ${className ?? ""}`}
      aria-label={label}
    >
      <img src={poster} alt="" className="aspect-video w-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center bg-navy/15 transition group-hover:bg-navy/25">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-md">
          <svg viewBox="0 0 24 24" className="h-6 w-6 translate-x-0.5" aria-hidden="true">
            <path fill="currentColor" d="M8 5.5v13l11-6.5-11-6.5z" />
          </svg>
        </span>
      </span>
    </button>
  )
}
