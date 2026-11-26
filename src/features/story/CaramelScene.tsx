import { motion } from 'framer-motion'
import { images } from '../../data/images'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn } from '../../components/animations/FadeIn'
import {
  Body,
  Kicker,
  SceneShell,
  Title,
} from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { Photo } from '../../components/ui/Photo'

export function CaramelScene() {
  const { next } = useJourney()

  return (
    <SceneShell>
      <FadeIn>
        <Kicker>{copy.caramel.kicker}</Kicker>
        <Title>{copy.caramel.title}</Title>
      </FadeIn>
      <FadeIn delay={0.12} className="relative mt-8">
        <motion.div
          className="absolute -inset-6 rounded-[2.5rem] bg-gold-200/40 blur-3xl"
          animate={{ opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <Photo photo={images.memories.caramel} aspect="aspect-[5/4]" />
      </FadeIn>
      <FadeIn delay={0.2}>
        <Body>{copy.caramel.body}</Body>
        <Button className="mt-8 w-full sm:w-auto" onClick={next}>
          {copy.nav.continue}
        </Button>
      </FadeIn>
    </SceneShell>
  )
}
