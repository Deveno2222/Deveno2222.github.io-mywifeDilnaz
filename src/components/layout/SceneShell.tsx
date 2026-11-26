import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SceneShellProps {
  children: ReactNode
  className?: string
  wide?: boolean
}

export function SceneShell({ children, className, wide }: SceneShellProps) {
  return (
    <section className="relative z-20 mx-auto flex min-h-dvh w-full max-w-[42rem] flex-col px-5 pt-32 pb-16 sm:px-8">
      <div className={cn('my-auto', wide && 'sm:max-w-none', className)}>{children}</div>
    </section>
  )
}

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[11px] tracking-[0.28em] text-lavender-600 uppercase">
      {children}
    </p>
  )
}

export function Title({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-serif text-[2.05rem] leading-[1.15] font-medium text-balance text-ink-800 sm:text-5xl">
      {children}
    </h1>
  )
}

export function Body({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p className={cn('mt-5 text-[16.5px] leading-8 text-ink-600', className)}>
      {children}
    </p>
  )
}
