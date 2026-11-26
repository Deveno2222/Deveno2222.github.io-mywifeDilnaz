import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Particles({ tone = 'lavender' }: { tone?: 'lavender' | 'warm' }) {
  const reduced = usePrefersReducedMotion()
  const dots = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${(index * 17) % 100}%`,
        size: 3 + (index % 4),
        delay: (index % 7) * 0.4,
        duration: 8 + (index % 6),
      })),
    [],
  )

  if (reduced) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((dot) => (
        <motion.span
          key={dot.id}
          className={
            tone === 'warm'
              ? 'absolute rounded-full bg-gold-300/50'
              : 'absolute rounded-full bg-lavender-400/40'
          }
          style={{
            left: dot.left,
            width: dot.size,
            height: dot.size,
            bottom: '-8%',
          }}
          animate={{ y: ['0vh', '-110vh'], opacity: [0, 0.8, 0] }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
