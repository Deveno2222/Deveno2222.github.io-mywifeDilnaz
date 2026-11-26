import { sceneMeta } from '../../data/scenes'
import type { SceneId } from '../../types'
import { FloatingOrbs } from '../animations/FloatingOrbs'
import { Grain } from '../animations/Grain'
import { Particles } from '../animations/Particles'
import { cn } from '../../lib/cn'

const tones: Record<string, string> = {
  lavender:
    'from-[#f7f3fb] via-[#eef3f8] to-[#f4efe8]',
  warm: 'from-[#f8efe4] via-[#f3e6d4] to-[#efe4dc]',
  dusk: 'from-[#e9eef5] via-[#e4e0ee] to-[#d9d4e6]',
  quiet: 'from-[#fbfaf7] via-[#f6f3ee] to-[#efeaf3]',
  gold: 'from-[#f7f1e6] via-[#eee4f3] to-[#e8eef6]',
  cream: 'from-[#fbfaf7] via-[#f3eef8] to-[#eaf3f7]',
  password: 'from-[#fbfaf7] via-[#f4f0f7] to-[#eef3f8]',
}

export function AmbientBackground({ scene }: { scene: SceneId }) {
  const tone =
    scene === 'password' ? 'password' : sceneMeta[scene]?.tone ?? 'cream'
  const showParticles = scene === 'greeting' || scene === 'caramel'

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={cn(
          'absolute inset-0 bg-linear-to-br transition-colors duration-700',
          tones[tone],
        )}
      />
      {scene !== 'apology' ? <FloatingOrbs /> : null}
      {showParticles ? (
        <Particles tone={scene === 'caramel' ? 'warm' : 'lavender'} />
      ) : null}
      <Grain />
    </div>
  )
}
