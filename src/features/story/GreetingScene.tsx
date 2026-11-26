import { useState } from 'react'
import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { images } from '../../data/images'
import { FadeIn } from '../../components/animations/FadeIn'
import { MusicPrompt } from '../../components/music/MusicPrompt'
import { Kicker, SceneShell, Title } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'
import { Photo } from '../../components/ui/Photo'

export function GreetingScene() {
  const { next } = useJourney()
  const [prompt, setPrompt] = useState(false)

  return (
    <>
      <SceneShell className="text-center">
        <FadeIn>
          <Kicker>{copy.greeting.kicker}</Kicker>
          <Title>{copy.greeting.title}</Title>
          <p className="mx-auto mt-6 max-w-md text-[17px] leading-8 text-ink-600">
            {copy.greeting.subtitle}
          </p>
          <div className="mx-auto mt-8 max-w-[220px]">
            <Photo photo={images.intro.hero} aspect="aspect-[3/4]" />
          </div>
        </FadeIn>
        <FadeIn delay={0.2} className="mt-10">
          <Button onClick={() => setPrompt(true)}>{copy.greeting.cta}</Button>
        </FadeIn>
      </SceneShell>
      {prompt ? <MusicPrompt onDone={next} /> : null}
    </>
  )
}
