import { useState } from 'react'
import { cn } from '../../lib/cn'
import type { PhotoAsset } from '../../types'
import { useLightbox } from '../../app/providers/LightboxProvider'

interface PhotoProps {
  photo: PhotoAsset
  className?: string
  aspect?: string
  expandable?: boolean
}

export function Photo({
  photo,
  className,
  aspect = 'aspect-[4/5]',
  expandable = true,
}: PhotoProps) {
  const { open } = useLightbox()
  const [status, setStatus] = useState<'loading' | 'ok' | 'missing'>('loading')

  return (
    <button
      type="button"
      disabled={!expandable || status !== 'ok'}
      onClick={() => status === 'ok' && open(photo)}
      className={cn(
        'group relative block w-full overflow-hidden rounded-[1.6rem] text-left',
        aspect,
        className,
      )}
    >
      {status !== 'ok' ? <PhotoPlaceholder label={photo.caption ?? photo.alt} /> : null}
      <img
        src={photo.src}
        alt={photo.alt}
        onLoad={() => setStatus('ok')}
        onError={() => setStatus('missing')}
        className={cn(
          'h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]',
          status === 'ok' ? 'opacity-100' : 'absolute opacity-0',
        )}
      />
    </button>
  )
}

export function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-br from-lavender-100 via-cream to-sky-100 px-6 text-center">
      <div className="mb-4 h-16 w-16 rounded-full bg-white/70 shadow-inner ring-1 ring-white/80" />
      <p className="font-serif text-lg text-lavender-800/80">{label}</p>
      <p className="mt-1 text-xs tracking-wide text-ink-500/70">
        Фото появится здесь
      </p>
    </div>
  )
}
