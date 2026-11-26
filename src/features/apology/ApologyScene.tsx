import { copy } from '../../data/story'
import { useJourney } from '../../app/providers/JourneyProvider'
import { FadeIn, Stagger, StaggerItem } from '../../components/animations/FadeIn'
import { Kicker, SceneShell, Title } from '../../components/layout/SceneShell'
import { Button } from '../../components/ui/Button'

export function ApologyScene() {
  const { next } = useJourney()

  return (
    <SceneShell>
      <FadeIn>
        <Kicker>{copy.apology.kicker}</Kicker>
        <Title>{copy.apology.title}</Title>
      </FadeIn>
      <Stagger className="mt-8 space-y-5">
        {copy.apology.letter.map((paragraph) => (
          <StaggerItem key={paragraph}>
            <p className="text-[16.5px] leading-8 text-ink-700">{paragraph}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <FadeIn delay={0.4} className="mt-10">
        <p className="font-serif text-2xl text-ink-800 italic">
          {copy.apology.after}
        </p>
        <Button className="mt-8 w-full sm:w-auto" onClick={next}>
          {copy.apology.cta}
        </Button>
      </FadeIn>
    </SceneShell>
  )
}
