import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'

const orbs = [
  { className: 'left-[8%] top-[18%] h-40 w-40 bg-lavender-200/50', duration: 18 },
  { className: 'right-[6%] top-[28%] h-52 w-52 bg-sky-200/40', duration: 22 },
  { className: 'bottom-[12%] left-[22%] h-36 w-36 bg-gold-200/35', duration: 16 },
  { className: 'right-[24%] bottom-[8%] h-28 w-28 bg-lavender-300/30', duration: 20 },
]

export function FloatingOrbs({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion()

  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className={cn('absolute rounded-full blur-3xl', orb.className)}
          animate={
            reduced
              ? { opacity: 0.55 }
              : { y: [0, -18, 0], x: [0, 12, 0], opacity: [0.45, 0.7, 0.45] }
          }
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
