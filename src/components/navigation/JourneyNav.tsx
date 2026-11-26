import { ChevronLeft } from 'lucide-react'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'

export function JourneyNav() {
  const { canGoBack, back, scene } = useJourney()
  if (!canGoBack || scene === 'password') return null

  return (
    <button
      type="button"
      onClick={back}
      className="fixed top-[max(1.4rem,env(safe-area-inset-top))] left-3 z-50 flex min-h-11 min-w-11 items-center gap-1 rounded-full px-3 text-sm text-ink-600/80"
      aria-label={copy.nav.back}
    >
      <ChevronLeft size={18} />
      <span className="hidden sm:inline">{copy.nav.back}</span>
    </button>
  )
}
