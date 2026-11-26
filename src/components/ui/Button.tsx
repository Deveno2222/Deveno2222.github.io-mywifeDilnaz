import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'ghost' | 'soft'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: Variant
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    'bg-lavender-700 text-white shadow-[0_10px_30px_rgba(95,78,122,0.22)] hover:bg-lavender-800',
  ghost:
    'bg-transparent text-ink-700 ring-1 ring-lavender-200/80 hover:bg-white/60',
  soft: 'bg-white/70 text-lavender-800 shadow-sm ring-1 ring-white/80 hover:bg-white',
}

export function Button({
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium tracking-wide transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}
