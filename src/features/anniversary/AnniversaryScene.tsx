import { motion } from 'framer-motion'
import { images } from '../../data/images'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn } from '../../components/animations/FadeIn'
import { Body, Kicker, SceneShell, Title } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { Photo } from '../../components/ui/Photo'

export function AnniversaryScene() {
  const { next } = useJourney()

  return (
    <SceneShell className="text-center">
      <FadeIn>
        <Kicker>{copy.anniversary.kicker}</Kicker>
        <Title>{copy.anniversary.title}</Title>
      </FadeIn>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-10 flex h-40 w-40 items-center justify-center"
      >
        <motion.span
          className="absolute inset-0 rounded-full bg-lavender-200/70"
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        />
        <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white/80 shadow-sm ring-1 ring-white">
          <span className="text-[11px] tracking-[0.25em] text-lavender-600 uppercase">
            Скоро
          </span>
          <span className="font-serif text-3xl text-ink-800">
            {copy.anniversary.date}
          </span>
        </div>
      </motion.div>
      <FadeIn delay={0.2} className="mx-auto mt-8 max-w-[260px]">
        <Photo photo={images.memories.anniversary} aspect="aspect-[3/4]" />
      </FadeIn>
      <FadeIn delay={0.25}>
        <Body>{copy.anniversary.body}</Body>
        <p className="mt-5 text-[16.5px] leading-8 text-ink-600">
          {copy.anniversary.hope}
        </p>
        <Button className="mt-8 w-full sm:w-auto" onClick={next}>
          {copy.nav.continue}
        </Button>
      </FadeIn>
    </SceneShell>
  )
}
