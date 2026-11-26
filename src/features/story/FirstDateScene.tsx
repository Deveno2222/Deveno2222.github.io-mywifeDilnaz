import { AnimatePresence, motion } from 'framer-motion'
import { images, videos } from '../../data/images'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import {
  Body,
  Kicker,
  SceneShell,
  Title,
} from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { MemoryVideo } from '../../components/ui/MemoryVideo'
import { Photo } from '../../components/ui/Photo'

export function FirstDateScene() {
  const { next, firstDateStep } = useJourney()

  return (
    <SceneShell>
      <AnimatePresence mode="wait">
        {firstDateStep === 0 ? (
          <motion.div
            key="date"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6 }}
          >
            <Kicker>{copy.firstDate.kicker}</Kicker>
            <Title>{copy.firstDate.title}</Title>
            <div className="mt-7 overflow-hidden rounded-[1.8rem]">
              <Photo photo={images.memories.firstDate} aspect="aspect-[4/3]" />
            </div>
            <Body>{copy.firstDate.body}</Body>
            <blockquote className="mt-6 border-l-2 border-lavender-400 pl-4 font-serif text-xl leading-8 text-ink-800 italic">
              {copy.firstDate.highlight}
            </blockquote>
            <p className="mt-5 text-[16px] leading-8 text-ink-600">
              {copy.firstDate.later}
            </p>
            <Button className="mt-8 w-full sm:w-auto" onClick={next}>
              {copy.firstDate.cta}
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="kiss"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <Title>{copy.firstKiss.title}</Title>
            <Body className="mx-auto max-w-md">{copy.firstKiss.body}</Body>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-500">
              {copy.firstKiss.videoHint}
            </p>
            <div className="mt-7">
              <MemoryVideo src={videos.kiss.src} caption={videos.kiss.caption} />
            </div>
            <Button className="mt-8 w-full sm:w-auto" onClick={next}>
              {copy.nav.continue}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </SceneShell>
  )
}
