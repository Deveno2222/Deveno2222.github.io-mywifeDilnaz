import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteConfig } from '../../data/config'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn } from '../../components/animations/FadeIn'
import { SceneShell } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { PinInput } from '../../components/ui/PinInput'

export function PasswordGate() {
  const { unlock } = useJourney()
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const submit = (code = value) => {
    if (code === siteConfig.password) {
      setError(false)
      unlock()
      return
    }
    setError(true)
    setValue('')
  }

  return (
    <SceneShell className="text-center">
      <FadeIn>
        <p className="text-[11px] tracking-[0.28em] text-lavender-600 uppercase">
          {siteConfig.subtitle}
        </p>
        <h1 className="mt-5 font-serif text-[2.15rem] leading-tight text-ink-800 sm:text-5xl">
          {copy.password.title}
        </h1>
        <p className="mt-4 text-ink-600">{copy.password.subtitle}</p>
      </FadeIn>
      <FadeIn delay={0.15} className="mt-10">
        <PinInput
          value={value}
          error={error}
          onChange={(next) => {
            setError(false)
            setValue(next)
          }}
          onComplete={submit}
        />
        <p className="mt-4 text-sm text-ink-500">{copy.password.hint}</p>
        <AnimatePresence>
          {error ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-sm font-medium text-lavender-700"
            >
              {copy.password.error}
            </motion.p>
          ) : null}
        </AnimatePresence>
        <Button className="mt-8 w-full sm:w-auto" onClick={() => submit()}>
          {copy.password.continue}
        </Button>
        <p className="mt-10 text-xs tracking-[0.18em] text-ink-500/70 uppercase">
          Для Дильназ
        </p>
      </FadeIn>
    </SceneShell>
  )
}
