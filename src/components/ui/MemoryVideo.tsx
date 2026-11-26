import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { useMusic } from '../../app/providers/MusicProvider'
import { PhotoPlaceholder } from './Photo'

interface MemoryVideoProps {
  src: string
  caption?: string
}

export function MemoryVideo({ src, caption }: MemoryVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const wasPlayingMusic = useRef(false)
  const { pause, play, playing } = useMusic()
  const [missing, setMissing] = useState(false)
  const [started, setStarted] = useState(false)

  if (missing) {
    return (
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.8rem]">
        <PhotoPlaceholder label={caption ?? 'Видео появится здесь'} />
      </div>
    )
  }

  return (
    <figure className="mx-auto w-full max-w-sm">
      <div className="relative overflow-hidden rounded-[1.8rem] bg-[#2a2633]/8">
        <video
          ref={videoRef}
          src={src}
          playsInline
          preload="metadata"
          controls={started}
          className="max-h-[min(68vh,36rem)] w-full object-contain"
          onError={() => setMissing(true)}
          onPlay={() => {
            wasPlayingMusic.current = playing
            pause()
          }}
          onPause={() => {
            if (wasPlayingMusic.current) void play()
          }}
          onEnded={() => {
            if (wasPlayingMusic.current) void play()
          }}
        />
        {started ? null : (
          <button
            type="button"
            className="absolute inset-0 flex items-center justify-center bg-[#2a2633]/20"
            aria-label="Смотреть"
            onClick={() => {
              setStarted(true)
              void videoRef.current?.play()
            }}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-lavender-800 shadow-md">
              <Play size={22} fill="currentColor" className="ml-0.5" />
            </span>
          </button>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm text-ink-500">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
