import { JOURNEY_SCENES } from '../../data/scenes'
import { cn } from '../../lib/cn'
import type { JourneySceneId, SceneId } from '../../types'

export function ProgressDots({ scene }: { scene: SceneId }) {
  if (scene === 'password') return null
  const current = JOURNEY_SCENES.indexOf(scene as JourneySceneId)

  return (
    <div
      className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-5 pt-[max(0.85rem,env(safe-area-inset-top))]"
      aria-hidden
    >
      <div className="mx-auto flex max-w-[42rem] justify-center gap-1.5">
        {JOURNEY_SCENES.map((id, index) => (
          <span
            key={id}
            className={cn(
              'h-1 rounded-full transition-all duration-500',
              index === current
                ? 'w-6 bg-lavender-600'
                : index < current
                  ? 'w-2 bg-lavender-400/80'
                  : 'w-2 bg-lavender-200/80',
            )}
          />
        ))}
      </div>
    </div>
  )
}
