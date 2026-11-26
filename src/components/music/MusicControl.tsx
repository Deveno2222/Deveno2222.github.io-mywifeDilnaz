import { Music, Pause } from 'lucide-react'
import { useMusic } from '../../app/providers/MusicProvider'
import { useJourney } from '../../app/providers/JourneyProvider'
import { cn } from '../../lib/cn'

export function MusicControl() {
  const { scene, unlocked, setMusicPreference } = useJourney()
  const { available, playing, progress, toggle } = useMusic()

  if (!unlocked || scene === 'password' || available !== true) return null

  return (
    <button
      type="button"
      onClick={async () => {
        await toggle()
        setMusicPreference(!playing)
      }}
      className="fixed top-[max(1.35rem,env(safe-area-inset-top))] right-3 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-lavender-800 shadow-sm ring-1 ring-white/80 backdrop-blur"
      aria-label={playing ? 'Выключить музыку' : 'Включить музыку'}
    >
      <span
        className="absolute inset-[3px] rounded-full"
        style={{
          background: `conic-gradient(#7d6b9a ${progress * 360}deg, transparent 0deg)`,
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px))',
        }}
      />
      {playing ? (
        <Pause size={16} fill="currentColor" />
      ) : (
        <Music size={16} className={cn(!playing && 'opacity-80')} />
      )}
    </button>
  )
}
