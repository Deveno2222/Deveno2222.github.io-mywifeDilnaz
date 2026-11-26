import { useRef } from 'react'
import { cn } from '../../lib/cn'

interface PinInputProps {
  value: string
  length?: number
  error?: boolean
  onChange: (value: string) => void
  onComplete?: (value: string) => void
}

export function PinInput({
  value,
  length = 6,
  error,
  onChange,
  onComplete,
}: PinInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const digits = value.padEnd(length, ' ').slice(0, length).split('')

  return (
    <label className="relative mx-auto block w-full max-w-[22rem] cursor-text">
      <span className="sr-only">Секретный код</span>
      <input
        ref={inputRef}
        value={value}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        maxLength={length}
        onChange={(event) => {
          const next = event.target.value.replace(/\D/g, '').slice(0, length)
          onChange(next)
          if (next.length === length) onComplete?.(next)
        }}
        className="absolute inset-0 z-10 w-full cursor-text bg-transparent text-transparent caret-transparent outline-none"
      />
      <div className="flex justify-center gap-2 sm:gap-3">
        {digits.map((digit, index) => (
          <span
            key={index}
            className={cn(
              'flex h-14 w-11 items-center justify-center rounded-2xl bg-white/80 font-serif text-2xl text-ink-800 shadow-sm ring-1 ring-lavender-200/70 sm:h-16 sm:w-12',
              error && 'animate-shake ring-rose-300',
              value.length === index && 'ring-lavender-500',
            )}
          >
            {digit.trim() ? '•' : ''}
          </span>
        ))}
      </div>
    </label>
  )
}
