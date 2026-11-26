import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { images } from '../../data/images'
import { memoryCards } from '../../data/memories'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn, Stagger, StaggerItem } from '../../components/animations/FadeIn'
import { Kicker, SceneShell, Title } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { Photo } from '../../components/ui/Photo'
import { Portal } from '../../components/ui/Portal'

export function LittleThingsScene() {
  const { next } = useJourney()
  const [openId, setOpenId] = useState<string | null>(null)
  const openCard = memoryCards.find((card) => card.id === openId)

  return (
    <SceneShell>
      <FadeIn>
        <Kicker>{copy.littleThings.kicker}</Kicker>
        <Title>{copy.littleThings.title}</Title>
        <p className="mt-4 text-ink-600">{copy.littleThings.subtitle}</p>
      </FadeIn>
      <Stagger className="mt-7 grid gap-3">
        {memoryCards.map((card) => (
          <StaggerItem key={card.id}>
            <button
              type="button"
              onClick={() => setOpenId(card.id)}
              className="w-full rounded-[1.5rem] bg-white/65 px-5 py-4 text-left shadow-sm ring-1 ring-white/80 transition hover:bg-white"
            >
              <p className="font-serif text-xl text-ink-800">{card.title}</p>
              <p className="mt-1 text-sm text-ink-500">{card.teaser}</p>
            </button>
          </StaggerItem>
        ))}
      </Stagger>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {images.gallery.map((photo) => (
          <Photo key={photo.src} photo={photo} aspect="aspect-square" />
        ))}
      </div>
      <Button className="mt-8 w-full sm:w-auto" onClick={next}>
        {copy.nav.continue}
      </Button>
      <Portal>
        <AnimatePresence>
          {openCard ? (
            <motion.div
              className="fixed inset-0 z-[80] flex items-end justify-center overflow-y-auto bg-[#2a2633]/35 p-4 backdrop-blur-sm sm:items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenId(null)}
            >
              <motion.article
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="w-full max-w-md rounded-[1.8rem] bg-[#fbfaf7] p-5"
                onClick={(event) => event.stopPropagation()}
              >
                {openCard.photo ? (
                  <Photo photo={openCard.photo} aspect="aspect-[3/4]" />
                ) : null}
                <h3 className="mt-4 font-serif text-2xl text-ink-800">
                  {openCard.title}
                </h3>
                <p className="mt-3 leading-7 text-ink-600">{openCard.body}</p>
                <Button
                  variant="soft"
                  className="mt-5 w-full"
                  onClick={() => setOpenId(null)}
                >
                  Закрыть
                </Button>
              </motion.article>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Portal>
    </SceneShell>
  )
}
